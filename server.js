const express = require('express');
const app = express();
const port = process.env.PORT || 80;

app.use(express.json());

// In-memory store for active sessions per user:
// sessions[username] = { [sessionId]: { id, name, createdAt, updatedAt, state } }
// In production, you might want to back this up to Redis or a JSON file
const sessions = {};

// Serve static files from the 'app' directory
app.use(express.static(__dirname + '/app'));

// Allowed users injected securely via Docker environment variables (or fallback)
const DEFAULT_ALLOWED_USERS = ['referee', 'referee2', 'warmup', 'mbodnar', 'vgryschuk', 'srh'];
const USER_REFEREE_SURNAMES = {
  mbodnar: 'боднар',
  vgryschuk: 'грищук',
  vgrycshuk: 'грищук',
  srh: 'пристайко'
};
const allowedUsers = process.env.ALLOWED_USERS
  ? process.env.ALLOWED_USERS.split(',').map(u => u.trim().toLowerCase()).filter(Boolean)
  : DEFAULT_ALLOWED_USERS;

function normalizeUser(u) {
  return typeof u === 'string' ? u.trim().toLowerCase() : '';
}

function generateSessionId() {
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
}

// API Routes
app.post('/api/auth', (req, res) => {
  const user = normalizeUser(req.body.username);
  if (allowedUsers.includes(user)) {
    res.json({ valid: true, username: user });
  } else {
    res.json({ valid: false });
  }
});

const activeConnections = {};

function trackConnection(req, username, sessionLabel = '') {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const ua = req.headers['user-agent'] || 'Unknown';
  const now = Date.now();
  const key = sessionLabel ? `${username}:${sessionLabel}` : username;
  const displayUser = sessionLabel ? `${username}/${sessionLabel}` : username;

  if (!activeConnections[key]) {
    activeConnections[key] = {
      starttime: now,
      source_ip: ip,
      username: displayUser,
      'user-agent': ua,
      last_seen: now
    };
  } else {
    activeConnections[key].last_seen = now;
    activeConnections[key].source_ip = ip;
    activeConnections[key]['user-agent'] = ua;
  }
}

// Multi-session endpoints per user
app.get('/api/users/:username/sessions', (req, res) => {
  const user = normalizeUser(req.params.username);
  if (!allowedUsers.includes(user)) {
    return res.status(403).json({ error: 'Unauthorized user' });
  }
  const userSessions = sessions[user] || {};
  const list = Object.values(userSessions).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  res.json(list);
});

app.post('/api/users/:username/sessions', (req, res) => {
  const user = normalizeUser(req.params.username);
  if (!allowedUsers.includes(user)) {
    return res.status(403).json({ error: 'Unauthorized user' });
  }
  if (!sessions[user]) sessions[user] = {};

  const existingCount = Object.keys(sessions[user]).length;
  const rawName = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const name = rawName || `Сесія ${existingCount + 1}`;
  const id = generateSessionId();
  const now = Date.now();

  const session = {
    id,
    name,
    createdAt: now,
    updatedAt: now,
    state: req.body.state || null
  };
  sessions[user][id] = session;
  trackConnection(req, user, name);
  res.status(201).json(session);
});

app.get('/api/users/:username/sessions/:sessionId', (req, res) => {
  const user = normalizeUser(req.params.username);
  const { sessionId } = req.params;
  if (!allowedUsers.includes(user)) {
    return res.status(403).json({ error: 'Unauthorized user' });
  }
  const session = sessions[user] && sessions[user][sessionId];
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  trackConnection(req, user, session.name);
  res.json(session);
});

app.post('/api/users/:username/sessions/:sessionId', (req, res) => {
  const user = normalizeUser(req.params.username);
  const { sessionId } = req.params;
  if (!allowedUsers.includes(user)) {
    return res.status(403).json({ error: 'Unauthorized user' });
  }
  if (!sessions[user]) sessions[user] = {};
  const now = Date.now();
  const existing = sessions[user][sessionId];
  const name = (typeof req.body.name === 'string' && req.body.name.trim())
    || (existing && existing.name)
    || `Сесія`;
  const state = req.body.state !== undefined ? req.body.state : req.body;

  sessions[user][sessionId] = {
    id: sessionId,
    name,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
    state
  };
  trackConnection(req, user, name);
  res.json({ success: true, session: sessions[user][sessionId] });
});

