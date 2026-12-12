'use strict';

// ══════════════════════════════════════════════════════
//  PROTOCOL DATA
//  Source: timer-warm-up-protocol.csv (Updated Parent/Child)
// ══════════════════════════════════════════════════════
const TOTAL_SEC = 3600; // 60-minute full protocol

const STAGES = [
  { 
    id: '1', type: 'P', startSec: 3600, 
    description: 'Перевірка обладнання', 
    refActions: '• Секретар перевіряє готовність та підключення обладнання (підключення ноутбука до мережі інтернет, до принтера та до монітора для технічного делегата, перевіряє встановлені драйвери для принтера та оновленняпрограмного забезпечення та програми e- Scoresheet).\n\n• Впродовж всього матчу секретар обов’язково використовує USB-накопичувач для резервного зберігання даних.', 
    teamActions: '', color: '#4361ee' 
  },
  { 
    id: '1.1', type: 'C', startSec: 2700, parentId: '1',
    description: 'Секретар заповнює дані про матч та перевіряє склади...', 
    refActions: 'Секретар заповнює дані про матч та перевіряє склади команд відповідно до затвердженої форми.', 
    teamActions: '', color: '#4361ee'
  },
  { 
    id: '1.2', type: 'C', startSec: 2100, parentId: '1',
    description: 'Судді перевіряють ігрові м’ячі та обладнання', 
    refActions: '• Судді перевіряють:\n - Ігрові м’ячі, електронний протокол та планшети;\n - Все необхідне обладнання: базер, табло, манішки для Ліберо тощо, а також резервне обладнання;\n\n• Секретар друкує протокол матчу (Scoresheet) та склади команд (Roster verification). Активує «онлайн» рахунок (Live match).', 
    teamActions: '', color: '#4361ee'
  },
  
  { 
    id: '2', type: 'P', startSec: 1200, 
    description: 'Перевірка висоти сітки', 
    refActions: '• 1-й суддя свистком завершує розминку команд;\n\n• 1-й та 2-й суддя перевіряють:\n - Висоту та еластичність сітки;\n - Положення антен та бокових стрічок.', 
    teamActions: 'Команди знаходяться біля своїх лавок.', color: '#52b788' 
  },
  
  { 
    id: '3', type: 'P', startSec: 1140, 
    description: 'Офіційне фотографування команд', 
    refActions: 'Технічний делегат запрошує команди до Офіційного фотографування', 
    teamActions: 'Команда(и) в ігровій формі запрошуються увійти на ігровий майданчик та слідувати вказівкам офіційного фотографа.\n\n• Команди займають місця біля відповідних командних лавок.', color: '#95d5b2' 
  },
  
  { 
    id: '4', type: 'P', startSec: 1020, 
    description: 'Жеребкування для вибору подачі та сторін майданчика', 
    refActions: '• 1-й та 2-й судді проводять жеребкування. Суддівська бригада знаходиться біля стійки (обличчям до столу секретаря).\n\n• Після жеребкування 1-й суддя інформує секретаря та Технічного делегата про його результати. Секретар вносить до протоколу інформацію отриману від 1-го судді. Роздільної розминки для команд немає!!!', 
    teamActions: '• Капітани команд знаходяться перед столом секретаря;\n\n• Після жеребкування капітани та тренери команд підписують протокол;\n\n• Після цього офіційні особи команд направляються до своїх командних лавок.', color: '#ffd60a' 
  },
  
  { 
    id: '5', type: 'P', startSec: 960, 
    description: 'Офіційна розминка на сітці', 
    refActions: '• 1-й суддя свистком сповіщає про початок офіційної розминки «на сітці» для обох команд 10 хв. Судді дають необхідні інструкції секретарю, лінійним суддям, подавальникам м’ячів, швидким протиральникам майданчика та ін.', 
    teamActions: '• Команди розминаються на сітці разом ; (Роздільної розминки для команд немає ).\n\n• Команди повинні бути в офіційній ігровій формі;', color: '#ff9500' 
  },
  { 
    id: '5.1', type: 'C', startSec: 750, parentId: '5',
    description: 'Зміна зони атаки (атака з 2-ої зони)', 
    refActions: '', 
    teamActions: 'Команди змінюють зону атаки', color: '#ff9500'
  },
  { 
    id: '5.2', type: 'C', startSec: 720, parentId: '5',
    description: 'Розташування для 1-ї партії', 
    refActions: '• 2-й суддя повинен переконатися, що тренер або помічник тренера кожної команди не пізніше ніж за 12 хвилин подав заповнені та підписані картки розташування, або стартове розташування через додаток електронного протоколу та склади команд, прийняті секретарем матчу.', 
    teamActions: '• При використанні планшетів, команди повинні відправити розташування в електронному вигляді секретарю (не пізніше ніж за 12 хвилин до початку матчу).', color: '#ff9500'
  },
  
  { 
    id: '6', type: 'P', startSec: 540, 
    description: 'Офіційна розминка на сітці: Розминка подачі команди А', 
    refActions: '• 1-суддя дає свисток про окремий 90 сек. період розминки подачі для кожної команди. Для розминки подачі команда А отримує першою 90 секунд на майданчику, після чого такий самий час надається команді Б. Команді, що проводить розминку подачі дозволено використовувати обидві сторони ігрового майданчика.', 
    teamActions: '', color: '#ff6b35' 
  },
  { 
    id: '6.1', type: 'C', startSec: 540, parentId: '6',
    description: 'Подача команди А', 
    refActions: '', 
    teamActions: 'Команда Б повинна залишатися за межами майданчика, на лаві запасних, та не може перешкоджати команді, яка виконує подачу.', color: '#ff6b35'
  },
  { 
    id: '6.2', type: 'C', startSec: 450, parentId: '6',
    description: 'Подача команди Б', 
    refActions: '', 
    teamActions: 'Команда А повинна залишатися за межами майданчика, на лаві запасних, та не може перешкоджати команді, яка виконує подачу.', color: '#ff6b35'
  },
  
  { 
    id: '7', type: 'P', startSec: 360, 
    description: 'Закінчення офіційної розминки', 
    refActions: '• 1-й суддя свистком сповіщає про закінчення Офіційної розминки.\n\n• Судді запитують дозволу Технічного делегата ГО ФВУ розпочати матч.', 
    teamActions: '• По свистку 1-го судді команди повинні зупинити Офіційну розминку та негайно повернутись до своєї командної лавки.', color: '#e63946' 
  },
  
  { 
    id: '8', type: 'P', startSec: 330, 
    description: 'Судді, лінійні судді та команди готуються до презентації', 
    refActions: '• 1-й та 2-й судді стоять біля стійки (1-ий суддя стоїть на стороні команди А, 2-ий суддя на стороні команди Б).', 
    teamActions: 'Команди шикуються на лицьових лініях. Капітани команд стоять на продовженнях бокової лінії ближче до столу секретаря. Перший Ліберо стоїть поруч з капітаном та всі інші гравці вздовж лицьової лінії. Другий Ліберо стоїть в кінці шеренги.', color: '#c77dff' 
  },
  
  { 
    id: '9', type: 'P', startSec: 300, 
    description: 'Фанфари: Презентація', 
    refActions: '• Диктор представляє матч: оголошує назву змагань та команди.\n• При потребі, проводиться привітання, вручення відзнак та інше.\n• Хвилина мовчання\n•  Диктор оголошує Державний гімн України. Лунає Державний гімн України. Впродовж того, як лунає Державний гімн України, команди, судді стоять обличчям до Державного прапору України.\n• 1-й суддя дає свисток, гравці обмінюються  рукостисканнями під сіткою з командою суперника.', 
    teamActions: 'Після рукостискання, гравці повертаються до своїх командних лавок та готуються до оголошення стартового складу команди.', color: '#9d4edd' 
  },
  
  { 
    id: '10', type: 'P', startSec: 180, 
    description: 'Фанфари: Презентація суддівської бригади', 
    refActions: '• 1-й та 2-й судді виходять на середину майданчика та розташовуються біля сітки, обличчям до головної камери ТБ.\n\n• Після представлення суддів, 1-й суддя йде до суддівської вишки, 2-й суддя розташовується навпроти.', 
    teamActions: '● Обидві команди знаходяться біля своїх командних лавок.', color: '#f72585' 
  },
  
  { 
    id: '11', type: 'P', startSec: 150, 
    description: 'Презентація стартового складу команд...', 
    refActions: '● Диктор оголошує прізвища та номера гравців стартового складу, гравців Ліберо та Головного тренера (Першою представляється команда гостей, потім команда - господар. При іграх нейтральних команд - першою представляється команда, записана першою в програмі змагань).', 
    teamActions: '• При оголошенні прізвища гравці стартового складу та Ліберо команди гостей виходять на ігровий майданчик, вітаючи глядачів.\n• Головний тренер після оголошення його прізвища піднімається та вітає глядачів.\n• Представлення команди господарів відбувається таким самим чином.\n• Інші члени команди будуть представлені при виході на майданчик під час заміни.', color: '#b5179e' 
  },
  { 
    id: '11.1', type: 'C', startSec: 75, parentId: '11', // Triggers at half of parent's duration
    description: 'Дії 2-го судді після презентації', 
    refActions: '-----Після презентації-----\n2-й суддя:\n• Перевіряє позиції гравців стартового складу згідно картки розташування чи планшета (першою перевіряється команда, що подає). Секретар також повинен перевірити позиції гравців стартового складу;\n• Дозволяє Ліберо вийти на майданчик (при потребі);\n• Дає м\'яч гравцю, який буде подавати.', 
    teamActions: '', color: '#b5179e'
  },
  
  { 
    id: '12', type: 'P', startSec: 0, 
    description: 'Перша подача', 
    refActions: '• 2-й суддя сигналізує 1-му судді, про готовність розпочати гру.\n\n• 1-й суддя, свистком дозволяє першу подачу, згідно часу початку матчу.', 
    teamActions: '', color: '#7209b7' 
  },
];

