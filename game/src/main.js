// Midnight Cat Café — game logic.
// Both pictures share one scene renderer and one DIFFS table (scene.js);
// a tap on either side is converted to 600x450 logical coordinates and
// tested against the same differences, so markers always stay in sync.

import { LEVELS, renderScene, W, H } from './scene.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');

const STR = {
  en: {
    title: '🐱 Midnight Cat Café',
    subtitle: 'Spot the difference · 3 cozy scenes · 21 differences',
    levels: 'Levels', sound: 'Sound', hint: 'Hint', restart: 'Restart',
    howto: 'Tap either picture where they differ — find all 7!',
    remaining: (n) => `🔍 ${n} left`,
    time: (t) => `⏱ ${t}`,
    mistakes: (n) => `✗ ${n} mistakes`,
    streak: (n) => (n >= 2 ? `🔥 streak ×${n}` : ''),
    found: ['Found one! The cats approve. 🐾', 'Sharp eyes!', 'That one was sneaky.', 'Purr-fect spot!', 'The sleeping cat twitched.'],
    miss: 'Not there — +5 seconds. The cats saw that.',
    already: 'You already found that one.',
    hintMsg: 'Follow the glowing ring…',
    noHints: 'No hints left — trust your eyes!',
    choose: 'Choose a scene',
    chooseSub: 'Every scene hides 7 differences. Wrong taps add 5 seconds — the cats are judging you.',
    keys: 'Keys: arrows move the ring · Enter taps · H hint · R restart · M mute · Esc levels',
    foot: 'Original art drawn in code · works offline · no cats were woken',
    levelMeta: (i) => `Scene ${i + 1} · 7 differences · 3 hints`,
    play: 'Play',
    winTitle: 'Scene complete! 🎉',
    winStats: (t, m, h) => `Time ${t} · ${m} mistakes · ${h} hints used`,
    winCat: 'All three cats are impressed. The black one is pretending not to be.',
    next: 'Next scene ▶', again: 'Play again', backLevels: 'All scenes',
    lastWin: 'You finished every scene! 🏆',
    levelOf: (i, name) => `Scene ${i + 1}/3 · ${name}`,
  },
  zh: {
    title: '🐱 深夜猫咪咖啡馆',
    subtitle: '找不同 · 3 个温馨场景 · 共 21 处差异',
    levels: '关卡', sound: '音效', hint: '提示', restart: '重开',
    howto: '点任意一张图里不一样的地方——找齐 7 处！',
    remaining: (n) => `🔍 还剩 ${n} 处`,
    time: (t) => `⏱ ${t}`,
    mistakes: (n) => `✗ 失误 ${n} 次`,
    streak: (n) => (n >= 2 ? `🔥 连对 ×${n}` : ''),
    found: ['找到啦！猫猫表示认可 🐾', '眼力真好！', '这处藏得好深。', '完美命中！', '睡觉的猫耳朵动了一下。'],
    miss: '不在这里——加 5 秒，猫猫都看见了。',
    already: '这处已经找到啦。',
    hintMsg: '跟着发光的圈圈看……',
    noHints: '提示用完啦——相信自己的眼睛！',
    choose: '选择场景',
    chooseSub: '每个场景藏了 7 处差异。点错加 5 秒——猫猫在旁边看着呢。',
    keys: '键盘：方向键移动光圈 · 回车点击 · H 提示 · R 重开 · M 静音 · Esc 关卡',
    foot: '原创代码绘制 · 可离线游玩 · 没有吵醒任何一只猫',
    levelMeta: (i) => `第 ${i + 1} 关 · 7 处差异 · 3 次提示`,
    play: '开始',
    winTitle: '本关完成！🎉',
    winStats: (t, m, h) => `用时 ${t} · 失误 ${m} 次 · 用了 ${h} 次提示`,
    winCat: '三只猫都很佩服。黑猫在假装不在意。',
    next: '下一关 ▶', again: '再玩一次', backLevels: '全部关卡',
    lastWin: '三个场景全部通关！🏆',
    levelOf: (i, name) => `第 ${i + 1}/3 关 · ${name}`,
  },
};

let lang = params.get('lang') === 'zh' ? 'zh' : 'en';
const t = () => STR[lang];