app.delete('/api/users/:username/sessions/:sessionId', (req, res) => {
  const user = normalizeUser(req.params.username);
  const { sessionId } = req.params;
  if (!allowedUsers.includes(user)) {
    return res.status(403).json({ error: 'Unauthorized user' });
  }
  if (sessions[user] && sessions[user][sessionId]) {
    delete sessions[user][sessionId];
  }
  res.json({ success: true });
});

// Legacy single-session endpoints (kept for backwards compatibility)
app.get('/api/sessions/:name', (req, res) => {
  const user = normalizeUser(req.params.name);
  trackConnection(req, user);
  const userSessions = sessions[user];
  if (!userSessions) return res.json(null);
  const first = Object.values(userSessions)[0];
  res.json(first ? first.state : null);
});

app.post('/api/sessions/:name', (req, res) => {
  const user = normalizeUser(req.params.name);
  trackConnection(req, user);
  if (!sessions[user]) sessions[user] = {};
  const now = Date.now();
  sessions[user]['default'] = {
    id: 'default',
    name: user,
    createdAt: sessions[user]['default'] ? sessions[user]['default'].createdAt : now,
    updatedAt: now,
    state: req.body
  };
  res.json({ success: true });
});

// ══════════════════════════════════════════════════════
//  UVF LIVE SCORE SCRAPER (uvf-web.dataproject.com)
// ══════════════════════════════════════════════════════
const UVF_BASE_URL = 'https://uvf-web.dataproject.com';
const UVF_LIVESCORE_URL = `${UVF_BASE_URL}/MainLiveScore.aspx`;
const UVF_CACHE_TTL_MS = 60 * 1000;
const UVF_DETAIL_CACHE_TTL_MS = 5 * 60 * 1000;

let uvfListCache = { ts: 0, matches: [] };
const uvfDetailCache = new Map(); // mID -> { ts, referees, dateTime }

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr) return null;
  const m = timeStr.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

function parseLiveScoreHtml(html) {
  const ids = [...new Set(
    [...html.matchAll(/Content_Main_RLV_MatchList_DIV_Match_Main_(\d+)/g)].map(m => m[1])
  )];

  const matches = [];
  for (const id of ids) {
    const getField = (prefix) => {
      const re = new RegExp(`id="Content_Main_RLV_MatchList_${prefix}_${id}"[^>]*>([^<]*)<`);
      const m = html.match(re);
      return m ? decodeHtmlEntities(m[1]) : '';
    };

    const time = getField('LB_Ora_Today');
    const competition = getField('LBL_Competition');
    const homeTeam = getField('Label1');
    const guestTeam = getField('Label2');

    const linkRe = new RegExp(`MatchStatistics\\.aspx\\?mID=${id}[^'"\\s<>]*`);
    const linkMatch = html.match(linkRe);
    let matchUrl = '';
    if (linkMatch) {
      const cleanRel = decodeHtmlEntities(linkMatch[0]).replace(/['",;)]+$/, '');
      matchUrl = `${UVF_BASE_URL}/${cleanRel}`;
    }

    matches.push({
      id,
      time,
      timeMinutes: parseTimeToMinutes(time),
      competition,
      homeTeam,
      guestTeam,
      matchUrl,
      referees: '',
      dateTime: ''
    });
  }

  matches.sort((a, b) => (a.timeMinutes ?? 9999) - (b.timeMinutes ?? 9999));
  return matches;
}

function extractTimeFromDateTime(dateTimeStr) {
  if (!dateTimeStr) return '';
  const m = dateTimeStr.match(/(\d{1,2}:\d{2})\s*$/);
  return m ? m[1] : '';
}

function parseMatchDetailHtml(html) {
  const getById = (id) => {
    const re = new RegExp(`id="${id}"[^>]*>([^<]*)<`);
    const m = html.match(re);
    return m ? decodeHtmlEntities(m[1]) : '';
  };
  const dateTime = getById('Content_Main_LB_DateTime') || getById('Content_Main_LB_DateTime_sm');
  return {
    referees: getById('Content_Main_LB_Referees') || getById('Content_Main_LB_Referees_sm'),
    dateTime,
    time: extractTimeFromDateTime(dateTime),
    homeTeam: getById('Content_Main_LBL_HomeTeam'),
    guestTeam: getById('Content_Main_LBL_GuestTeam')
  };
}

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; VB-Warmup-Tracker/1.0)',
        'Accept-Language': 'uk-UA,uk;q=0.9,en;q=0.8'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function getUvfMatches(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && uvfListCache.matches.length && (now - uvfListCache.ts) < UVF_CACHE_TTL_MS) {
    return uvfListCache.matches;
  }
  const html = await fetchWithTimeout(UVF_LIVESCORE_URL, 10000);
  const matches = parseLiveScoreHtml(html);
  uvfListCache = { ts: now, matches };
  return matches;
}