// Calculate durations
(function initDurations() {
  const parents = STAGES.filter(s => s.type === 'P');
  
  parents.forEach((p, i) => {
    const nextParent = parents[i + 1];
    p.donutDur = nextParent ? (p.startSec - nextParent.startSec) : 0;
  });

  STAGES.forEach((s, i) => {
    const nextStage = STAGES[i + 1];
    s.duration = nextStage ? (s.startSec - nextStage.startSec) : 0;
  });
})();

// ══════════════════════════════════════════════════════
//  SVG CONSTANTS & HELPERS
// ══════════════════════════════════════════════════════
const SVGNS  = 'http://www.w3.org/2000/svg';
const DR     = 150;
const DSW    = 42;
const C      = 2 * Math.PI * DR;
const ARC_GAP = 4;
const CX = 200, CY = 200;

let isRunning          = false;
let rafId              = null;
let startTs            = null;   // Date.now()
let elapsedAtPause     = 0;
let curStageIdx        = 0;
let isFinished         = false;
let scheduledStartTs   = null;   // Target match start epoch ms when > 60 min away
let currentUser        = null;
let currentSessionId   = null;
let currentSessionName = null;
let lastServerStateStr = "";
let lastClockMinuteKey = "";

const eid = id => document.getElementById(id);
let E = {};