const state = {
  levelIndex: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  streak: 0,
  startedAt: 0,
  penaltyMs: 0,
  pausedMs: 0,
  pauseStart: 0,
  playing: false,
  finished: false,
  muted: false,
  cursor: { x: 300, y: 225, visible: false },
  stars: loadStars(),
};

function loadStars() {
  try { return JSON.parse(localStorage.getItem('cat-cafe-stars') || '{}'); }
  catch { return {}; }
}
function saveStars() {
  try { localStorage.setItem('cat-cafe-stars', JSON.stringify(state.stars)); } catch { /* offline file: fine */ }
}

// ---------- sound: tiny Web Audio synth, created on first interaction ----------
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (!audioCtx || state.muted) return;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const start = audioCtx.currentTime + at;
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(gain, start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}
const sfx = {
  found() { tone(660, 0, 0.16); tone(990, 0.09, 0.22); },
  miss() { tone(160, 0, 0.18, 'triangle', 0.14); },
  hint() { tone(880, 0, 0.14); tone(1174, 0.1, 0.18); },
  win() { tone(523, 0, 0.22); tone(659, 0.14, 0.22); tone(784, 0.28, 0.34); tone(1046, 0.44, 0.4); },
  click() { tone(440, 0, 0.07, 'triangle', 0.08); },
};

// ---------- rendering ----------
function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function elapsedMs() {
  if (!state.startedAt) return 0;
  const now = state.pauseStart || performance.now();
  return Math.max(0, now - state.startedAt - state.pausedMs) + state.penaltyMs;
}

function markerEl(diff, cls) {
  const el = document.createElement('div');
  el.className = cls;
  el.style.left = `${(diff.x / W) * 100}%`;
  el.style.top = `${(diff.y / H) * 100}%`;
  el.style.width = `${((diff.radius * 2) / W) * 100}%`;
  el.style.aspectRatio = '1';
  return el;
}

function drawPictures() {
  const level = LEVELS[state.levelIndex];
  for (const [id, variant] of [['pic-a', 'A'], ['pic-b', 'B']]) {
    const pic = $(id);
    pic.innerHTML = renderScene(level, variant);
    for (const diff of level.diffs) {
      if (state.found.has(diff.id)) pic.appendChild(markerEl(diff, 'marker'));
      if (DEBUG) {
        const d = markerEl(diff, 'debug-dot');
        d.textContent = diff.id;
        pic.appendChild(d);
      }
    }
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.id = `cursor-${variant.toLowerCase()}`;
    pic.appendChild(ring);
  }
  positionCursor();
}

function positionCursor() {
  for (const id of ['cursor-a', 'cursor-b']) {
    const ring = $(id);
    if (!ring) continue;
    ring.style.display = state.cursor.visible && state.playing ? 'block' : 'none';
    ring.style.left = `${(state.cursor.x / W) * 100}%`;
    ring.style.top = `${(state.cursor.y / H) * 100}%`;
  }
}

function updateStatus() {
  const level = LEVELS[state.levelIndex];
  $('stat-remaining').textContent = t().remaining(level.diffs.length - state.found.size);
  $('stat-time').textContent = t().time(fmtTime(elapsedMs()));
  $('stat-mistakes').textContent = t().mistakes(state.mistakes);
  const streak = t().streak(state.streak);
  $('stat-streak').textContent = streak;
  $('stat-streak').style.display = streak ? '' : 'none';
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('btn-hint').disabled = state.hintsLeft <= 0 || state.finished;
  $('level-name').textContent = t().levelOf(state.levelIndex, level.name[lang]);
}

function say(msg) { $('message').textContent = msg; }

function applyLang() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  $('game-title').textContent = t().title;
  $('subtitle').textContent = t().subtitle;
  document.title = lang === 'zh' ? '深夜猫咪咖啡馆 — 找不同' : 'Midnight Cat Café — Spot the Difference';
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const v = t()[el.dataset.i18n];
    if (typeof v === 'string') el.textContent = v;
  }
  $('btn-lang').textContent = lang === 'zh' ? 'EN' : '中文';
  updateStatus();
  buildLevelCards();
}