async function enrichMatchDetail(match) {
  if (!match.matchUrl) return match;
  const cached = uvfDetailCache.get(match.id);
  const now = Date.now();
  const applyDetail = (detail) => {
    const resolvedTime = detail.time || match.time;
    return {
      ...match,
      time: resolvedTime,
      timeMinutes: parseTimeToMinutes(resolvedTime) ?? match.timeMinutes,
      referees: detail.referees || match.referees,
      dateTime: detail.dateTime || match.dateTime,
      homeTeam: detail.homeTeam || match.homeTeam,
      guestTeam: detail.guestTeam || match.guestTeam
    };
  };
  if (cached && (now - cached.ts) < UVF_DETAIL_CACHE_TTL_MS) {
    return applyDetail(cached);
  }
  try {
    const html = await fetchWithTimeout(match.matchUrl, 6000);
    const detail = parseMatchDetailHtml(html);
    uvfDetailCache.set(match.id, { ts: now, ...detail });
    return applyDetail(detail);
  } catch (e) {
    return match;
  }
}

async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i]);
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, worker);
  await Promise.all(workers);
  return results;
}

app.get('/api/uvf/matches', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === '1';
    const includeAll = req.query.all === '1';
    const afterMin = parseTimeToMinutes(req.query.after);
    const reqUser = normalizeUser(req.query.user);
    const refereeSurname = USER_REFEREE_SURNAMES[reqUser] || '';

    const allMatches = await getUvfMatches(forceRefresh);

    let scopedMatches = allMatches;
    if (refereeSurname) {
      // Enrich all matches of the day so we can accurately filter by referee surname
      const allEnriched = await mapWithConcurrency(allMatches, 8, enrichMatchDetail);
      scopedMatches = allEnriched.filter(m =>
        (m.referees || '').toLowerCase().includes(refereeSurname)
      );
    }

    const upcomingMatches = afterMin !== null
      ? scopedMatches.filter(m => m.timeMinutes !== null && m.timeMinutes > afterMin)
      : scopedMatches;

    let resultMatches = includeAll ? scopedMatches : upcomingMatches;

    // If not already enriched (non-filtered users), enrich the returned matches
    if (!refereeSurname) {
      resultMatches = await mapWithConcurrency(resultMatches, 8, enrichMatchDetail);
    }

    res.json({
      matches: resultMatches,
      totalToday: scopedMatches.length,
      upcomingCount: upcomingMatches.length,
      filteredByReferee: refereeSurname ? true : false
    });
  } catch (e) {
    console.error('Failed to fetch UVF matches:', e.message);
    res.status(502).json({ error: 'Не вдалося завантажити матчі з UVF', matches: [], totalToday: 0, upcomingCount: 0 });
  }
});

// Admin endpoint to format connections as requested
app.get('/api/admin/connections', (req, res) => {
  const token = req.query.token || req.headers['x-admin-token'];
  const expectedToken = process.env.ADMIN_TOKEN || 'admin-secret';
  
  if (token !== expectedToken) {
    return res.status(401).send('Unauthorized');
  }

  const now = Date.now();
  // Cleanup connections not seen in the last 10 seconds (since client polls every 1.5s)
  for (const user in activeConnections) {
    if (now - activeConnections[user].last_seen > 10000) {
      delete activeConnections[user];
    }
  }

  let output = 'starttime;duration;source_ip;username;user-agent\n';
  for (const user in activeConnections) {
    const conn = activeConnections[user];
    const startDate = new Date(conn.starttime).toISOString();
    const durationMs = now - conn.starttime;
    const durationSec = Math.floor(durationMs / 1000);
    const durationStr = `${Math.floor(durationSec / 60)}m ${durationSec % 60}s`;
    
    output += `${startDate};${durationStr};${conn.source_ip};${conn.username};${conn['user-agent']}\n`;
  }
  
  res.type('text/plain');
  res.send(output);
});

app.listen(port, () => {
  console.log(`Node backend listening on port ${port}`);
});