function fmt(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`;
}

function fmtClock(ms) {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function getElapsed() {
  return startTs === null
    ? elapsedAtPause
    : elapsedAtPause + (Date.now() - startTs) / 1000;
}

function getTotalRemaining() {
  return Math.max(0, TOTAL_SEC - getElapsed());
}

function getMatchStartMs() {
  if (scheduledStartTs) return scheduledStartTs;
  return Date.now() + getTotalRemaining() * 1000;
}

function updateMatchStartUI(forceStageClockUpdate = false) {
  const matchStartMs = getMatchStartMs();
  const clockStr = fmtClock(matchStartMs);

  if (E.dcMatchStartVal) {
    E.dcMatchStartVal.textContent = clockStr;
  }
  if (E.matchStartInput && document.activeElement !== E.matchStartInput) {
    E.matchStartInput.value = clockStr;
  }

  const minuteKey = `${Math.floor(matchStartMs / 60000)}`;
  if (forceStageClockUpdate || minuteKey !== lastClockMinuteKey) {
    lastClockMinuteKey = minuteKey;
    document.querySelectorAll('.si-clock').forEach(el => {
      const startSec = Number(el.dataset.startSec);
      if (!Number.isNaN(startSec)) {
        el.textContent = fmtClock(matchStartMs - startSec * 1000);
      }
    });
  }
}

function setMatchStartTime(hours, minutes) {
  const now = new Date();
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hours,
    minutes,
    0,
    0
  );
  let targetMs = target.getTime();
  // If more than 5 minutes in the past, assume next day
  if (targetMs < Date.now() - 5 * 60 * 1000) {
    targetMs += 24 * 60 * 60 * 1000;
  }

  const remSec = (targetMs - Date.now()) / 1000;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  E.matchOverlay.classList.remove('visible');
  E.dcTotalTime.style.color = '';

  if (remSec <= 0) {
    scheduledStartTs = null;
    elapsedAtPause = TOTAL_SEC;
    startTs = null;
    handleFinish(true);
    updateMatchStartUI(true);
    return;
  }

  if (remSec > TOTAL_SEC) {
    // More than 60 minutes before match start: wait until 60:00 mark then auto-start
    scheduledStartTs = targetMs;
    isFinished = false;
    isRunning = false;
    elapsedAtPause = 0;
    startTs = null;
    curStageIdx = 0;
    restoreUI();
    setStatus('scheduled');
    updateMatchStartUI(true);
    saveState();
    return;
  }

  // Within the 60-minute warm-up protocol: jump directly to exact remaining time and run
  scheduledStartTs = null;
  isFinished = false;
  elapsedAtPause = TOTAL_SEC - remSec;
  startTs = Date.now();
  isRunning = true;
  restoreUI();
  setStatus('running');
  updateMatchStartUI(true);
  saveState();
  rafId = requestAnimationFrame(tick);
}

function checkClockTick() {
  if (scheduledStartTs) {
    const remSec = (scheduledStartTs - Date.now()) / 1000;
    if (remSec <= TOTAL_SEC) {
      const targetMs = scheduledStartTs;
      scheduledStartTs = null;
      if (remSec <= 0) {
        elapsedAtPause = TOTAL_SEC;
        startTs = null;
        handleFinish(true);
      } else {
        isFinished = false;
        elapsedAtPause = TOTAL_SEC - remSec;
        startTs = Date.now();
        isRunning = true;
        restoreUI();
        setStatus('running');
        saveState();
        if (!rafId) rafId = requestAnimationFrame(tick);
      }
      updateMatchStartUI(true);
      return;
    }
  }
  if (!isRunning) {
    updateMatchStartUI(false);
  }
}

function findStageIdx(T) {
  let idx = 0;
  for (let i = 0; i < STAGES.length; i++) {
    if (STAGES[i].startSec >= T) idx = i;
    else break;
  }
  return idx;
}

function getActiveParent(T) {
  let activeParent = null;
  for (let i = 0; i < STAGES.length; i++) {
    if (STAGES[i].type === 'P' && STAGES[i].startSec >= T) activeParent = STAGES[i];
  }
  return activeParent;
}

// ══════════════════════════════════════════════════════
//  DONUT LOGIC
// ══════════════════════════════════════════════════════
function timeToPercent(secRemaining) {
  const minRem = secRemaining / 60;
  if (minRem >= 20) {
    return ((60 - minRem) / 40) * 0.20;
  } else if (minRem >= 10) {
    return 0.20 + ((20 - minRem) / 10) * 0.30;
  } else {
    return 0.50 + ((10 - minRem) / 10) * 0.50;
  }
}

function buildDonut() {
  const group = E.stageArcs;
  group.innerHTML = '';
  const parents = STAGES.filter(s => s.type === 'P');
  
  parents.forEach(stage => {
    const startP = timeToPercent(stage.startSec);
    const endP = timeToPercent(Math.max(0, stage.startSec - stage.donutDur));
    const len = (endP - startP) * C;
    
    stage.arcLen = len;
    stage.arcOffset = startP * C;
    
    if (len <= 0) return;
    const vis = Math.max(0, len - ARC_GAP);
    const c = document.createElementNS(SVGNS, 'circle');
    c.setAttribute('cx', CX);
    c.setAttribute('cy', CY);
    c.setAttribute('r', DR);
    c.setAttribute('fill', 'none');
    c.setAttribute('stroke', stage.color);
    c.setAttribute('stroke-width', DSW);
    c.setAttribute('stroke-dasharray', `${vis} ${C - vis}`);
    c.setAttribute('stroke-dashoffset', -(startP * C));
    c.setAttribute('transform', `rotate(-90 ${CX} ${CY})`);
    c.setAttribute('class', 'stage-arc');
    c.setAttribute('id', `arc-${stage.id.replace('.','-')}`);
    group.appendChild(c);
  });
  
  buildTicks();
  E.arcConsumed.setAttribute('stroke-dasharray', `0 ${C}`);
}

function buildTicks() {
  const g = E.tickMarks;
  g.innerHTML = '';
  const rOuter = DR + DSW / 2;
  
  // Base ticks every 5 minutes
  const tickElapsedSet = new Set();
  for (let min = 0; min <= 55; min += 5) {
    tickElapsedSet.add(min);
  }
  
  // Specific requested text labels
  const textRemainingSet = new Set([45, 30]);
  
  // Add ticks and labels for every parent stage
  const parents = STAGES.filter(s => s.type === 'P');
  parents.forEach(p => {
    const rem = p.startSec / 60;
    const minElapsed = 60 - rem;
    tickElapsedSet.add(minElapsed);
    
    // Skip labeling '0' to avoid overlap with '60' at the top
    if (rem > 0) {
      textRemainingSet.add(rem);
    }
  });

  tickElapsedSet.forEach(min => {
    const minRemaining = 60 - min;
    const isMajor = textRemainingSet.has(minRemaining);
    
    const percent = timeToPercent(minRemaining * 60);
    const angle = (percent * 360 - 90) * (Math.PI / 180);
    
    const r1 = rOuter + 3;
    const r2 = r1 + (isMajor ? 8 : 4);
    const line = document.createElementNS(SVGNS, 'line');
    line.setAttribute('x1', (CX + Math.cos(angle) * r1).toFixed(2));
    line.setAttribute('y1', (CY + Math.sin(angle) * r1).toFixed(2));
    line.setAttribute('x2', (CX + Math.cos(angle) * r2).toFixed(2));
    line.setAttribute('y2', (CY + Math.sin(angle) * r2).toFixed(2));
    line.setAttribute('stroke', isMajor ? 'var(--text-muted)' : 'var(--border)');
    line.setAttribute('stroke-width', isMajor ? '1.5' : '0.8');
    g.appendChild(line);
    
    if (isMajor) {
      const lr  = r2 + 16;
      const txt = document.createElementNS(SVGNS, 'text');
      txt.setAttribute('x', (CX + Math.cos(angle) * lr).toFixed(2));
      txt.setAttribute('y', (CY + Math.sin(angle) * lr).toFixed(2));
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('dominant-baseline', 'middle');
      txt.setAttribute('fill', 'var(--text-muted)');
      
      let lbl = '';
      if (minRemaining % 1 === 0) {
        lbl = String(minRemaining);
      } else {
        const m = Math.floor(minRemaining);
        const s = Math.round((minRemaining - m) * 60);
        lbl = `${m}:${String(s).padStart(2,'0')}`;
      }
      
      txt.setAttribute('font-size', '16');
      txt.setAttribute('font-family', 'monospace');
      txt.textContent = lbl;
      g.appendChild(txt);
    }
  });
}

function setArcStates(T) {
  const activeParent = getActiveParent(T);
  const parents = STAGES.filter(s => s.type === 'P');
  
  parents.forEach(p => {
    const arc = eid(`arc-${p.id.replace('.','-')}`);
    if (!arc) return;
    arc.classList.remove('arc-active');
    
    if (!activeParent) {
      arc.style.opacity = '0.38';
    } else if (p.startSec > activeParent.startSec) {
      arc.style.opacity = '0.1'; // already passed
    } else if (p.id === activeParent.id) {
      arc.style.opacity = '1';
      arc.classList.add('arc-active');
    } else {
      arc.style.opacity = '0.38'; // future
    }
  });
}

function updateConsumedArc(T) {
  const activeParent = getActiveParent(T);
  if (!activeParent || !activeParent.donutDur) {
    E.arcConsumed.setAttribute('stroke-dasharray', `0 ${C}`);
    return;
  }
  
  const startP = timeToPercent(activeParent.startSec);
  const currentP = timeToPercent(T);
  const len = Math.max(0, (currentP - startP) * C);
  
  E.arcConsumed.setAttribute('stroke-dasharray', `${len} ${C - len}`);
  E.arcConsumed.setAttribute('stroke-dashoffset', -(startP * C));
}

function updateDonutCenter(T) {
  E.dcTotalTime.textContent = fmt(T);
  
  // The user requested to ONLY show the total timer inside the donut,
  // so we clear out the stage name and stage time completely.
  E.dcStageName.textContent = '';
  E.dcStageTime.textContent = '';
  E.dcStageTime.style.color = '';
  
  // Hide the "in stage" label if we can
  const lbl = document.querySelector('.dc-stage-label');
  if (lbl) lbl.style.display = 'none';
}

// ══════════════════════════════════════════════════════
//  DETAILS & LIST
// ══════════════════════════════════════════════════════
function updateDetails(idx, T) {
  const stage = STAGES[idx];
  const stageRem = Math.max(0, T - (STAGES[idx + 1] ? STAGES[idx + 1].startSec : 0));
  
  E.detailsBadge.textContent = stage.id.includes('.') ? stage.id : String(stage.id).padStart(2, '0');
  E.detailsBadge.style.background = `linear-gradient(135deg, ${stage.color}, ${stage.color}aa)`;
  E.detailsTitle.textContent = stage.description || 'Дії';
  
  const ratio = stage.duration > 0 ? (stageRem / stage.duration) : 1;
  const timerCol = ratio < 0.15 ? '#ff4444' : ratio < 0.25 ? '#ff9900' : '';
  E.detailsVal.textContent = stage.duration > 0 ? fmt(stageRem) : '—';
  E.detailsVal.style.color = timerCol;
  
  E.progFill.style.width = stage.duration > 0 ? `${(1 - ratio) * 100}%` : '100%';
  E.progFill.style.background = stage.color;
  
  // Actions Grid
  const refCol = eid('col-ref');
  const teamCol = eid('col-team');
  const refText = eid('ref-content');
  const teamText = eid('team-content');
  
  if (stage.refActions) {
    refCol.classList.remove('hidden');
    refText.textContent = stage.refActions;
  } else {
    refCol.classList.add('hidden');
  }
  
  if (stage.teamActions) {
    teamCol.classList.remove('hidden');
    teamText.textContent = stage.teamActions;
  } else {
    teamCol.classList.add('hidden');
  }
}

function renderList(fromIdx) {
  const list = E.stageList;
  const remaining = STAGES.slice(fromIdx);
  list.innerHTML = '';
  
  remaining.forEach((stage, i) => {
    const isCurr = (i === 0);
    const isChild = stage.type === 'C';
    const div = document.createElement('div');
    
    div.className = `si${isCurr ? ' si-current' : ''}${isChild ? ' si-child' : ''} si-entering`;
    div.id = `si-${fromIdx + i}`;
    
    const idLabel = stage.id.includes('.') ? stage.id : String(stage.id).padStart(2,'0');
    const canStartHere = stage.type === 'P' && stage.donutDur > 0 && !isCurr;
    const startBtn = canStartHere
      ? `<button class="si-start" data-stage-idx="${fromIdx + i}" title="Запустити таймер з цього етапу" aria-label="Запустити таймер з етапу ${idLabel}">&#9654;</button>`
      : '';
    
    const matchStartMs = getMatchStartMs();
    const stageClock = fmtClock(matchStartMs - stage.startSec * 1000);

    div.innerHTML = `
      <div class="si-indicator"></div>
      <div class="si-num">${idLabel}</div>
      <div class="si-bar" style="background:${stage.color}"></div>
      <div class="si-body">
        <div class="si-name">${stage.description || 'Дії'}</div>
        <div class="si-meta">Старт: ${fmt(stage.startSec)} (<span class="si-clock" data-start-sec="${stage.startSec}">${stageClock}</span>)&nbsp;&nbsp;·&nbsp;&nbsp;Тривалість: ${stage.duration > 0 ? fmt(stage.duration) : '—'}</div>
      </div>
      <div class="si-dur" id="si-dur-${fromIdx + i}">${stage.duration > 0 ? fmt(stage.duration) : '—'}</div>${startBtn}`;
    list.appendChild(div);
    setTimeout(() => div.classList.remove('si-entering'), 350);
  });
  
  const n = remaining.length;
  E.listCountBadge.textContent = `${n} ${n === 1 ? 'етап' : n < 5 ? 'етапи' : 'етапів'}`;
}