// ---------- views ----------
function show(view) {
  $('play-view').hidden = view !== 'play';
  $('levels-view').hidden = view !== 'levels';
  $('win-view').hidden = view !== 'win';
  if (view !== 'play') pauseTimer(true); else pauseTimer(false);
}

function buildLevelCards() {
  const wrap = $('level-cards');
  wrap.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card';
    const stars = state.stars[level.id] || 0;
    card.innerHTML = `<div class="thumb">${renderScene(level, 'A')}</div>
      <h3>${level.name[lang]}</h3>
      <p>${t().levelMeta(i)}</p>
      <p class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>`;
    card.addEventListener('click', () => { ensureAudio(); sfx.click(); startLevel(i); });
    wrap.appendChild(card);
  });
}

function startLevel(i) {
  state.levelIndex = i;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.streak = 0;
  state.penaltyMs = 0;
  state.pausedMs = 0;
  state.pauseStart = 0;
  state.finished = false;
  state.playing = true;
  state.startedAt = performance.now();
  drawPictures();
  updateStatus();
  say(t().howto);
  show('play');
}

// ---------- core tap logic ----------
function tapAt(x, y, picEl) {
  if (!state.playing || state.finished) return;
  ensureAudio();
  const level = LEVELS[state.levelIndex];
  // Nearest difference whose tolerance circle contains the tap wins,
  // so overlapping circles never steal each other's hits.
  let best = null;
  let bestDist = Infinity;
  for (const diff of level.diffs) {
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d <= diff.radius && d < bestDist) { best = diff; bestDist = d; }
  }
  if (best && state.found.has(best.id)) {
    say(t().already);
    return;
  }
  if (best) {
    state.found.add(best.id);
    state.streak += 1;
    for (const id of ['pic-a', 'pic-b']) $(id).appendChild(markerEl(best, 'marker'));
    sfx.found();
    say(t().found[Math.floor(Math.random() * t().found.length)]);
    updateStatus();
    if (state.found.size === level.diffs.length) finishLevel();
    return;
  }
  // Miss: red X where tapped, shake, +5s penalty, streak reset.
  state.mistakes += 1;
  state.streak = 0;
  state.penaltyMs += 5000;
  sfx.miss();
  say(t().miss);
  if (picEl) {
    const xEl = document.createElement('div');
    xEl.className = 'miss-x';
    xEl.textContent = '✗';
    xEl.style.left = `${(x / W) * 100}%`;
    xEl.style.top = `${(y / H) * 100}%`;
    picEl.appendChild(xEl);
    setTimeout(() => xEl.remove(), 700);
    picEl.classList.remove('shake');
    void picEl.offsetWidth;
    picEl.classList.add('shake');
  }
  updateStatus();
}

function finishLevel() {
  state.finished = true;
  state.playing = false;
  sfx.win();
  const level = LEVELS[state.levelIndex];
  const secs = elapsedMs() / 1000;
  let stars = 1;
  if (secs <= 150 && state.mistakes <= 3 && state.hintsUsed === 0) stars = 3;
  else if (secs <= 240 && state.mistakes <= 6) stars = 2;
  state.stars[level.id] = Math.max(state.stars[level.id] || 0, stars);
  saveStars();
  $('win-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('win-title').textContent = state.levelIndex === LEVELS.length - 1 ? t().lastWin : t().winTitle;
  $('win-stats').textContent = `${level.name[lang]} · ${t().winStats(fmtTime(elapsedMs()), state.mistakes, state.hintsUsed)}`;
  $('win-cat').textContent = t().winCat;
  $('btn-next').textContent = t().next;
  $('btn-next').style.display = state.levelIndex < LEVELS.length - 1 ? '' : 'none';
  $('btn-again').textContent = t().again;
  $('btn-win-levels').textContent = t().backLevels;
  setTimeout(() => show('win'), 650);
}

function useHint() {
  if (!state.playing || state.finished) return;
  ensureAudio();
  const level = LEVELS[state.levelIndex];
  const remaining = level.diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  if (state.hintsLeft <= 0) { say(t().noHints); return; }
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  // Reveal the easiest remaining difference first.
  const order = { easy: 0, medium: 1, hard: 2 };
  remaining.sort((a, b) => order[a.difficulty] - order[b.difficulty]);
  const diff = remaining[0];
  sfx.hint();
  say(t().hintMsg);
  for (const id of ['pic-a', 'pic-b']) {
    const ring = markerEl(diff, 'hint-ring');
    $(id).appendChild(ring);
    setTimeout(() => ring.remove(), 2400);
  }
  updateStatus();
}

// ---------- timer ----------
function pauseTimer(pause) {
  if (!state.startedAt || state.finished) return;
  if (pause && !state.pauseStart) state.pauseStart = performance.now();
  if (!pause && state.pauseStart) {
    state.pausedMs += performance.now() - state.pauseStart;
    state.pauseStart = 0;
  }
}
setInterval(() => { if (state.playing && !state.finished) updateStatus(); }, 500);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseTimer(true);
  else if (state.playing) pauseTimer(false);
});