// ══════════════════════════════════════════════════════
//  TIMER LOOP
// ══════════════════════════════════════════════════════
function tick() {
  const T = getTotalRemaining();
  const idx = findStageIdx(T);

  if (idx !== curStageIdx) {
    curStageIdx = idx;
    renderList(idx);
    setArcStates(T);
  }

  updateDonutCenter(T);
  updateDetails(idx, T);
  updateConsumedArc(T);
  updateMatchStartUI(false);

  const stageRem = Math.max(0, T - (STAGES[idx + 1] ? STAGES[idx + 1].startSec : 0));
  const durEl = eid(`si-dur-${idx}`);
  if (durEl && STAGES[idx].duration > 0) durEl.textContent = fmt(stageRem);

  if (T <= 0) { handleFinish(); return; }
  if (isRunning) rafId = requestAnimationFrame(tick);
}

// ══════════════════════════════════════════════════════
//  CONTROLS & SERVER STATE SYNC
// ══════════════════════════════════════════════════════
function buildStateObj() {
  return {
    isRunning,
    startTs,
    elapsedAtPause,
    curStageIdx,
    isFinished,
    scheduledStartTs
  };
}

async function saveState() {
  if (!currentUser || !currentSessionId) return;
  const state = buildStateObj();

  // Backup to local
  localStorage.setItem(`vtimer_${currentUser}_${currentSessionId}`, JSON.stringify(state));

  // Sync to server
  try {
    const res = await fetch(`/api/users/${encodeURIComponent(currentUser)}/sessions/${encodeURIComponent(currentSessionId)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: currentSessionName, state })
    });
    if (res.ok) {
      lastServerStateStr = JSON.stringify(state);
    }
  } catch (e) {
    console.error("Failed to sync to server", e);
  }
}

async function pollServer() {
  if (!currentUser || !currentSessionId) return;
  try {
    const res = await fetch(`/api/users/${encodeURIComponent(currentUser)}/sessions/${encodeURIComponent(currentSessionId)}`);
    if (!res.ok) return;
    const session = await res.json();
    const state = session && session.state;
    if (!state) return;

    const stateStr = JSON.stringify(state);
    if (stateStr !== lastServerStateStr) {
      applyState(state);
    }
  } catch (e) {
    // network error, continue running locally
  }
}

// Start (or jump) the timer so that it begins exactly at the start of a parent stage
function startFromStage(stageIdx) {
  const stage = STAGES[stageIdx];
  if (!stage || stage.type !== 'P' || !(stage.donutDur > 0)) return;

  resetTimer(false); // clears finished state/overlay and stops any running loop
  scheduledStartTs = null;
  elapsedAtPause = TOTAL_SEC - stage.startSec;
  startTs = null;
  restoreUI();
  startTimer(true); // sets startTs, saves & syncs state, starts the loop
}

function startTimer(isNewAction = true) {
  if (isFinished) return;
  isRunning = true;
  if (isNewAction) {
    scheduledStartTs = null;
    startTs = Date.now();
    saveState();
  }
  setStatus('running');
  updateMatchStartUI(true);
  if (!rafId) rafId = requestAnimationFrame(tick);
}

function pauseTimer(isNewAction = true) {
  isRunning = false;
  if (isNewAction) {
    scheduledStartTs = null;
    elapsedAtPause = getElapsed();
    startTs = null;
    saveState();
  }
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  setStatus(scheduledStartTs ? 'scheduled' : 'paused');
  updateMatchStartUI(true);
}

function resetTimer(isNewAction = true) {
  pauseTimer(false);
  isFinished = false;
  scheduledStartTs = null;
  elapsedAtPause = 0;
  startTs = null;
  curStageIdx = 0;

  if (isNewAction) saveState();

  setStatus('idle');
  E.matchOverlay.classList.remove('visible');
  E.dcTotalTime.style.color = '';
  E.dcStageTime.style.color = '';
  E.arcConsumed.setAttribute('stroke-dasharray', `0 ${C}`);

  setArcStates(TOTAL_SEC);
  renderList(0);
  updateDetails(0, TOTAL_SEC);
  updateDonutCenter(TOTAL_SEC);
  updateMatchStartUI(true);
}

function handleFinish(isNewAction = true) {
  isRunning = false;
  isFinished = true;
  scheduledStartTs = null;
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  setStatus('finished');
  E.dcTotalTime.textContent = '00:00';
  E.dcTotalTime.style.color = '#ff4444';
  E.matchOverlay.classList.add('visible');
  updateMatchStartUI(true);

  if (isNewAction) saveState();
}

function setStatus(state) {
  const CFG = {
    idle:      { dot: '',         text: 'Очікування',     icon: '&#9654;',        lbl: 'Старт' },
    scheduled: { dot: 'paused',   text: 'Заплановано',    icon: '&#9654;',        lbl: 'Старт' },
    running:   { dot: 'running',  text: 'Активний',       icon: '&#9646;&#9646;', lbl: 'Пауза' },
    paused:    { dot: 'paused',   text: 'Пауза',          icon: '&#9654;',        lbl: 'Продовжити' },
    finished:  { dot: 'finished', text: 'Матч розпочато', icon: '&#10003;',       lbl: 'Завершено' },
  };
  const c = CFG[state] || CFG.idle;
  E.statusDot.className = `status-dot ${c.dot}`.trim();
  E.statusText.textContent = c.text;
  E.btnPlayIcon.innerHTML = c.icon;
  E.btnPlayLabel.textContent = c.lbl;
}

function restoreUI() {
  const T = getTotalRemaining();
  const idx = findStageIdx(T);
  curStageIdx = idx;
  setArcStates(T);
  renderList(idx);

  if (T <= 0) {
    handleFinish(false);
  } else {
    E.matchOverlay.classList.remove('visible');
    E.dcTotalTime.style.color = '';
    updateDonutCenter(T);
    updateDetails(idx, T);
    updateConsumedArc(T);
    updateMatchStartUI(true);
  }
}

// ══════════════════════════════════════════════════════
//  SESSIONS & THEME INIT
// ══════════════════════════════════════════════════════
function updateSessionPill() {
  if (!E.btnSessions || !E.sessionPillLabel) return;
  if (currentUser && currentSessionId) {
    E.sessionPillLabel.textContent = `${currentUser} · ${currentSessionName || 'Сесія'}`;
    E.btnSessions.style.display = 'inline-flex';
  } else {
    E.btnSessions.style.display = 'none';
  }
}

function describeSessionState(state) {
  if (!state) return 'Нова · 60:00';
  if (state.isFinished) return 'Завершено · 00:00';
  if (state.scheduledStartTs) {
    return `Заплановано · старт о ${fmtClock(state.scheduledStartTs)}`;
  }
  const elapsed = state.startTs
    ? (state.elapsedAtPause || 0) + (Date.now() - state.startTs) / 1000
    : (state.elapsedAtPause || 0);
  const rem = Math.max(0, TOTAL_SEC - elapsed);
  const startClock = fmtClock(Date.now() + rem * 1000);
  const statusLbl = state.isRunning ? 'Активний' : (elapsed > 0 ? 'Пауза' : 'Очікування');
  return `${statusLbl} · ${fmt(rem)} (матч о ${startClock})`;
}

let modalValidatedUser = "";
let uvfShowAll = false;

const OFFICIAL_WARMUP_SEC = 1200; // 20:00

async function startOfficialWarmupSession() {
  if (!modalValidatedUser) return;
  const modal = eid('session-modal');
  const sessionLabel = 'Official Warmup';

  let createdId = Date.now().toString(36);
  let createdName = sessionLabel;

  try {
    const res = await fetch(`/api/users/${encodeURIComponent(modalValidatedUser)}/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: sessionLabel })
    });
    if (res.ok) {
      const created = await res.json();
      createdId = created.id;
      createdName = created.name;
    }
  } catch (e) {
    console.error('Failed to create Official Warmup session on server', e);
  }

  modal.style.display = 'none';
  currentUser = modalValidatedUser;
  currentSessionId = createdId;
  currentSessionName = createdName;
  sessionStorage.setItem('activeUser', currentUser);
  sessionStorage.setItem('activeSessionId', currentSessionId);
  sessionStorage.setItem('activeSessionName', currentSessionName);
  updateSessionPill();

  resetTimer(false);
  scheduledStartTs = null;
  isFinished = false;
  elapsedAtPause = TOTAL_SEC - OFFICIAL_WARMUP_SEC;
  startTs = null;
  restoreUI();
  startTimer(true);
}

function buildOfficialWarmupCard() {
  const card = document.createElement('div');
  card.className = 'uvf-match-card uvf-match-card-warmup';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.title = 'Запустити нову сесію Official Warmup (таймер 20:00)';
  card.innerHTML = `
    <div class="uvf-match-top">
      <span class="uvf-match-time uvf-match-time-warmup">20:00</span>
      <span class="uvf-match-comp">Швидкий старт</span>
    </div>
    <div class="uvf-match-teams">Official Warmup</div>
    <div class="uvf-match-refs">Нова сесія · таймер 20 хв (від перевірки висоти сітки)</div>
  `;
  card.addEventListener('click', () => startOfficialWarmupSession());
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startOfficialWarmupSession();
    }
  });
  return card;
}

async function startSessionFromUvfMatch(match) {
  if (!modalValidatedUser) return;
  const modal = eid('session-modal');
  const rawLabel = `${match.homeTeam} - ${match.guestTeam}`;
  const sessionLabel = rawLabel.length > 64 ? rawLabel.slice(0, 61) + '...' : rawLabel;

  let createdId = Date.now().toString(36);
  let createdName = sessionLabel;

  try {
    const res = await fetch(`/api/users/${encodeURIComponent(modalValidatedUser)}/sessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: sessionLabel })
    });
    if (res.ok) {
      const created = await res.json();
      createdId = created.id;
      createdName = created.name;
    }
  } catch (e) {
    console.error('Failed to create UVF match session on server', e);
  }

  modal.style.display = 'none';
  currentUser = modalValidatedUser;
  currentSessionId = createdId;
  currentSessionName = createdName;
  sessionStorage.setItem('activeUser', currentUser);
  sessionStorage.setItem('activeSessionId', currentSessionId);
  sessionStorage.setItem('activeSessionName', currentSessionName);
  updateSessionPill();

  if (match.time && match.time.includes(':')) {
    const [h, m] = match.time.split(':').map(Number);
    if (!Number.isNaN(h) && !Number.isNaN(m)) {
      setMatchStartTime(h, m);
      return;
    }
  }
  resetTimer(true);
}

async function loadUvfMatches({ forceRefresh = false, showAll = false } = {}) {
  const listEl = eid('uvf-matches-list');
  const toggleBtn = eid('btn-uvf-toggle-all');
  const headingEl = eid('uvf-heading');
  if (!listEl) return;

  uvfShowAll = showAll;
  const nowClock = fmtClock(Date.now());
  listEl.innerHTML = '';
  listEl.appendChild(buildOfficialWarmupCard());
  const loadingMsg = document.createElement('p');
  loadingMsg.className = 'session-empty';
  loadingMsg.textContent = 'Пошук матчів на uvf-web.dataproject.com...';
  listEl.appendChild(loadingMsg);

  try {
    const params = new URLSearchParams({ after: nowClock });
    if (modalValidatedUser) params.set('user', modalValidatedUser);
    if (showAll) params.set('all', '1');
    if (forceRefresh) params.set('refresh', '1');

    const res = await fetch(`/api/uvf/matches?${params.toString()}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const matches = data.matches || [];
    const totalToday = data.totalToday || 0;
    const upcomingCount = data.upcomingCount ?? matches.length;
    const isPersonal = !!data.filteredByReferee;

    if (headingEl) {
      if (showAll) {
        headingEl.textContent = isPersonal
          ? `Ваші матчі дня (UVF · ${matches.length})`
          : `Всі матчі дня (UVF · ${matches.length})`;
      } else {
        headingEl.textContent = isPersonal
          ? `Ваші матчі (після ${nowClock})`
          : `Найближчі матчі (після ${nowClock})`;
      }
    }

    if (toggleBtn) {
      if (totalToday > upcomingCount) {
        toggleBtn.style.display = 'inline';
        toggleBtn.textContent = showAll
          ? `Тільки майбутні (${upcomingCount})`
          : `Показати всі (${totalToday})`;
      } else {
        toggleBtn.style.display = 'none';
      }
    }

    listEl.innerHTML = '';
    listEl.appendChild(buildOfficialWarmupCard());
    if (!matches.length) {
      const emptyEl = document.createElement('p');
      emptyEl.className = 'session-empty';
      emptyEl.textContent = isPersonal
        ? `Немає ваших запланованих матчів після ${nowClock}.`
        : `Немає запланованих матчів після ${nowClock}.`;
      listEl.appendChild(emptyEl);
      return;
    }

    matches.forEach(match => {
      const card = document.createElement('div');
      card.className = 'uvf-match-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.title = 'Натисніть, щоб створити сесію для цього матчу';

      const extLink = match.matchUrl
        ? `<a class="uvf-match-link" href="${escapeHtml(match.matchUrl)}" target="_blank" rel="noopener noreferrer" title="Відкрити статистику матчу на UVF">Інфо &#8599;</a>`
        : '';
      const refRow = match.referees
        ? `<div class="uvf-match-refs">Судді: ${escapeHtml(match.referees)}</div>`
        : '';

      card.innerHTML = `
        <div class="uvf-match-top">
          <span class="uvf-match-time">${escapeHtml(match.time || '--:--')}</span>
          <span class="uvf-match-comp">${escapeHtml(match.competition || '')}</span>
          ${extLink}
        </div>
        <div class="uvf-match-teams">${escapeHtml(match.homeTeam)} <span class="uvf-vs">vs</span> ${escapeHtml(match.guestTeam)}</div>
        ${refRow}
      `;

      const linkEl = card.querySelector('.uvf-match-link');
      if (linkEl) {
        linkEl.addEventListener('click', e => e.stopPropagation());
      }

      card.addEventListener('click', () => startSessionFromUvfMatch(match));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startSessionFromUvfMatch(match);
        }
      });

      listEl.appendChild(card);
    });
  } catch (e) {
    listEl.innerHTML = '';
    listEl.appendChild(buildOfficialWarmupCard());
    const errEl = document.createElement('p');
    errEl.className = 'session-empty';
    errEl.style.color = '#ff4444';
    errEl.textContent = 'Не вдалося завантажити матчі з UVF.';
    listEl.appendChild(errEl);
  }
}