// ---------- input: Pointer Events unify mouse / touch / pen ----------
for (const id of ['pic-a', 'pic-b']) {
  const pic = $(id);
  pic.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const rect = pic.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * W;
    const y = ((ev.clientY - rect.top) / rect.height) * H;
    if (x < 0 || x > W || y < 0 || y > H) return;
    state.cursor = { x, y, visible: state.cursor.visible };
    tapAt(x, y, pic);
  });
}

$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => { ensureAudio(); sfx.click(); startLevel(state.levelIndex); });
$('btn-levels').addEventListener('click', () => { ensureAudio(); sfx.click(); buildLevelCards(); show('levels'); });
$('btn-lang').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  applyLang();
  if (!$('play-view').hidden) { drawPictures(); updateStatus(); }
});
$('btn-sound').addEventListener('click', () => {
  state.muted = !state.muted;
  $('btn-sound').setAttribute('aria-pressed', String(!state.muted));
  $('btn-sound').firstChild.textContent = state.muted ? '🔇 ' : '🔊 ';
  if (!state.muted) { ensureAudio(); sfx.click(); }
});
$('btn-next').addEventListener('click', () => startLevel(Math.min(state.levelIndex + 1, LEVELS.length - 1)));
$('btn-again').addEventListener('click', () => startLevel(state.levelIndex));
$('btn-win-levels').addEventListener('click', () => { buildLevelCards(); show('levels'); });

document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'r') { startLevel(state.levelIndex); return; }
  if (key === 'm') { $('btn-sound').click(); return; }
  if (ev.key === 'Escape') { buildLevelCards(); show('levels'); return; }
  if (ev.key === 'Enter' && !$('win-view').hidden) {
    if (state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
    else { buildLevelCards(); show('levels'); }
    return;
  }
  const step = ev.shiftKey ? 28 : 12;
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[ev.key] && state.playing) {
    ev.preventDefault();
    if (!state.cursor.visible) state.cursor = { x: W / 2, y: H / 2, visible: true };
    state.cursor.visible = true;
    state.cursor.x = Math.min(W - 4, Math.max(4, state.cursor.x + moves[ev.key][0]));
    state.cursor.y = Math.min(H - 4, Math.max(4, state.cursor.y + moves[ev.key][1]));
    positionCursor();
    return;
  }
  if ((ev.key === 'Enter' || ev.key === ' ') && state.playing && state.cursor.visible) {
    ev.preventDefault();
    tapAt(state.cursor.x, state.cursor.y, $('pic-a'));
  }
});

// Small read-only handle so automated tests can verify real state
// (it cannot change the game; taps still go through tapAt).
window.__catCafe = {
  state: () => ({
    level: state.levelIndex,
    found: [...state.found],
    remaining: LEVELS[state.levelIndex].diffs.length - state.found.size,
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    finished: state.finished,
    elapsedMs: Math.round(elapsedMs()),
  }),
  diffs: () => LEVELS[state.levelIndex].diffs.map((d) => ({ ...d })),
};

applyLang();
const startParam = Number(params.get('level'));
startLevel(Number.isInteger(startParam) && startParam >= 0 && startParam < LEVELS.length ? startParam : 0);
if (params.has('levels')) { buildLevelCards(); show('levels'); }