async function refreshUserSessions(username) {
  const listCont = eid('active-sessions-list');
  const modal = eid('session-modal');
  const btnCloseModal = eid('btn-close-modal');

  listCont.innerHTML = '<p class="session-empty">Завантаження сесій...</p>';

  try {
    const res = await fetch(`/api/users/${encodeURIComponent(username)}/sessions`);
    if (!res.ok) throw new Error('Failed to load sessions');
    const sessionsList = await res.json();

    listCont.innerHTML = '';
    if (!sessionsList.length) {
      listCont.innerHTML = '<p class="session-empty">Немає активних сесій для вашого користувача.</p>';
      return;
    }

    const heading = document.createElement('p');
    heading.className = 'session-list-heading';
    heading.textContent = `Активні сесії (${sessionsList.length}):`;
    listCont.appendChild(heading);

    sessionsList.forEach(sess => {
      const isCurrent = username === currentUser && sess.id === currentSessionId;
      const row = document.createElement('div');
      row.className = `session-item${isCurrent ? ' session-item-current' : ''}`;

      const joinBtn = document.createElement('button');
      joinBtn.type = 'button';
      joinBtn.className = 'session-item-main';
      joinBtn.innerHTML = `
        <span class="session-item-title">${escapeHtml(sess.name)}${isCurrent ? ' <span class="session-current-tag">поточна</span>' : ''}</span>
        <span class="session-item-meta">${escapeHtml(describeSessionState(sess.state))}</span>
      `;
      joinBtn.addEventListener('click', () => {
        selectSession(username, sess.id, sess.name, false);
        modal.style.display = 'none';
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'session-item-del';
      delBtn.title = 'Видалити сесію';
      delBtn.setAttribute('aria-label', `Видалити сесію ${sess.name}`);
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', async e => {
        e.stopPropagation();
        try {
          await fetch(`/api/users/${encodeURIComponent(username)}/sessions/${encodeURIComponent(sess.id)}`, {
            method: 'DELETE'
          });
          localStorage.removeItem(`vtimer_${username}_${sess.id}`);
          if (isCurrent) {
            currentSessionId = null;
            currentSessionName = null;
            sessionStorage.removeItem('activeSessionId');
            sessionStorage.removeItem('activeSessionName');
            updateSessionPill();
            if (btnCloseModal) btnCloseModal.style.display = 'none';
          }
          refreshUserSessions(username);
        } catch (err) {
          console.error('Failed to delete session', err);
        }
      });

      row.appendChild(joinBtn);
      row.appendChild(delBtn);
      listCont.appendChild(row);
    });
  } catch (e) {
    listCont.innerHTML = '<p class="session-empty" style="color:#ff4444;">Помилка підключення до сервера (тільки локальний режим).</p>';
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function openSessionChooser(username) {
  const modal = eid('session-modal');
  const stepAuth = eid('step-auth');
  const stepChoose = eid('step-choose');
  const userNameEl = eid('session-user-name');
  const newNameInput = eid('new-session-name');
  const btnCloseModal = eid('btn-close-modal');

  modalValidatedUser = username;
  if (userNameEl) userNameEl.textContent = username;
  if (newNameInput) newNameInput.value = '';
  if (btnCloseModal) {
    btnCloseModal.style.display = (currentUser && currentSessionId) ? 'inline-flex' : 'none';
  }

  stepAuth.style.display = 'none';
  stepChoose.style.display = 'block';
  modal.style.display = 'flex';
  refreshUserSessions(username);
  loadUvfMatches({ forceRefresh: false, showAll: false });
}

function selectSession(username, sessionId, sessionLabel, forceReset) {
  currentUser = username;
  currentSessionId = sessionId;
  currentSessionName = sessionLabel;
  sessionStorage.setItem('activeUser', username);
  sessionStorage.setItem('activeSessionId', sessionId);
  sessionStorage.setItem('activeSessionName', sessionLabel);
  updateSessionPill();
  loadSession(username, sessionId, forceReset);
}

async function initSession() {
  const modal = eid('session-modal');
  const input = eid('session-input');
  const btnValidate = eid('btn-validate');
  const btnStart = eid('btn-start-session');
  const btnChangeUser = eid('btn-change-user');
  const btnCloseModal = eid('btn-close-modal');
  const newNameInput = eid('new-session-name');
  const err = eid('session-error');
  const stepAuth = eid('step-auth');
  const stepChoose = eid('step-choose');

  const savedUser = sessionStorage.getItem('activeUser');
  const savedSessionId = sessionStorage.getItem('activeSessionId');
  const savedSessionName = sessionStorage.getItem('activeSessionName');

  if (savedUser && savedSessionId) {
    modal.style.display = 'none';
    selectSession(savedUser, savedSessionId, savedSessionName || savedUser, false);
  }

  btnValidate.addEventListener('click', async () => {
    const name = input.value.trim().toLowerCase();
    if (!name) {
      err.textContent = 'Введіть ім\'я користувача.';
      err.style.display = 'block';
      return;
    }

    // Secure server-side authentication
    try {
      const authRes = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name })
      });
      const authData = await authRes.json();

      if (!authData.valid) {
        err.textContent = 'Помилка: Користувач не знайдений у списку дозволених.';
        err.style.display = 'block';
        return;
      }
    } catch (e) {
      err.textContent = 'Помилка з\'єднання з сервером авторизації.';
      err.style.display = 'block';
      return;
    }

    err.style.display = 'none';
    openSessionChooser(name);
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') btnValidate.click();
    err.style.display = 'none';
  });

  async function createNewSession() {
    if (!modalValidatedUser) return;
    const customName = newNameInput ? newNameInput.value.trim() : '';
    try {
      const res = await fetch(`/api/users/${encodeURIComponent(modalValidatedUser)}/sessions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: customName })
      });
      if (res.ok) {
        const created = await res.json();
        modal.style.display = 'none';
        selectSession(modalValidatedUser, created.id, created.name, true);
        return;
      }
    } catch (e) {
      console.error('Failed to create session on server, using local fallback', e);
    }
    // Offline fallback
    const fallbackId = Date.now().toString(36);
    const fallbackName = customName || 'Локальна сесія';
    modal.style.display = 'none';
    selectSession(modalValidatedUser, fallbackId, fallbackName, true);
  }

  btnStart.addEventListener('click', createNewSession);
  if (newNameInput) {
    newNameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') createNewSession();
    });
  }

  if (btnChangeUser) {
    btnChangeUser.addEventListener('click', () => {
      stepChoose.style.display = 'none';
      stepAuth.style.display = 'block';
      input.value = '';
      err.style.display = 'none';
      input.focus();
    });
  }

  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  if (E.btnSessions) {
    E.btnSessions.addEventListener('click', () => {
      if (currentUser) {
        openSessionChooser(currentUser);
      }
    });
  }

  const btnUvfRefresh = eid('btn-uvf-refresh');
  if (btnUvfRefresh) {
    btnUvfRefresh.addEventListener('click', () => {
      loadUvfMatches({ forceRefresh: true, showAll: uvfShowAll });
    });
  }

  const btnUvfToggleAll = eid('btn-uvf-toggle-all');
  if (btnUvfToggleAll) {
    btnUvfToggleAll.addEventListener('click', () => {
      loadUvfMatches({ forceRefresh: false, showAll: !uvfShowAll });
    });
  }
}

function loadSession(username, sessionId, forceReset) {
  lastServerStateStr = "";

  if (forceReset) {
    resetTimer(true);
    return;
  }

  // Try server
  fetch(`/api/users/${encodeURIComponent(username)}/sessions/${encodeURIComponent(sessionId)}`)
    .then(r => {
      if (!r.ok) return null;
      return r.json();
    })
    .then(session => {
      if (session && session.name) {
        currentSessionName = session.name;
        sessionStorage.setItem('activeSessionName', session.name);
        updateSessionPill();
      }
      if (session && session.state) {
        applyState(session.state);
      } else {
        loadLocalFallback();
      }
    })
    .catch(() => loadLocalFallback());
}

function loadLocalFallback() {
  if (!currentUser || !currentSessionId) return;
  const raw = localStorage.getItem(`vtimer_${currentUser}_${currentSessionId}`);
  if (raw) {
    try { applyState(JSON.parse(raw)); }
    catch (e) { console.error(e); }
  } else {
    resetTimer(false);
  }
}

function applyState(state) {
  lastServerStateStr = JSON.stringify(state);
  isRunning = !!state.isRunning;
  startTs = state.startTs ?? null;
  elapsedAtPause = state.elapsedAtPause ?? 0;
  curStageIdx = state.curStageIdx ?? 0;
  isFinished = !!state.isFinished;
  scheduledStartTs = state.scheduledStartTs ?? null;

  restoreUI();
  if (isRunning) {
    startTimer(false);
  } else if (isFinished) {
    handleFinish(false);
  } else if (scheduledStartTs) {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    setStatus('scheduled');
  } else {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    setStatus(elapsedAtPause > 0 ? 'paused' : 'idle');
  }
}

function initTheme() {
  const themeBtn = eid('btn-theme');
  const icon = eid('theme-icon');
  
  const savedTheme = localStorage.getItem('vtimer_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  icon.innerHTML = savedTheme === 'dark' ? '☀️' : '🌙';

  themeBtn.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    const next = curr === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('vtimer_theme', next);
    icon.innerHTML = next === 'dark' ? '☀️' : '🌙';
  });
}

// ══════════════════════════════════════════════════════
//  INIT
// ══════════════════════════════════════════════════════
function init() {
  E = {
    statusDot:      eid('status-dot'),
    statusText:     eid('status-text'),
    btnPlay:        eid('btn-play'),
    btnPlayIcon:    eid('btn-play-icon'),
    btnPlayLabel:   eid('btn-play-label'),
    btnReset:         eid('btn-reset'),
    btnDismiss:       eid('btn-dismiss'),
    btnSessions:      eid('btn-sessions'),
    sessionPillLabel: eid('session-pill-label'),
    matchStartInput:  eid('match-start-input'),
    dcTotalTime:      eid('dc-total-time'),
    dcMatchStartVal:  eid('dc-match-start-val'),
    dcStageTime:      eid('dc-stage-time'),
    dcStageName:      eid('dc-stage-name'),
    detailsBadge:   eid('details-badge'),
    detailsTitle:   eid('details-title'),
    detailsVal:     eid('details-countdown-val'),
    progFill:       eid('prog-fill'),
    stageList:      eid('stage-list'),
    listCountBadge: eid('list-count-badge'),
    stageArcs:      eid('stage-arcs'),
    arcConsumed:    eid('arc-consumed'),
    tickMarks:      eid('tick-marks'),
    matchOverlay:   eid('match-overlay'),
  };

  buildDonut();
  setArcStates(TOTAL_SEC);
  renderList(0);
  updateDetails(0, TOTAL_SEC);
  updateDonutCenter(TOTAL_SEC);
  updateMatchStartUI(true);
  setStatus('idle');

  initTheme();
  initSession();

  // Poll server every 1.5 seconds for cross-browser sync
  setInterval(pollServer, 1500);
  // Keep device-time match start display fresh and auto-start scheduled timers
  setInterval(checkClockTick, 1000);

  if (E.matchStartInput) {
    E.matchStartInput.addEventListener('change', () => {
      const val = E.matchStartInput.value;
      if (!val || !val.includes(':')) return;
      const [h, m] = val.split(':').map(Number);
      if (!Number.isNaN(h) && !Number.isNaN(m)) {
        setMatchStartTime(h, m);
        E.matchStartInput.blur();
      }
    });
  }

  E.btnPlay.addEventListener('click', () => {
    if (isFinished) return;
    isRunning ? pauseTimer(true) : startTimer(true);
  });
  E.btnReset.addEventListener('click', () => resetTimer(true));
  E.stageList.addEventListener('click', e => {
    const btn = e.target.closest('.si-start');
    if (btn) startFromStage(Number(btn.dataset.stageIdx));
  });
  E.btnDismiss.addEventListener('click', () => {
    E.matchOverlay.classList.remove('visible');
    E.matchOverlay.setAttribute('aria-hidden', 'true');
  });

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (!isFinished) isRunning ? pauseTimer(true) : startTimer(true);
    } else if (e.code === 'KeyR') {
      resetTimer(true);
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
