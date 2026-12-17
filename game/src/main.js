// Midnight Cat Café — game logic.
// Both pictures share one scene renderer and one DIFFS table (scene.js);
// a tap on either side is converted to 600x450 logical coordinates and
// tested against the same differences, so markers always stay in sync.

import { LEVELS, renderScene, W, H, zonesForLevel } from './scene.js';
import { heroCatStates, catSeekToMain, gingerCat, greyCat, blackCat } from './cats.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');

const STR = {
  en: {
    title: '🐱 Midnight Cat Café',
    subtitle: 'A cozy spot-the-difference café',
    levels: 'Levels', sound: 'Sound', hint: 'Hint', restart: 'Restart',
    directL2: 'Play Level 2',
    directL3: 'Play Level 3',
    difficulty: 'Difficulty',
    difficultyNames: { easy: '🌿 Easy', normal: '🐱 Normal', hard: '🔥 Hard' },
    difficultyShort: { easy: 'Easy', normal: 'Normal', hard: 'Hard' },
    howto: 'Tap where the pictures differ — find all 7!',
    howtoCafe: 'Open the wardrobe, drawer and under the bed to look inside.',
    close: 'Close', backInside: 'Back inside', back: 'Back',
    place: { main: 'the café', yard: 'the yard', wardrobe: 'the wardrobe', drawer: 'the drawer', bed: 'under the bed' },
    openMsg: {
      wardrobe: 'You open the wardrobe… it smells of lavender and warm sweaters.',
      drawer: 'You slide the drawer open… spoons, candies and letters.',
      bed: 'You peek under the bed… a cosy little treasure cave.',
      yard: 'You step into the yard. The campfire crackles under the stars.',
      main: 'Back inside, where it is warm and smells of cocoa.',
    },
    popupHint: 'Compare A and B up close — tap a difference, or close to keep exploring.',
    lightsOff: 'Lights out… wait, is one little lamp still glowing? Follow the paw prints.',
    lightsOn: 'Lights on — warm and golden again.',
    fireMsg: 'You add a log. The fire sighs happily and flares up.',
    gingerSwitch: 'Lights out… look for what still glows.',
    gingerLampHint: 'Lights out — is something different in the dark? ⭐',
        catDemo: {
      wardrobe: 'Psst — differences hide inside the wardrobe! 🐾',
      drawer: 'Psst — peek inside the drawer! 🐾',
      bed: 'Psst — something might hide under the bed! 🐾',
    },
    tutorialSkip: 'Skip tutorial',
    tutorial: [
      '☕ Welcome! First, tap anywhere to look around.',
      '🐾 Lovely. Now open the wardrobe, drawer or under the bed — differences hide inside!',
      '🌙 Curious? Push the arched door and step into the starry yard.',
      '⭐ One last trick: switch the lights off and find the lamp that keeps glowing.',
      '🎉 That is everything — find the rest at your own pace!',
    ],
    lampOnTap: 'The little star lamp looks the same… try switching the lights off.',
    hintDark: 'This one only shows in the dark — lights off, follow the glowing ring…',
    pondMsg: 'Plip! A fish leaps out of the pond to say hello.',
    hintPlace: (place) => `One is hiding in ${place} — follow the glowing ring…`,
    remaining: (n) => `🔍 ${n} left`,
    time: (t) => `⏱ ${t}`,
    mistakes: (n) => `✗ ${n} mistakes`,
    streak: (n) => (n >= 2 ? `🔥 streak ×${n}` : ''),
    found: ['Found one! 🐾', 'Sharp eyes!', 'That one was hiding well.', 'Perfect spot!'],
    miss: 'Not quite — +5 seconds. Take your time.',
    already: 'You already found that one.',
    hintMsg: 'Follow the glowing ring…',
    noHints: 'No hints left — trust your eyes!',
    choose: 'Choose a scene',
    chooseSub: 'Scene 1 hides 7 differences, scene 2 hides 10 (4 wrong taps end it), scene 3 hides 12.',
    keys: 'Keys: arrows move the ring · Enter taps · H hint · R restart · M mute · Esc levels',
    foot: 'Original art drawn in code · works offline',
    levelMeta: (i) => `Scene ${i + 1} · ${diffCountFor(LEVELS[i])} differences${i === 0 ? ' · gentle tutorial' : i === 1 ? ` · ${maxMistakesFor(LEVELS[i])} wrong taps = game over` : ' · Spring Festival'}`,
    play: 'Play',
    winTitle: 'Scene complete! 🎉',
    winStats: (t, m, h) => `Time ${t} · ${m} mistakes · ${h} hints used`,
    winCat: 'Tangyuan and cocoa for everyone. 🧧',
    failTitle: 'So close 🐾',
    failStats: (f, total) => `Found ${f} of ${total} — try again!`,
    failCat: 'Ginger brings you a warm drink. The cats believe in you — one more try?',
    bestTime: (t) => `Best ${t}`,
    newRecord: '🏆 New record!',
    notCleared: 'Not cleared yet',
    totalTime: (t) => `Total play time ${t}`,
    next: 'Next scene ▶', again: 'Play again', backLevels: 'All scenes',
    lastWin: 'You finished every scene! 🏆',
    levelOf: (i, name) => `Scene ${i + 1}/3 · ${name}`,
    xmas: {
      howto: '🎄 Christmas town! Find 10 differences — 4 wrong taps end the game!',
      place: { main: 'the bedroom', yard: 'the street', square: 'the square', shop: 'the shop', sky: 'the sky', wardrobe: 'the wardrobe', drawer: 'the desk drawer', bed: 'under the bed' },
      openMsg: {
        wardrobe: 'You open the wardrobe… ribbons, ornaments and a teddy in a Santa hat.',
        drawer: 'You slide the desk drawer open… candy canes, cookies and letters.',
        bed: 'You peek under the bed… gifts, a toy train and a sleepy teddy.',
        yard: 'Out on the Christmas street — shop windows glow in the snow.',
        square: 'The square! A huge tree, market stalls and a frozen fountain.',
        shop: 'Inside the little Christmas shop, warm and full of toys.',
        sky: 'Looking up — stars, the moon and shooting stars.',
        main: 'Back in the cosy bedroom.',
      },
      lightsOff: 'Lights out… wait, is the little tree still glowing? Follow the paw prints.',
      lampOnTap: 'The tree lights look the same… try switching the room lights off.',
      gingerLampHint: 'Lights out — look at the little tree! 🎄',
      santaArrive: '🎅 Ho ho ho! Merry Christmas!',
      santaGift: '🎁',
      santaBye: 'Merry Christmas! 🎄',
      giftBurst: '🎁 Pop! Ribbons, stars, bells and candy canes burst out!',
      giftCat: '🎁 Surprise!',
      missLeft: (n) => `Not quite — ${n} ${n === 1 ? 'chance' : 'chances'} left!`,
      failTitle: 'Out of chances 🎄',
      failStats: (f, total) => `Found ${f} of ${total} — try again!`,
      failCat: 'Cocoa first, then one more try. The cats are cheering for you. 🎄',
      catDemo: {
        wardrobe: 'Psst — differences hide inside the wardrobe! 🐾',
        drawer: 'Psst — peek inside the desk drawer! 🐾',
        bed: 'Psst — something might hide under the bed! 🐾',
      },
    },
    ny: {
      howto: '🧧 Spring Festival! Find 12 differences among the lanterns and couplets!',
      place: { main: 'the living room', yard: 'the street', square: 'the stage', shop: 'the bedroom', wardrobe: 'the goods cabinet', drawer: 'the red-packet drawer', bed: 'under the sofa' },
      openMsg: {
        wardrobe: 'You open the Spring Festival goods cabinet… oranges, gift boxes and a lion head.',
        drawer: 'You slide the drawer open… red packets, gold coins and candies.',
        bed: 'You peek under the sofa… a fu box, packets and a toy lion.',
        yard: 'Out on the Chinese street — lanterns, couplets and a full moon.',
        square: 'The stage! Two lion dancers hop under the big fu.',
        shop: 'The bedroom, red quilt and a full moon in the window.',
        main: 'Back in the living room, tangyuan still steaming.',
      },
      lightsOff: 'Lights out… wait, are the red lanterns still glowing on one side?',
      lampOnTap: 'The lanterns look the same… try switching the room lights off.',
      gingerLampHint: 'Lights out — look at the red lanterns! 🏮',
      giftBurst: '🧧 Pop! A red packet bursts open — coins, candies and good luck!',
      giftCat: '🧧 A red packet!',
      crackerMsg: '🧨 Crackle crackle! Happy Spring Festival!',
      lionMsg: '🦁 The lion dancers bounce and blink — Happy Spring Festival!',
      drumMsg: '🥁 Dong! The big drum sets the lion dancers hopping.',
      kidsMsg: '🏮 Happy Spring Festival!',
      failTitle: 'So close 🧧',
      failStats: (f, total) => `Found ${f} of ${total} — try again!`,
      failCat: 'Tangyuan first, then one more try. Happy Spring Festival! 🧧',
      catDemo: {
        wardrobe: 'Psst — differences hide inside the goods cabinet! 🐾',
        drawer: 'Psst — peek inside the red-packet drawer! 🐾',
        bed: 'Psst — something might hide under the sofa! 🐾',
      },
    },
    catMsg: { love: '', meow: '', hiss: '', puff: '', wake: '', glance: '', wakeGrey: '' },
  },
  zh: {
    title: '🐱 深夜猫咪咖啡馆',
    subtitle: '温馨治愈找不同',
    levels: '关卡', sound: '音效', hint: '提示', restart: '重开',
    directL2: '直接玩第二关',
    directL3: '直接玩第三关',
    difficulty: '难度',
    difficultyNames: { easy: '🌿 简单', normal: '🐱 普通', hard: '🔥 困难' },
    difficultyShort: { easy: '简单', normal: '普通', hard: '困难' },
    howto: '点两张图不一样的地方——找齐 7 处！',
    howtoCafe: '衣柜、抽屉、床底下都能打开翻翻。',
    close: '关闭', backInside: '回咖啡馆', back: '返回',
    place: { main: '咖啡馆里', yard: '院子里', wardrobe: '衣柜里', drawer: '抽屉里', bed: '床底下' },
    openMsg: {
      wardrobe: '打开衣柜啦……有薰衣草和暖毛衣的味道。',
      drawer: '拉开抽屉啦……勺子、糖果和信件。',
      bed: '探头看床底下……是个暖暖的小宝藏洞。',
      yard: '推门来到院子，篝火在星星下噼啪响。',
      main: '回到屋里啦，暖暖的，有可可的香味。',
    },
    popupHint: '近距离对比 A 和 B——点出不同，或者关掉继续探索。',
    lightsOff: '关灯啦……咦，好像还有一盏小灯亮着？跟着荧光爪印看看。',
    lightsOn: '开灯啦——又暖又亮。',
    fireMsg: '添了一根柴，篝火开心地旺了起来。',
    gingerSwitch: '关灯啦……看看还有什么亮着。',
    gingerLampHint: '关灯啦——看看黑暗里有什么不一样？⭐',
        catDemo: {
      wardrobe: '嘘，差异就藏在衣柜里面哦 🐾',
      drawer: '嘘，探头看看抽屉里面哦 🐾',
      bed: '嘘，床底下可能藏着东西哦 🐾',
    },
    tutorialSkip: '跳过教学',
    tutorial: [
      '☕ 欢迎！先点一点画面四处看看。',
      '🐾 真棒。再打开衣柜、抽屉或床底下翻一翻——差异就藏在里面！',
      '🌙 好奇吗？推开拱门，去星空小院子看看。',
      '⭐ 最后一招：关掉大灯，找找还有哪盏小灯亮着。',
      '🎉 都学会啦——剩下的慢慢找，不着急！',
    ],
    lampOnTap: '小星星夜灯看着一模一样……试试关掉大灯看看。',
    hintDark: '这处只有在黑暗里才看得见——关灯啦，跟着发光的圈圈看……',
    pondMsg: '扑通！一条鱼蹦出来跟你打招呼。',
    hintPlace: (place) => `有一处藏在${place}——跟着发光的圈圈看……`,
    remaining: (n) => `🔍 还剩 ${n} 处`,
    time: (t) => `⏱ ${t}`,
    mistakes: (n) => `✗ 失误 ${n} 次`,
    streak: (n) => (n >= 2 ? `🔥 连对 ×${n}` : ''),
    found: ['找到啦！🐾', '眼力真好！', '这处藏得好深。', '完美命中！'],
    miss: '差一点点——加 5 秒，慢慢来。',
    already: '这处已经找到啦。',
    hintMsg: '跟着发光的圈圈看……',
    noHints: '提示用完啦——相信自己的眼睛！',
    choose: '选择场景',
    chooseSub: '第一关 7 处差异，第二关 10 处（点错 4 次失败），第三关 12 处。',
    keys: '键盘：方向键移动光圈 · 回车点击 · H 提示 · R 重开 · M 静音 · Esc 关卡',
    foot: '原创代码绘制 · 可离线游玩',
    levelMeta: (i) => `第 ${i + 1} 关 · ${diffCountFor(LEVELS[i])} 处差异${i === 0 ? ' · 温柔教学关' : i === 1 ? ` · 点错 ${maxMistakesFor(LEVELS[i])} 次失败` : ' · 春节快乐'}`,
    play: '开始',
    winTitle: '本关完成！🎉',
    winStats: (t, m, h) => `用时 ${t} · 失误 ${m} 次 · 用了 ${h} 次提示`,
    winCat: '汤圆和热可可都安排上 🧧',
    failTitle: '就差一点点 🐾',
    failStats: (f, total) => `找到 ${f} / ${total} 处——再试一次吧！`,
    failCat: '橘猫给你递上热饮，猫猫们都相信你，再试一次好不好？',
    bestTime: (t) => `最佳 ${t}`,
    newRecord: '🏆 新纪录！',
    notCleared: '还没通关',
    totalTime: (t) => `累计游玩 ${t}`,
    next: '下一关 ▶', again: '再玩一次', backLevels: '全部关卡',
    lastWin: '三个场景全部通关！🏆',
    levelOf: (i, name) => `第 ${i + 1}/3 关 · ${name}`,
    xmas: {
      howto: '🎄 圣诞小镇！找齐 10 处不同，点错 4 次失败哦！',
      place: { main: '卧室里', yard: '街道上', square: '广场上', shop: '商店里', sky: '天空里', wardrobe: '衣柜里', drawer: '书桌抽屉里', bed: '床底下' },
      openMsg: {
        wardrobe: '打开衣柜啦……丝带、挂饰，还有戴圣诞帽的泰迪熊。',
        drawer: '拉开书桌抽屉啦……糖果手杖、饼干和信件。',
        bed: '探头看床底下……礼物、小火车和一只困困的泰迪。',
        yard: '来到圣诞街道啦，商店橱窗在雪里亮亮的。',
        square: '广场到啦！大圣诞树、市集摊位和结冰的喷泉。',
        shop: '走进小小的圣诞商店，暖暖的，全是玩具。',
        sky: '抬头看天空——星星、月亮，还有流星。',
        main: '回到暖暖的卧室啦。',
      },
      lightsOff: '关灯啦……咦，小圣诞树好像还亮着？跟着荧光爪印看看。',
      lampOnTap: '小圣诞树的彩灯看着一模一样……试试关掉大灯看看。',
      gingerLampHint: '关灯啦——看看小圣诞树！🎄',
      santaArrive: '🎅 呵呵呵！圣诞快乐！',
      santaGift: '🎁',
      santaBye: '圣诞快乐！🎄',
      giftBurst: '🎁 砰！彩带、星星、铃铛和糖果手杖蹦出来啦！',
      giftCat: '🎁 惊喜！',
      missLeft: (n) => `点错啦，还剩 ${n} 次机会！`,
      failTitle: '机会用完啦 🎄',
      failStats: (f, total) => `找到 ${f} / ${total} 处——再试一次吧！`,
      failCat: '先喝口热可可暖暖，猫猫们给你加油，再试一次吧 🎄',
      catDemo: {
        wardrobe: '嘘，差异就藏在衣柜里面哦 🐾',
        drawer: '嘘，探头看看书桌抽屉里面哦 🐾',
        bed: '嘘，床底下可能藏着东西哦 🐾',
      },
    },
    ny: {
      howto: '🧧 春节快乐！在灯笼和对联之间找齐 12 处不同！',
      place: { main: '客厅里', yard: '街道上', square: '舞台上', shop: '卧室里', wardrobe: '年货柜里', drawer: '红包抽屉里', bed: '沙发底下' },
      openMsg: {
        wardrobe: '打开年货柜啦……橘子、年货礼盒，还有一个小狮头。',
        drawer: '拉开抽屉啦……红包、金币和糖果。',
        bed: '探头看沙发底下……福字盒、红包和一只小狮子。',
        yard: '来到中国风街道啦，灯笼、对联，还有一轮满月。',
        square: '舞台到啦！大大的福字下，两只舞狮蹦蹦跳跳。',
        shop: '卧室里红被子暖暖的，窗外是满月。',
        main: '回到客厅啦，汤圆还冒着热气。',
      },
      lightsOff: '关灯啦……咦，红灯笼好像只有一边还亮着？',
      lampOnTap: '红灯笼看着一模一样……试试关掉大灯看看。',
      gingerLampHint: '关灯啦——看看红灯笼！🏮',
      giftBurst: '🧧 砰！红包打开啦，金币、糖果和好运一起蹦出来！',
      giftCat: '🧧 红包！',
      crackerMsg: '🧨 噼里啪啦！春节快乐！',
      lionMsg: '🦁 舞狮眨着大眼睛蹦蹦跳跳，春节快乐！',
      drumMsg: '🥁 咚！大鼓一响，舞狮蹦得更欢啦。',
      kidsMsg: '🏮 春节快乐！',
      failTitle: '就差一点点 🧧',
      failStats: (f, total) => `找到 ${f} / ${total} 处——再试一次吧！`,
      failCat: '先吃碗汤圆暖暖，春节快乐，再试一次吧 🧧',
      catDemo: {
        wardrobe: '嘘，差异就藏在年货柜里面哦 🐾',
        drawer: '嘘，探头看看红包抽屉里面哦 🐾',
        bed: '嘘，沙发底下可能藏着东西哦 🐾',
      },
    },
    catMsg: { love: '', meow: '', hiss: '', puff: '', wake: '', glance: '', wakeGrey: '' },
  },
};

// Default language comes from the page itself (<html lang>): the
// submitted build ships lang="en", the Chinese trial file lang="zh-CN".
// ?lang=zh / ?lang=en overrides. No storage involved, so a blocked
// localStorage can never flip or break the default.
let lang = params.get('lang') === 'zh' ? 'zh'
  : params.get('lang') === 'en' ? 'en'
  : (document.documentElement.lang || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
const t = () => STR[lang];
// Level 2 (Christmas) overrides place names / messages; everything else
// shares level 1's strings and mechanics.
const themeStr = () => (LEVELS[state.levelIndex].theme ? t()[LEVELS[state.levelIndex].theme] : null);
const placeName = (k) => (themeStr()?.place || t().place)[k];
const openMsg = (k) => (themeStr()?.openMsg || t().openMsg)[k];

// ---------- difficulty tiers ----------
// Easy / Normal / Hard change only how many differences are drawn,
// how many hints you get and (level 2 only) how many wrong taps end
// the game. There is deliberately NO time-limit failure: the clock
// only feeds best-time records, keeping the cosy mood. Normal is
// exactly the original game (7/10/12 differences, 4 chances on L2).
const DIFFICULTY_IDS = ['easy', 'normal', 'hard'];
const DIFFICULTY = {
  easy: { diffDelta: -2, hintDelta: 2, maxMistakes: 6, starScale: 0.72 },
  normal: { diffDelta: 0, hintDelta: 0, maxMistakes: 4, starScale: 1 },
  hard: { diffDelta: 2, hintDelta: -1, maxMistakes: 3, starScale: 1.28 },
};
function loadDifficulty() {
  const fromUrl = params.get('difficulty');
  if (DIFFICULTY_IDS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('cat-cafe-difficulty');
    if (DIFFICULTY_IDS.includes(saved)) return saved;
  } catch (err) { if (DEBUG) console.warn('[cat-cafe] difficulty unreadable', err); }
  return 'normal';
}
function diffCountFor(level, difficulty = state.difficulty) {
  return (level.diffCount || 7) + DIFFICULTY[difficulty].diffDelta;
}
function hintsFor(level, difficulty = state.difficulty) {
  const base = level.tutorial ? 5 : level.theme === 'ny' ? 2 : 3;
  return Math.max(1, base + DIFFICULTY[difficulty].hintDelta);
}
function maxMistakesFor(level, difficulty = state.difficulty) {
  return level.maxMistakes ? DIFFICULTY[difficulty].maxMistakes : null;
}
const difficultyName = (d = state.difficulty) => t().difficultyNames[d];

const state = {
  levelIndex: 0,
  difficulty: loadDifficulty(),
  found: new Set(),
  foundOrder: [], // find sequence, for numbered markers
  mistakes: 0,
  hintsLeft: 3,
  hintTarget: null,   // { id, stage } tiered hint: 1 = area, 2 = exact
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
  stars: {},  // filled from records below
  catPets: 0,
  lastReaction: '',
  lastEncounter: '',  // 'love' | 'quarrel' | '' (cat-cat meeting)
  reactionStep: {},
  catReactUntil: {}, // reaction animation + 1s cooldown: clicks ignored
  catPetStreak: {},  // consecutive pets; the 4th in a row always hisses
  catLastPetAt: {},
  view: 'main',      // level 1: 'main' room or 'yard'
  popup: null,       // level 1 close-up: 'wardrobe' | 'drawer' | 'bed'
  lights: true,
  catTime: { ginger: 0, grey: 0, black: 0 }, // per-cat AI clocks (synced A/B)
  catFrozenUntil: {},  // petting pauses that cat's clock; it faces you
  prevCatState: {},
  lastManualLightsAt: -1e9,
  lastGingerLightsAt: -1e9,
  tutorialStep: -1,   // -1 hidden, 0..3 teaching, 4 done message
  tutorialDone: new Set(),
  activeDiffs: [],    // this game's 7, drawn from the level-1 pool
  catPos: [],
  catRender: {},      // smoothed render spots (glide out of a diff zone when stopping)
  catOverride: {},    // scripted detours (investigate a miss, wake theatre, lamp hint)
  catFadeInUntil: {},
  lampHintDone: false, // ginger's lights-off hint fires once per game
  popupClosing: false,
  viewTransition: false,
  lastCatDemoAt: 0,
  tutorialDemoDone: false,
  gifts: [],          // level 2: scattered at game start, fixed all game
  santaDone: false,
  weather: 'light',   // levels 2-3: 'clear' | 'light' | 'heavy', rolled per game
  snowAmt: { ginger: 0, grey: 0, black: 0 }, // snow settled on each cat (capped)
  santa: null,        // level 2 NPC: { where, x, y, phase }
  hatCat: null,       // the one cat Santa gave his hat to
  failed: false,
  viewStack: [],
  greyWokenAt: -1e9,
  session: 0,        // bumped on every start/leave; stale timers check it
  finishedAt: 0,     // freezes the clock the moment a game ends
  pendingFail: false, // 4th miss landed; input locked until fail screen
  kids: null,         // level 3: a pair of children playing on the street
  kidsNextAt: Infinity,
  fwLit: false,       // level 3: kids lit the street firework tube
  fwPhase: null,      // null | 'walk' | 'fuse' while lighting it
  streetSince: null,  // continuous street-stay timer for the above
  block: null,        // cat deliberately sitting on a difference (L2/L3)
  blockCount: 0,      // blocks used this game (max 2)
  blockCooldownUntil: 0,
  blockNextCheckAt: Infinity,
  missCooldownUntil: 0, // rapid random tapping cannot stack misses
  hintCooldownUntil: 0, // hint button cannot be spammed
};

// Records (best time + stars per level AND difficulty, total play
// time) in localStorage with a version field; any storage failure
// degrades to in-memory only and never breaks play. No personal
// data. Version 1 stored one record per level; those migrate into
// the Normal tier, which is the game they were earned in.
const records = { version: 2, levels: {}, totalMs: 0 };
function emptyRecord() { return { bestMs: null, stars: 0 }; }
function recordFor(levelId, difficulty = state.difficulty) {
  if (!records.levels[levelId]) records.levels[levelId] = {};
  if (!records.levels[levelId][difficulty]) {
    records.levels[levelId][difficulty] = emptyRecord();
  }
  return records.levels[levelId][difficulty];
}
function loadRecords() {
  try {
    const raw = JSON.parse(localStorage.getItem('cat-cafe-records') || 'null');
    if (raw && raw.version === 2 && raw.levels) {
      records.levels = raw.levels;
      records.totalMs = raw.totalMs || 0;
    } else if (raw && raw.version === 1 && raw.levels) {
      for (const [id, r] of Object.entries(raw.levels)) {
        records.levels[id] = { normal: { bestMs: r.bestMs || null, stars: r.stars || 0 } };
      }
      records.totalMs = raw.totalMs || 0;
    } else {
      // Migrate the older stars-only key.
      const old = JSON.parse(localStorage.getItem('cat-cafe-stars') || '{}');
      for (const [id, stars] of Object.entries(old)) {
        records.levels[id] = { normal: { bestMs: null, stars } };
      }
    }
  } catch (err) { if (DEBUG) console.warn('[cat-cafe] records unreadable', err); }
  for (const level of LEVELS) {
    state.stars[level.id] = recordFor(level.id).stars || 0;
  }
}
function saveRecords() {
  try { localStorage.setItem('cat-cafe-records', JSON.stringify(records)); }
  catch (err) { if (DEBUG) console.warn('[cat-cafe] records unwritable', err); }
}
loadRecords();

// ---------- session timers ----------
// Every delayed callback that can touch game state goes through
// later(): it is tagged with the current session and dropped if the
// player has restarted / changed level / left to the level list in
// the meantime, so an old game's Santa, fail screen, tutorial demo
// or popup-close can never mutate the new game. Cosmetic DOM
// cleanups use it too, which keeps one uniform rule.
const sessionTimers = new Set();
function later(ms, fn) {
  const sess = state.session;
  const id = setTimeout(() => {
    sessionTimers.delete(id);
    if (sess === state.session) fn();
  }, ms);
  sessionTimers.add(id);
  return id;
}
function clearSessionTimers() {
  for (const id of sessionTimers) clearTimeout(id);
  sessionTimers.clear();
}
function bumpSession() {
  clearSessionTimers();
  state.session += 1;
}
// Fisher-Yates: uniform shuffle (sort(() => Math.random() - 0.5) is
// biased and must not be used for draws).
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- sound: tiny Web Audio synth, created on first interaction ----------
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (err) { if (DEBUG) console.warn('[cat-cafe] no audio', err); audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  startBgm();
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
// Synthesized cat voices, no audio files, volume capped at 0.25:
//   love — two rising sine notes with a gentle vibrato
//   meow — triangle wave sliding 600Hz -> 900Hz and settling back
//   hiss — band-passed white noise with a fast decay (cute, not scary)
function meow(pitch, kind) {
  if (!audioCtx || state.muted) return;
  const now = audioCtx.currentTime;
  if (kind === 'hiss' || kind === 'puff') {
    const len = audioCtx.sampleRate * 0.3;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 4200; bp.Q.value = 0.9;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(kind === 'puff' ? 0.1 : 0.2, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    src.connect(bp).connect(g).connect(audioCtx.destination);
    src.start(now);
    return;
  }
  if (kind === 'love') {
    const base = 520 + pitch * 0.25;
    [base, base * 1.335].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'sine';
      const t0 = now + i * 0.16;
      osc.frequency.setValueAtTime(freq, t0);
      const vib = audioCtx.createOscillator();
      vib.frequency.value = 9;
      const vibGain = audioCtx.createGain();
      vibGain.gain.value = freq * 0.012;
      vib.connect(vibGain).connect(osc.frequency);
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(t0); osc.stop(t0 + 0.4);
      vib.start(t0); vib.stop(t0 + 0.4);
    });
    return;
  }
  // meow (and black's restrained glance, quieter and shorter)
  const osc = audioCtx.createOscillator();
  osc.type = 'triangle';
  const g = audioCtx.createGain();
  const quiet = kind === 'glance';
  const dur = quiet ? 0.26 : 0.44;
  osc.frequency.setValueAtTime(600, now);
  osc.frequency.exponentialRampToValueAtTime(900, now + dur * 0.42);
  osc.frequency.exponentialRampToValueAtTime(640, now + dur);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(quiet ? 0.09 : 0.2, now + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.04);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.08);
}
const sfx = {
  found() { tone(660, 0, 0.16); tone(990, 0.09, 0.22); },
  miss() { tone(160, 0, 0.18, 'triangle', 0.14); },
  hint() { tone(880, 0, 0.14); tone(1174, 0.1, 0.18); },
  win() { tone(523, 0, 0.22); tone(659, 0.14, 0.22); tone(784, 0.28, 0.34); tone(1046, 0.44, 0.4); },
  click() { tone(440, 0, 0.07, 'triangle', 0.08); },
};

// ---------- BGM: three original synthesised tracks ----------
// Web Audio only (no files, no borrowed melodies), started after the
// first interaction, stopped on mute / leaving / win / fail, and
// never overlapping when switching levels. BGM gains stay well under
// the sound effects so taps and cat voices always cut through.
//
// Level 1: light, sweet C-major pop at 105 BPM, I-V-vi-IV
// (C-G-Am-F). Electric piano (sine + gentle vibrato), ukulele plucks
// (triangle, fast decay), soft bass, claps + brush noise, glockenspiel
// sparkle. 12 bars: intro piano+claps, A adds ukulele, B adds bass
// and drums, then a two-bar turnaround at full volume whose last
// bar (F) leads straight back into the opening C bar, so the loop
// joins seamlessly with no fade and no gap.
// Level 2: music-box Jingle Bells (public-domain tune, own synth).
// Level 3: dreamy ambient lo-fi, warm e-piano + music box +
// gentle plucks over Fmaj9-Em7-Dm9-Cmaj9 (see NY_MELODY below).
const BGM_NOTES = [659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659, 0, 0, 0,
  698, 698, 698, 698, 698, 659, 659, 659, 659, 587, 587, 659, 587, 0, 784, 0,
  659, 659, 659, 0, 659, 659, 659, 0, 659, 784, 523, 587, 659, 0, 0, 0,
  698, 698, 698, 698, 698, 659, 659, 659, 784, 784, 698, 587, 523, 0, 0, 0];
// Level 1: one chord per bar (C G Am F), melody in eighth notes.
const CAFE_CHORDS = [
  [48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48],
];
const CAFE_BASS = [36, 43, 33, 41];
const CAFE_MELODY = [
  // intro (bars 1-2): piano + claps only
  72, 0, 76, 0, 79, 76, 0, 74,
  71, 0, 74, 0, 79, 0, 74, 76,
  // A (bars 3-6): ukulele joins
  69, 0, 72, 76, 74, 72, 0, 69,
  65, 0, 69, 72, 74, 72, 69, 0,
  72, 0, 76, 79, 76, 74, 72, 74,
  71, 0, 74, 79, 74, 71, 0, 74,
  // B (bars 7-10): bass + brush drums, glockenspiel sparkle
  76, 0, 79, 81, 79, 76, 74, 76,
  74, 0, 71, 74, 79, 74, 71, 74,
  72, 0, 76, 81, 79, 76, 74, 72,
  69, 0, 72, 77, 76, 74, 72, 74,
  // turnaround (bars 11-12): back to the intro texture (piano +
  // claps) at full volume; the last notes step E -> C into bar 1
  72, 0, 76, 74, 72, 0, 74, 76,
  71, 0, 74, 76, 77, 76, 74, 76,
];
// Level 3 (redone 2026-12-16): "first night of the new year" —
// dreamy ambient lo-fi at 96 BPM, 32 bars (~80 s) seamless loop.
// Warm 7/9 chords Fmaj9 - Em7 - Dm9 - Cmaj9, original melody with
// a repeating motif that rises in the B section and settles back.
// Warm electric piano lead, music-box echo an octave up, gentle
// plucked arpeggios, detuned pad, soft sub bass, a whisper of
// vinyl noise and a soft half-time pulse in the B section only.
// No carol bells, no festival drums; a few bright high notes in
// the B section hint at distant fireworks without any sound effect.
const NY_CHORDS = [
  [41, 45, 48, 52], [40, 43, 47, 50], [38, 41, 45, 48], [36, 40, 43, 47],
];
const NY_BASS = [29, 28, 26, 24];
const NY_MELODY = [
  0, 0, 69, 0, 72, 0, 0, 0, 71, 0, 0, 0, 67, 0, 0, 0, 69, 0, 0, 72, 0, 0, 74, 0, 72, 0, 0, 0, 0, 0, 67, 0,
  69, 0, 72, 0, 76, 0, 74, 72, 71, 0, 67, 0, 71, 0, 74, 0, 74, 0, 72, 69, 72, 0, 69, 0, 67, 0, 64, 0, 67, 0, 72, 0,
  69, 0, 72, 0, 76, 0, 79, 76, 74, 0, 71, 0, 74, 0, 76, 0, 77, 0, 76, 74, 72, 0, 74, 0, 76, 0, 72, 0, 67, 0, 64, 0,
  81, 0, 79, 76, 77, 0, 76, 74, 76, 0, 74, 71, 74, 0, 71, 0, 74, 0, 77, 0, 81, 0, 79, 77, 76, 0, 74, 72, 71, 0, 72, 0,
  79, 0, 76, 0, 74, 0, 72, 69, 71, 0, 74, 0, 79, 0, 76, 0, 77, 0, 74, 0, 72, 0, 69, 0, 72, 0, 76, 0, 79, 0, 0, 0,
  69, 0, 72, 0, 76, 0, 74, 72, 71, 0, 67, 0, 71, 0, 74, 0, 74, 0, 72, 69, 72, 0, 69, 0, 67, 0, 64, 0, 67, 0, 72, 0,
  69, 0, 72, 0, 76, 0, 79, 76, 74, 0, 71, 0, 74, 0, 76, 0, 77, 0, 76, 74, 72, 0, 74, 0, 67, 0, 64, 0, 69, 0, 72, 0,
  69, 0, 0, 0, 72, 0, 0, 0, 71, 0, 0, 0, 0, 0, 67, 0, 69, 0, 0, 0, 65, 0, 0, 0, 64, 0, 0, 0, 67, 0, 69, 0,
];
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const bgm = { timer: null, idx: 0, track: null };
function bgmTone(freq, dur, type, gain, delay = 0, vibrato = 0) {
  if (!audioCtx || !freq) return;
  const t0 = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  if (vibrato) {
    const vib = audioCtx.createOscillator();
    vib.frequency.value = vibrato;
    const vg = audioCtx.createGain();
    vg.gain.setValueAtTime(0, t0);
    vg.gain.linearRampToValueAtTime(freq * 0.006, t0 + Math.min(0.4, dur));
    vib.connect(vg).connect(osc.frequency);
    vib.start(t0); vib.stop(t0 + dur + 0.05);
  }
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.025);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}
function bgmNoise(dur, gain, filterType, freq, delay = 0) {
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime + delay;
  const len = Math.max(1, Math.floor(audioCtx.sampleRate * dur));
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const f = audioCtx.createBiquadFilter();
  f.type = filterType; f.frequency.value = freq;
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(audioCtx.destination);
  src.start(t0);
}
function bgmKick(gain) {
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(120, t0);
  osc.frequency.exponentialRampToValueAtTime(48, t0 + 0.16);
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(t0); osc.stop(t0 + 0.26);
}
function bgmNote(freq, gain) {
  if (!freq) return;
  tone(freq, 0, 0.5, 'sine', gain);
  tone(freq * 2, 0, 0.28, 'sine', gain * 0.35);
}
function desiredBgmTrack() {
  if (!state.playing || state.finished) return null;
  if (LEVELS[state.levelIndex].theme === 'xmas') return 'xmas';
  if (LEVELS[state.levelIndex].theme === 'ny') return 'ny';
  if (state.levelIndex === 0) return 'cafe';
  return null;
}
function cafeStep(i) {
  const bar = Math.floor(i / 8) % 12;
  const beat = i % 8;
  const chord = CAFE_CHORDS[bar % 4];
  // No outro fade: every bar plays at the same level so the loop
  // point (bar 12 -> bar 1) has no volume drop.
  // electric-piano melody
  const mel = CAFE_MELODY[i % CAFE_MELODY.length];
  if (mel) bgmTone(midiHz(mel), 0.55, 'sine', 0.045, 0, 5);
  // electric-piano chord pad on beats 1 and 3
  if (beat === 0 || beat === 4) {
    for (const m of chord) bgmTone(midiHz(m + 12), 1.1, 'sine', 0.016, 0, 4);
  }
  // claps on beats 2 and 4, from the intro on
  if (beat === 2 || beat === 6) {
    bgmNoise(0.09, 0.028, 'bandpass', 1800);
    bgmNoise(0.07, 0.018, 'bandpass', 2400, 0.03);
  }
  // ukulele strums from the A section
  if (bar >= 2 && bar < 10 && beat % 2 === 0) {
    chord.forEach((m, k) => bgmTone(midiHz(m + 24), 0.22, 'triangle', 0.014, k * 0.018));
  }
  // B section: soft bass, brush drums, glockenspiel sparkle
  if (bar >= 6 && bar < 10) {
    if (beat === 0) bgmTone(midiHz(CAFE_BASS[bar % 4] + 12), 0.5, 'sine', 0.04);
    if (beat === 4) bgmTone(midiHz(CAFE_BASS[bar % 4] + 19), 0.45, 'sine', 0.03);
    if (beat === 6) bgmTone(midiHz(CAFE_BASS[bar % 4] + 24), 0.3, 'sine', 0.022);
    bgmNoise(0.05, beat % 2 ? 0.006 : 0.01, 'highpass', 6000); // brush
    if (mel && beat % 4 === 0) bgmTone(midiHz(mel + 12), 0.4, 'sine', 0.014);
  }
}
function nyStep(i) {
  const bar = Math.floor(i / 8) % 32;
  const beat = i % 8;
  const chord = NY_CHORDS[bar % 4];
  const section = bar < 4 ? 'intro' : bar < 12 ? 'a' : bar < 20 ? 'b' : bar < 28 ? 'a2' : 'outro';
  // detuned warm pad at the top of every bar (7/9 colour tones)
  if (beat === 0) {
    for (const m of chord) {
      bgmTone(midiHz(m + 12), 2.8, 'sine', 0.009);
      bgmTone(midiHz(m + 12) * 1.0025, 2.8, 'sine', 0.006);
    }
    // soft sub bass root, breathing with the pad
    bgmTone(midiHz(NY_BASS[bar % 4] + 12), 2.4, 'sine', 0.034);
  }
  if (beat === 4 && section !== 'intro' && section !== 'outro') {
    bgmTone(midiHz(NY_BASS[bar % 4] + 19), 1.2, 'sine', 0.018);
  }
  // gentle plucked arpeggio on chord tones
  const pluckBeats = section === 'intro' || section === 'outro' ? [0, 4]
    : section === 'b' ? [0, 2, 3, 4, 6, 7] : [0, 2, 4, 6];
  if (pluckBeats.includes(beat)) {
    const toneIdx = [0, 2, 1, 3, 2, 1, 3, 2][beat];
    const m = chord[toneIdx] + 24;
    bgmTone(midiHz(m), 0.42, 'triangle', 0.016);
    bgmTone(midiHz(m) * 2, 0.14, 'sine', 0.004);
  }
  // warm electric-piano melody + music-box echo an octave up,
  // one eighth-note later and much quieter (intro/outro: box only)
  const mel = NY_MELODY[i % NY_MELODY.length];
  if (mel) {
    if (section === 'intro' || section === 'outro') {
      bgmTone(midiHz(mel + 12), 0.9, 'sine', 0.02);
      bgmTone(midiHz(mel + 12) * 2, 0.35, 'sine', 0.006);
    } else {
      bgmTone(midiHz(mel), 0.95, 'sine', 0.042, 0, 4.5);
      bgmTone(midiHz(mel) * 2, 0.4, 'sine', 0.01);
      bgmTone(midiHz(mel + 12), 0.7, 'sine', 0.011, 60000 / 96 / 2 / 1000);
    }
  }
  // distant-firework sparkle: three bright notes, twice per loop
  if ((bar === 12 || bar === 18) && beat === 0) {
    [88, 91, 93].forEach((m, k) => bgmTone(midiHz(m), 0.8, 'sine', 0.008, k * 0.14));
  }
  // lo-fi bed: barely-there vinyl hiss + soft half-time pulse in B
  if (beat === 0) bgmNoise(2.4, 0.0016, 'lowpass', 3200);
  if (section === 'b') {
    if (beat === 0) bgmKick(0.03);
    if (beat === 4) bgmNoise(0.14, 0.011, 'bandpass', 1500);
    if (beat === 6) bgmKick(0.018);
  }
}
function startBgm() {
  if (state.muted || !audioCtx) return;
  const track = desiredBgmTrack();
  if (!track) { stopBgm(); return; }
  if (bgm.timer && bgm.track === track) return; // already playing it
  stopBgm(); // switching levels: never overlap two tracks
  bgm.track = track;
  bgm.idx = 0;
  // eighth-note steps: cafe 105 BPM, ny 96 BPM, xmas as before
  const stepMs = track === 'cafe' ? 60000 / 105 / 2 : track === 'ny' ? 60000 / 96 / 2 : 400;
  const step = () => {
    if (state.muted || desiredBgmTrack() !== track) {
      stopBgm();
      return;
    }
    if (track === 'cafe') cafeStep(bgm.idx % CAFE_MELODY.length);
    else if (track === 'ny') nyStep(bgm.idx % NY_MELODY.length);
    else {
      bgmNote(BGM_NOTES[bgm.idx % BGM_NOTES.length], 0.055);
      if (bgm.idx % 4 === 0) tone(262, 0, 0.7, 'triangle', 0.03);
    }
    bgm.idx += 1;
  };
  step();
  bgm.timer = setInterval(step, stepMs);
}
function stopBgm() {
  if (bgm.timer) clearInterval(bgm.timer);
  bgm.timer = null;
  bgm.track = null;
}

// ---------- rendering ----------
function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function elapsedMs() {
  if (!state.startedAt) return 0;
  const now = state.finishedAt || state.pauseStart || performance.now();
  return Math.max(0, now - state.startedAt - state.pausedMs) + state.penaltyMs;
}

function markerEl(diff, cls) {
  const el = document.createElement('div');
  el.className = cls;
  el.style.left = `${(diff.x / W) * 100}%`;
  el.style.top = `${(diff.y / H) * 100}%`;
  el.style.width = `${((diff.radius * 2) / W) * 100}%`;
  el.style.aspectRatio = '1';
  if (cls === 'marker') {
    // Big numbered badge so found spots read at a glance (and in
    // screenshots): bright ring + red number disc, same in A and B.
    const num = document.createElement('span');
    num.className = 'marker-num';
    const idx = state.foundOrder.indexOf(diff.id);
    num.textContent = String(idx >= 0 ? idx + 1 : state.found.size);
    el.appendChild(num);
  }
  return el;
}

const context = () => state.popup || state.view;
const diffHere = (diff, ctx) => (diff.where || 'main') === ctx;

// Tappable-item hint: a soft warm-gold halo hugging the item plus
// one tiny four-point sparkle at its top-right corner. No hard
// rectangle (that read as a debug box and overlapped neighbours).
// The halo is a radial gradient, strongest at the rim and nearly
// transparent in the middle, so it glows around the item without
// covering it or any difference on it. Identical in A and B,
// never a difference. Characters (cats, Santa, kids) get none.
function goldEdgeEl(box) {
  const [cx, cy, w, h] = box;
  const el = document.createElement('div');
  el.className = 'tap-hint';
  el.style.left = `${(cx / W) * 100}%`;
  el.style.top = `${(cy / H) * 100}%`;
  el.style.width = `${((w * 1.1 + 10) / W) * 100}%`;
  el.style.height = `${((h * 1.16 + 10) / H) * 100}%`;
  el.innerHTML = '<span class="tap-sparkle"></span>';
  return el;
}

// Fireworks (level 3 only): soft periodic bursts in the street /
// stage sky and inside the living-room and bedroom windows.
// Identical in A and B (same global-clock animation delay), pure
// decoration, low opacity, placed away from difference spots.
// Fuse spark: a tiny sizzling spark on the firecracker string end;
// tapping the crackers sends it racing up the fuse before the burst.
const FIREWORKS = {
  yard: [[110, 60, '#ff9db0', 1], [280, 44, '#ffd166', 1.15], [400, 66, '#7ae0c3', 0.9]],
  square: [[110, 54, '#ffd166', 0.95], [490, 54, '#ff9db0', 0.95]],
};
function fireworkEl(x, y, color, scale, delay) {
  const el = document.createElement('div');
  el.className = 'firework';
  el.style.left = `${(x / W) * 100}%`;
  el.style.top = `${(y / H) * 100}%`;
  el.style.setProperty('--fw-color', color);
  el.style.setProperty('--fw-scale', scale);
  el.style.animationDelay = `${delay}s`;
  let html = '<span class="fw-rocket"></span>';
  for (let i = 0; i < 12; i++) {
    html += `<span class="fw-particle" style="--a:${i * 30}deg"></span>`;
  }
  el.innerHTML = html;
  return el;
}
function fuseSparkEl(x, y) {
  const el = document.createElement('div');
  el.className = 'fuse-spark';
  el.style.left = `${(x / W) * 100}%`;
  el.style.top = `${(y / H) * 100}%`;
  el.innerHTML = '<span class="fuse-core"></span>' +
    Array.from({ length: 6 }, (_, i) => `<span class="fuse-bit" style="--a:${i * 60 + 20}deg;animation-delay:${(i * 0.13).toFixed(2)}s"></span>`).join('');
  return el;
}

function fillPic(pic, level, variant, ctx) {
  pic.innerHTML = renderScene(level, variant, ctx, { lights: state.lights, diffs: new Set(levelDiffs().map((d) => d.id)), gifts: state.gifts, weather: state.weather, santa: state.santa, hatCat: state.hatCat, kids: state.kids });
  for (const zone of zonesForLevel(level)[ctx] || []) {
    if (zone.box) pic.appendChild(goldEdgeEl(zone.box));
    if (level.theme === 'ny' && zone.id === 'cracker') {
      pic.appendChild(fuseSparkEl(zone.x, zone.y - 16));
    }
  }
  if (level.theme === 'ny' && FIREWORKS[ctx] && (ctx === 'square' || state.fwLit)) {
    const offset = (performance.now() / 1000) % 9;
    FIREWORKS[ctx].forEach(([x, y, color, scale], i) => {
      pic.appendChild(fireworkEl(x, y, color, scale, i * 3 - offset));
    });
  }
  if (level.theme === 'ny' && ctx === 'yard') {
    // Normal street sky: only quiet shooting stars. The firework
    // tube fuse sparkles while a kid is lighting it / once lit.
    const offset = (performance.now() / 1000) % 11;
    [[150, 52], [380, 38]].forEach(([x, y], i) => {
      const m = document.createElement('div');
      m.className = 'shooting-star';
      m.style.left = `${(x / W) * 100}%`;
      m.style.top = `${(y / H) * 100}%`;
      m.style.animationDelay = `${i * 5.5 - offset}s`;
      pic.appendChild(m);
    });
    if (state.fwPhase === 'fuse' || state.fwLit) {
      pic.appendChild(fuseSparkEl(360, 402));
    }
  }
  for (const gift of state.gifts || []) {
    if (gift.opened || gift.where !== ctx) continue;
    const ny = level.theme === 'ny';
    pic.appendChild(goldEdgeEl(ny
      ? [gift.x, gift.y - 16, 50, 68, 10]
      : [gift.x, gift.y - 18, 68, 62, 12]));
  }
  for (const diff of levelDiffs()) {
    if (!diffHere(diff, ctx)) continue;
    if (state.found.has(diff.id)) pic.appendChild(markerEl(diff, 'marker'));
    if (DEBUG) {
      const d = markerEl(diff, 'debug-dot');
      d.textContent = diff.id;
      pic.appendChild(d);
    }
  }
  for (const el of pic.querySelectorAll('.hero-cat')) {
    el.dataset.ctx = ctx;
    el.dataset.variant = variant;
  }
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.id = `cursor-${pic.id}`;
  pic.appendChild(ring);
}

let heroEls = [];
let kidsEls = [];
let picEls = [];
// Per-frame DOM writes are the hot path (cat loop): cache each cat's
// sub-nodes once per scene build and only write an attribute when its
// value actually changed, instead of querySelector + setAttribute on
// every frame for every cat copy.
const perfAttrCache = new WeakMap();
function perfSetAttr(el, name, val) {
  let m = perfAttrCache.get(el);
  if (!m) { m = {}; perfAttrCache.set(el, m); }
  if (m[name] !== val) { m[name] = val; el.setAttribute(name, val); }
}
function collectHeroEls() {
  heroEls = [...document.querySelectorAll('#pictures .hero-cat, #popup-pics .hero-cat')];
  for (const el of heroEls) {
    el._flipEl = el.querySelector('.cat-flip');
    el._snowLayers = [...el.querySelectorAll('.snow-cap')].map((layer) => ({
      layer,
      stages: [...layer.querySelectorAll('[data-snow-stage]')],
    }));
    el._snowAmt = null;
  }
  kidsEls = [...document.querySelectorAll('#pictures .ny-kids')];
  picEls = [...document.querySelectorAll('#pictures .pic, #popup-pics .pic')];
}
function drawPictures() {
  const level = LEVELS[state.levelIndex];
  // The two pictures go in first and unconditionally; everything after
  // is decoration that must never blank the scene if it throws.
  fillPic($('pic-a'), level, 'A', state.view);
  fillPic($('pic-b'), level, 'B', state.view);
  try {
    collectHeroEls();
    applyCatPositions();
    updateBackBtn();
    drawPopup();
    positionCursor();
  } catch (err) { if (DEBUG) console.error('[cat-cafe] picture decoration failed', err); }
}

function drawPopup() {
  const level = LEVELS[state.levelIndex];
  const open = Boolean(state.popup && level.explorable);
  $('popup').hidden = !open;
  if (!open) return;
  $('popup-title').textContent = placeName(state.popup);
  $('popup-hint').textContent = t().popupHint;
  fillPic($('pop-a'), level, 'A', state.popup);
  fillPic($('pop-b'), level, 'B', state.popup);
  collectHeroEls();
  applyCatPositions();
  positionCursor();
}

function openPopup(kind) {
  for (const cls of ['wardrobe-open', 'drawer-open', 'bed-open']) setFurnitureOpen(cls, false);
  state.popup = kind;
  state.popupClosing = false;
  tutorialEvent('popup');
  sfx.click();
  say(openMsg(kind));
  drawPopup();
  // Opening animation: wardrobe doors swing, drawer slides out, the
  // blanket lifts — panels over the close-up reveal it (style.css).
  const card = $('popup-card');
  card.className = '';
  void card.offsetWidth;
  card.className = `opening opening-${kind}`;
  $('btn-back').hidden = true;
}
function closePopup() {
  if (!state.popup || state.popupClosing) return;
  sfx.click();
  const finish = () => {
    const closed = state.popup;
    if (performance.now() - state.greyWokenAt < 45000) {
      const g = state.catPos.find((c) => c.id === 'grey');
      if (g && g.where === closed) {
        state.catTime.grey = catSeekToMain('grey', closed, LEVELS[state.levelIndex].theme);
      }
    }
    state.popup = null;
    state.popupClosing = false;
    $('popup-card').className = '';
    drawPopup();
    updateBackBtn();
  };
  if (reducedMotion.matches) { finish(); return; }
  state.popupClosing = true;
  $('popup-card').className = `closing closing-${state.popup}`;
  later(320, finish);
}
function updateBackBtn() {
  const level = LEVELS[state.levelIndex];
  const show = Boolean(level.explorable && state.view !== 'main' && !state.popup);
  $('btn-back').hidden = !show;
  if (show) {
    const label = $('btn-back').querySelector('span');
    if (label) label.textContent = level.theme ? t().back : t().backInside;
  }
}
function setView(view) {
  state.view = view;
  if (view === 'yard') tutorialEvent('yard');
  sfx.click();
  say(openMsg(view) || '');
  drawPictures();
}
// Walk to another place: the door leaf swings first (or a soft fade
// for gates/arches), then we step through. A back-stack remembers
// where we came from so the back button always retraces our steps.
function goToView(target) {
  if (state.viewTransition || target === state.view) return;
  state.viewStack.push(state.view);
  transitionTo(target);
}
function goBack() {
  if (state.viewTransition) return;
  const fallback = { yard: 'main', square: 'yard', shop: 'yard', sky: 'square' };
  const target = state.viewStack.pop() || fallback[state.view] || 'main';
  transitionTo(target);
}
function transitionTo(target) {
  if (reducedMotion.matches) { setView(target); return; }
  state.viewTransition = true;
  ensureAudio(); sfx.click();
  for (const id of ['pic-a', 'pic-b']) $(id).classList.add('door-open', 'door-entering');
  later(420, () => {
    state.viewTransition = false;
    setView(target);
  });
}
function goThroughDoor() {
  if (state.view === 'main') goToView('yard');
  else if (state.view === 'yard') goBack();
}

// ---------- hero cats: one clock drives both pictures ----------
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Scripted detours: while an override runs, that cat's AI clock is frozen
// and its position follows phases [{dur, where, x1,y1,x2,y2, pose, bubble,
// state, fade, onStart}] — a pure function of elapsed time, so A and B
// stay in sync. Used for ginger investigating a miss, grey's wake-up
// theatre, and ginger's lights-off hint after the 2nd find.
function startOverride(id, kind, phases) {
  state.catOverride[id] = {
    kind, phases, start: performance.now(), fired: new Set(),
    total: phases.reduce((a, ph) => a + ph.dur, 0) * 1000,
  };
}
function overrideState(id, base, now) {
  const ov = state.catOverride[id];
  if (!ov) return null;
  let elapsed = (now - ov.start) / 1000;
  if (elapsed * 1000 >= ov.total) {
    delete state.catOverride[id];
    state.catFadeInUntil[id] = now + 550;
    return null;
  }
  for (let i = 0; i < ov.phases.length; i++) {
    const ph = ov.phases[i];
    if (elapsed < ph.dur) {
      if (ph.onStart && !ov.fired.has(i)) { ov.fired.add(i); if (state.playing && !state.finished) ph.onStart(); }
      const k = ph.dur === 0 ? 1 : elapsed / ph.dur;
      const e = k * k * (3 - 2 * k);
      let x = ph.x1 + (ph.x2 - ph.x1) * (ph.pose === 'walk' ? k : e);
      let y = ph.y1 + (ph.y2 - ph.y1) * (ph.pose === 'walk' ? k : e);
      if (ph.arc) y -= Math.sin(k * Math.PI) * ph.arc;
      if (ph.pose === 'walk' && !ph.arc) y -= Math.abs(Math.sin(elapsed * 10)) * 3;
      let opacity = 1;
      if (ph.fade === 'out') opacity = Math.max(0, 1 - k);
      if (ph.fade === 'in') opacity = Math.min(1, k * 1.6);
      return {
        ...base, where: ph.where, x, y, opacity,
        scale: base.scale * (ph.scaleMul ? 1 + (ph.scaleMul - 1) * e : 1),
        pose: ph.pose || 'sit', state: ph.state || ov.kind,
        moving: Math.hypot(ph.x2 - ph.x1, ph.y2 - ph.y1) > 1,
        bubble: ph.bubble || null,
        flip: ph.x2 < ph.x1 - 1 ? -1 : 1,
        override: ov.kind,
      };
    }
    elapsed -= ph.dur;
  }
  return null;
}
const runPhase = (where, x1, y1, x2, y2, speed = 300) => ({
  dur: Math.max(0.35, Math.hypot(x2 - x1, y2 - y1) / speed),
  where, x1, y1, x2, y2, pose: 'walk', state: 'walk',
  arc: Math.abs(y2 - y1) > 70 ? 56 : 0,
});

// A wrong tap never moves any cat (owner's rule, both levels), and
// no question mark appears at the tap point: the bubble shows only
// over ginger's head, and only while ginger is in the current view.
function showMissQuestion(ctx) {
  const g = state.catPos.find((c) => c.id === 'ginger');
  if (g && g.where === ctx && g.opacity > 0.4) {
    for (const el of document.querySelectorAll('#pictures [data-cat="ginger"], #popup-pics [data-cat="ginger"]')) {
      el.classList.add('show-question', 'miss-q-hold');
      later(1500, () => el.classList.remove('show-question', 'miss-q-hold'));
    }
  }
}

// After the 2nd find, ginger helpfully turns the lights off so the
// player discovers the night-lamp difference. Once per game, only
// while the lamp is unfound and the lights are still on.
function gingerLampHint() {
  if (state.lampHintDone || !state.lights || state.found.has(LEVELS[state.levelIndex].fixedDiff)
      || !LEVELS[state.levelIndex].explorable || state.catOverride.ginger) return;
  const g = state.catPos.find((c) => c.id === 'ginger');
  if (!g) return;
  state.lampHintDone = true;
  const xmas = LEVELS[state.levelIndex].theme === 'xmas';
  const ny = LEVELS[state.levelIndex].theme === 'ny';
  const doorIn = ny ? { x: 120, y: 436 } : xmas ? { x: 110, y: 434 } : { x: 354, y: 424 };
  const spot = ny ? { x: 468, y: 436 } : xmas ? { x: 152, y: 352 } : { x: 428, y: 308 };
  const phases = [];
  if (g.where === 'yard') {
    const exit = ny ? { x: 150, y: 436 } : xmas ? { x: 140, y: 434 } : { x: 112, y: 432 };
    const doorY = ny ? { x: 70, y: 406 } : xmas ? { x: 75, y: 404 } : { x: 76, y: 404 };
    phases.push(runPhase('yard', g.x, g.y, exit.x, exit.y));
    phases.push({ dur: 1.1, where: 'yard', x1: exit.x, y1: exit.y, x2: doorY.x, y2: doorY.y, pose: 'walk', state: 'door', fade: 'out' });
    phases.push({ dur: 1.1, where: 'main', x1: doorIn.x, y1: doorIn.y - 30, x2: doorIn.x, y2: doorIn.y, pose: 'walk', state: 'door', fade: 'in' });
  } else if (g.where !== 'main') {
    phases.push({ dur: 0.8, where: g.where, x1: g.x, y1: g.y, x2: g.x, y2: g.y, pose: 'walk', state: 'fadeout', fade: 'out' });
    phases.push({ dur: 0.8, where: 'main', x1: doorIn.x, y1: doorIn.y, x2: doorIn.x, y2: doorIn.y, pose: 'walk', state: 'fadein', fade: 'in' });
  }
  const from = phases.length ? doorIn : { x: g.x, y: g.y };
  phases.push(runPhase('main', from.x, from.y, spot.x, spot.y, 320));
  phases.push({ dur: 1.0, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y, pose: 'sit', state: 'curious', bubble: 'question' });
  phases.push({
    dur: 0.8, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y, pose: 'sit', state: 'switchpaw',
    onStart: () => {
      if (!state.lights) return;
      state.lights = false;
      state.lastGingerLightsAt = performance.now();
      tutorialEvent('dark');
      ensureAudio(); sfx.click();
      say(themeStr()?.gingerLampHint || t().gingerLampHint);
      drawPictures();
    },
  });
  phases.push({ dur: 1.3, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y, pose: 'sit', state: 'sit' });
  phases.push({ dur: 0.7, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y, pose: 'walk', state: 'fadeout', fade: 'out' });
  startOverride('ginger', 'lamphint', phases);
}

// Ginger occasionally demonstrates opening the furniture — pawing the
// wardrobe doors open, pulling the drawer, diving under the bed — as a
// gentle hint to explore. Never while a popup is open or he is busy.
const DEMO_SPOTS = {
  wardrobe: { x: 118, y: 434, cls: 'wardrobe-open' },
  drawer: { x: 445, y: 434, cls: 'drawer-open' },
  bed: { x: 196, y: 438, cls: 'bed-open' },
};
const DEMO_SPOTS_XMAS = {
  wardrobe: { x: 468, y: 434, cls: 'wardrobe-open' },
  drawer: { x: 420, y: 434, cls: 'drawer-open' },
  bed: { x: 268, y: 438, cls: 'bed-open' },
};
const DEMO_SPOTS_NY = {
  wardrobe: { x: 500, y: 436, cls: 'wardrobe-open' },
  drawer: { x: 430, y: 436, cls: 'drawer-open' },
  bed: { x: 250, y: 438, cls: 'bed-open' },
};
function setFurnitureOpen(cls, open) {
  for (const id of ['pic-a', 'pic-b']) $(id).classList.toggle(cls, open);
}
function catFurnitureDemo(kind) {
  const g = state.catPos.find((c) => c.id === 'ginger');
  if (!g || g.where !== 'main' || state.popup || state.view !== 'main'
      || state.catOverride.ginger || !state.playing || state.finished
      || !LEVELS[state.levelIndex].explorable) return false;
  const spot = (LEVELS[state.levelIndex].theme === 'xmas' ? DEMO_SPOTS_XMAS : LEVELS[state.levelIndex].theme === 'ny' ? DEMO_SPOTS_NY : DEMO_SPOTS)[kind];
  state.lastManualLightsAt = -1e9;
  state.lastGingerLightsAt = -1e9;
  state.greyWokenAt = -1e9;
  state.lastCatDemoAt = performance.now();
  const phases = [runPhase('main', g.x, g.y, spot.x, spot.y, 320)];
  if (kind === 'bed') {
    const diveX = LEVELS[state.levelIndex].theme === 'xmas' ? 200 : LEVELS[state.levelIndex].theme === 'ny' ? 205 : 118;
    phases.push({
      dur: 0.9, where: 'main', x1: spot.x, y1: spot.y, x2: diveX, y2: 434,
      pose: 'walk', state: 'dive', scaleMul: 0.52,
      onStart: () => { setFurnitureOpen(spot.cls, true); say((themeStr()?.catDemo || t().catDemo).bed); },
    });
    phases.push({ dur: 1.6, where: 'main', x1: diveX, y1: 434, x2: diveX, y2: 434, pose: 'sleep', state: 'dive', scaleMul: 0.52, bubble: 'question' });
    phases.push({
      dur: 0.9, where: 'main', x1: diveX, y1: 434, x2: spot.x, y2: spot.y,
      pose: 'walk', state: 'dive', scaleMul: 1,
      onStart: () => setFurnitureOpen(spot.cls, false),
    });
  } else {
    phases.push({
      dur: 1.1, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y,
      pose: 'sit', state: 'curious', bubble: 'question',
      onStart: () => { setFurnitureOpen(spot.cls, true); say((themeStr()?.catDemo || t().catDemo)[kind]); ensureAudio(); sfx.click(); },
    });
    phases.push({ dur: 1.5, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y, pose: 'sit', state: 'curious', bubble: 'question' });
    phases.push({
      dur: 0.7, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y,
      pose: 'sit', state: 'sit',
      onStart: () => setFurnitureOpen(spot.cls, false),
    });
  }
  phases.push({ dur: 0.6, where: 'main', x1: spot.x, y1: spot.y, x2: spot.x, y2: spot.y, pose: 'walk', state: 'fadeout', fade: 'out' });
  startOverride('ginger', `demo-${kind}`, phases);
  return true;
}

// Snow on a cat (level 2): the head cap fades in first, then ear-tip
// dabs, then shoulder patches — staged growth, capped thin. One layer
// lives inside each pose, so update them all.
function applySnow(el, id) {
  const amt = ['xmas', 'ny'].includes(LEVELS[state.levelIndex].theme) ? (state.snowAmt[id] || 0) : 0;
  const rounded = Math.round(amt * 200) / 200;
  if (el._snowAmt === rounded) return; // unchanged: no DOM writes
  el._snowAmt = rounded;
  for (const { layer, stages } of el._snowLayers || []) {
    perfSetAttr(layer, 'opacity', (Math.min(1, amt * 1.6) * 0.92).toFixed(2));
    for (const stage of stages) {
      const from = stage.dataset.snowStage === '2' ? 0.35 : 0.65;
      perfSetAttr(stage, 'opacity', Math.max(0, Math.min(1, (amt - from) / 0.3)).toFixed(2));
    }
  }
}
function applyCatPositions() {
  if (!LEVELS[state.levelIndex].explorable) { state.catPos = []; return; }
  const now0 = performance.now();
  state.catPos = heroCatStates(state.catTime, LEVELS[state.levelIndex].theme).map((c) => {
    const ov = overrideState(c.id, c, now0);
    if (ov) return ov;
    if (now0 < (state.catFadeInUntil[c.id] || 0)) {
      return { ...c, opacity: Math.min(c.opacity, 1 - (state.catFadeInUntil[c.id] - now0) / 550) };
    }
    return c;
  });
  // If a popup closes while a cat's scripted theatre is still running
  // inside it, show the cat in the main room instead of vanishing.
  for (const c of state.catPos) {
    if (c.override && ['wardrobe', 'drawer', 'bed'].includes(c.where)
        && state.popup !== c.where && state.view === 'main') {
      c.where = 'main';
      c.x = Math.min(540, Math.max(60, c.x));
      c.y = 434;
    }
  }
  // Cats may walk straight over a difference, but never REST on
  // one: a cat that stops (sit / groom / sleep / watch / a scripted
  // wait) on or near a difference glides to the nearest clear spot,
  // while a moving cat is left exactly on its route. Unfound
  // differences keep a cat-body-sized clear radius for resting;
  // found markers keep a smaller one. A petted cat holds still for
  // its reaction, then glides clear once the freeze ends (or simply
  // walks on if it was mid-route). The glide is smoothed through
  // state.catRender so stopping never pops; a big clock jump (level
  // start, debug seek) snaps instead.
  const nowMs = performance.now();
  for (const c of state.catPos) {
    const frozen = nowMs < (state.catFrozenUntil[c.id] || 0);
    let tx = c.x; let ty = c.y;
    if (!c.moving && !frozen && c.opacity >= 0.15 && c.override !== 'block') {
      const bodyY = () => ty - 70 * c.scale;
      for (let iter = 0; iter < 6; iter++) {
        let moved = false;
        for (const diff of levelDiffs()) {
          if ((diff.where || 'main') !== c.where) continue;
          const zone = state.found.has(diff.id)
            ? diff.radius * 0.6 + 40
            : diff.radius + 36;
          let dx = tx - diff.x;
          let dy = bodyY() - diff.y;
          let dist = Math.hypot(dx, dy);
          if (dist >= zone) continue;
          if (dist < 0.01) { dx = tx < W / 2 ? -1 : 1; dy = 0; dist = 1; }
          const push = zone - dist;
          tx += (dx / dist) * push * 1.5;
          ty += (dy / dist) * push * 0.45;
          moved = true;
        }
        tx = Math.min(558, Math.max(42, tx));
        ty = Math.min(446, Math.max(110, ty));
        if (!moved) break;
      }
      // Final guarantee: still inside a zone (e.g. clamped at a
      // wall), step sideways to the zone boundary, whichever fits.
      for (let pass = 0; pass < 3; pass++) {
        for (const diff of levelDiffs()) {
          if ((diff.where || 'main') !== c.where) continue;
          const zone = state.found.has(diff.id)
            ? diff.radius * 0.6 + 40
            : diff.radius + 36;
          const dy = bodyY() - diff.y;
          if (Math.hypot(tx - diff.x, dy) < zone) {
            const need = Math.sqrt(Math.max(zone * zone - dy * dy, 0));
            const options = [diff.x + need, diff.x - need]
              .filter((x) => x >= 42 && x <= 558)
              .sort((a, b) => Math.abs(a - tx) - Math.abs(b - tx));
            tx = options.length ? options[0]
              : Math.min(558, Math.max(42, diff.x + (diff.x < W / 2 ? need : -need)));
          }
        }
      }
    }
    // Smooth the OFFSET from the cat's own spot, not the spot
    // itself: a walking cat stays exactly on its route while any
    // resting offset decays, and a stopping cat glides sideways
    // out of the zone instead of popping there.
    const prev = state.catRender[c.id];
    let tox = tx - c.x; let toy = ty - c.y;
    if (frozen && prev && prev.where === c.where) { tox = prev.ox; toy = prev.oy; } // hold through the reaction
    const clockJump = !prev || Math.abs((state.catTime[c.id] || 0) - prev.clock) > 0.2;
    if (!prev || prev.where !== c.where || c.opacity < 0.15 || clockJump) {
      state.catRender[c.id] = { ox: tox, oy: toy, where: c.where, at: nowMs, clock: state.catTime[c.id] || 0 };
    } else {
      const dt = Math.min(0.05, Math.max(0, (nowMs - prev.at) / 1000));
      const step = 220 * dt; // glide speed, logical px/s
      const dx = tox - prev.ox; const dy = toy - prev.oy;
      const dist = Math.hypot(dx, dy);
      if (dist <= step || dist < 0.5) { prev.ox = tox; prev.oy = toy; }
      else { prev.ox += (dx / dist) * step; prev.oy += (dy / dist) * step; }
      prev.at = nowMs; prev.clock = state.catTime[c.id] || 0;
    }
    c.x += state.catRender[c.id].ox;
    c.y += state.catRender[c.id].oy;
  }
  const now = performance.now();
  for (const el of heroEls) {
    const c = state.catPos.find((k) => k.id === el.dataset.cat);
    if (!c) continue;
    // A blocking cat sits in picture A only, so the difference it
    // covers stays visible and tappable in picture B.
    const isBlocker = state.block && state.block.catId === c.id;
    const here = c.where === el.dataset.ctx && !(isBlocker && el.dataset.variant === 'B');
    const disp = here ? '' : 'none';
    if (el.style.display !== disp) el.style.display = disp;
    const smirk = Boolean(isBlocker && c.state === 'block');
    if (el.classList.contains('show-smirk') !== smirk) el.classList.toggle('show-smirk', smirk);
    applySnow(el, c.id);
    if (!here) continue;
    const frozen = now < (state.catFrozenUntil[c.id] || 0);
    perfSetAttr(el, 'transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) scale(${c.scale})`);
    perfSetAttr(el, 'opacity', c.opacity.toFixed(2));
    const pose = (frozen && !c.override) ? 'sit' : c.pose; // petted cats stop and face you
    if (el.dataset.pose !== pose) el.dataset.pose = pose;
    if (el.dataset.state !== c.state) el.dataset.state = c.state;
    // Subtle cat hint: passing near an unfound difference, a cat may
    // pop a ? bubble (small chance, 20s global cooldown, no hint
    // cost, identical in A and B, never circles the difference).
    if (c.moving && !frozen && state.playing && now - (state.catHintAt || 0) > 20000
        && Math.random() < 0.002
        && levelDiffs().some((d) => !state.found.has(d.id) && (d.where || 'main') === c.where
          && Math.hypot(d.x - c.x, d.y - c.y) < 95)) {
      state.catHintAt = now;
      (state.catHintUntil ||= {})[c.id] = now + 1800;
    }
    const catHint = now < ((state.catHintUntil || {})[c.id] || 0);
    if ((c.bubble || catHint) && !frozen) { if (!el.classList.contains('show-question')) el.classList.add('show-question'); }
    else if (!el.classList.contains('miss-q-hold') && el.classList.contains('show-question')) el.classList.remove('show-question');
    if (el._flipEl) perfSetAttr(el._flipEl, 'transform', `scale(${frozen ? 1 : c.flip} 1)`);
  }
  // The arched door swings open while a cat walks through it.
  for (const pic of picEls) {
    const ctx = pic.id.startsWith('pop') ? state.popup : state.view;
    const crossing = state.catPos.some((c) => c.state === 'door' && c.where === ctx);
    if (pic.classList.contains('door-open') !== crossing) pic.classList.toggle('door-open', crossing);
  }
}
let lastFrame = performance.now();
function catLoop(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.finished && !document.hidden
      && LEVELS[state.levelIndex].explorable && !reducedMotion.matches) {
    // Street rule (levels 2-3): at most one cat on the street at a
    // time (zero is fine too). A cat whose route would take it onto
    // the street while another cat is already there waits at the
    // entrance — its clock pauses — until the street is empty.
    // Override cats (e.g. walking to Santa) count as the occupant;
    // Santa's nearest-cat choice already prefers the street cat.
    const streetGate = ['xmas', 'ny'].includes(LEVELS[state.levelIndex].theme);
    let yardOccupant = null;
    if (streetGate) {
      const occ = (state.catPos || []).find((c) => c.where === 'yard' && c.opacity > 0.05);
      yardOccupant = occ ? occ.id : null;
    }
    for (const id of Object.keys(state.catTime)) {
      if (now < (state.catFrozenUntil[id] || 0) || state.catOverride[id]) continue;
      if (streetGate && yardOccupant !== id) {
        const next = heroCatStates({ ...state.catTime, [id]: state.catTime[id] + dt },
          LEVELS[state.levelIndex].theme).find((c) => c.id === id);
        if (next && next.where === 'yard' && next.opacity > 0.05) {
          if (yardOccupant) continue; // wait at the entrance
          yardOccupant = id; // first entrant this frame claims it
        }
      }
      state.catTime[id] += dt;
    }
    applyCatPositions();
    maybeEncounter(now);
    maybeBlock(now);
    if (LEVELS[state.levelIndex].theme === 'xmas') {
      // Snow settles on cats outdoors (capped, never too much) and
      // melts indoors; clear weather never accumulates.
      const outdoor = ['yard', 'square', 'sky'];
      for (const c of state.catPos) {
        if (state.weather !== 'clear' && outdoor.includes(c.where) && c.opacity > 0.4) {
          const rate = state.weather === 'heavy' ? 0.05 : 0.022;
          state.snowAmt[c.id] = Math.min(1, (state.snowAmt[c.id] || 0) + rate * dt);
        } else {
          state.snowAmt[c.id] = Math.max(0, (state.snowAmt[c.id] || 0) - 0.09 * dt);
        }
      }
      maybeSpawnSanta(now);
    }
    if (LEVELS[state.levelIndex].theme === 'ny') {
      maybeKids(now);
      // Snow settles on cats outdoors by weather (clear: none,
      // light: thin cap, heavy: a bit faster, always capped).
      for (const c of state.catPos) {
        if (state.weather !== 'clear' && ['yard', 'square'].includes(c.where) && c.opacity > 0.4) {
          const rate = state.weather === 'heavy' ? 0.04 : 0.02;
          const cap = state.weather === 'heavy' ? 1 : 0.8;
          state.snowAmt[c.id] = Math.min(cap, (state.snowAmt[c.id] || 0) + rate * dt);
        } else {
          state.snowAmt[c.id] = Math.max(0, (state.snowAmt[c.id] || 0) - 0.09 * dt);
        }
      }
    }
    // Ginger the explorer sometimes paws the light switch himself.
    for (const c of state.catPos) {
      if (c.state === 'switchpaw' && state.prevCatState[c.id] !== 'switchpaw') {
        const cooled = now - state.lastManualLightsAt > 45000
          && now - state.lastGingerLightsAt > 90000;
        if (state.lights && cooled && !state.popup && !state.catOverride.ginger) {
          state.lights = false;
          state.lastGingerLightsAt = now;
          tutorialEvent('dark');
          ensureAudio(); sfx.click();
          say(t().gingerSwitch);
          drawPictures();
        }
      }
      state.prevCatState[c.id] = c.state;
    }
    if (LEVELS[state.levelIndex].theme && !state.popup && state.view !== 'sky') {
      const g = state.catPos.find((c) => c.id === 'ginger');
      const near = g && state.gifts.find((gf) => !gf.opened && gf.where === g.where
        && Math.hypot(g.x - gf.x, g.y - gf.y) < 56);
      if (near && Math.random() < 0.02) openGift(near, true);
    }
    if (now - state.lastCatDemoAt > 60000 && !state.popup && state.view === 'main'
        && !state.catOverride.ginger && state.tutorialStep !== 0) {
      const kinds = ['wardrobe', 'drawer', 'bed'];
      if (!catFurnitureDemo(kinds[Math.floor(Math.random() * kinds.length)])) {
        state.lastCatDemoAt = now - 30000; // retry in ~30s
      }
    }
  }
  requestAnimationFrame(catLoop);
}
requestAnimationFrame(catLoop);

function positionCursor() {
  for (const id of ['cursor-pic-a', 'cursor-pic-b', 'cursor-pop-a', 'cursor-pop-b']) {
    const ring = $(id);
    if (!ring) continue;
    ring.style.display = state.cursor.visible && state.playing ? 'block' : 'none';
    ring.style.left = `${(state.cursor.x / W) * 100}%`;
    ring.style.top = `${(state.cursor.y / H) * 100}%`;
  }
}

function updateStatus() {
  const level = LEVELS[state.levelIndex];
  $('stat-remaining').textContent = t().remaining(levelDiffs().length - state.found.size);
  $('stat-time').textContent = t().time(fmtTime(elapsedMs()));
  const cdEl = $('stat-countdown');
  if (cdEl) {
    const rem = challengeRemainingMs();
    cdEl.hidden = rem == null;
    if (rem != null) {
      cdEl.textContent = `⏱ ${fmtTime(Math.max(0, rem))}`;
      cdEl.classList.toggle('urgent', rem <= 10000);
    }
  }
  const maxMiss = maxMistakesFor(level);
  if (maxMiss) {
    const left = Math.max(0, maxMiss - state.mistakes);
    $('stat-mistakes').textContent = `${'❤️'.repeat(left)}${'🖤'.repeat(maxMiss - left)}`;
    $('stat-mistakes').title = `${left}/${maxMiss}`;
  } else {
    $('stat-mistakes').textContent = t().mistakes(state.mistakes);
  }
  const wEl = $('stat-weather');
  if (wEl) {
    wEl.hidden = !['xmas', 'ny'].includes(level.theme);
    wEl.textContent = { clear: '☀️', light: '🌨️', heavy: '❄️' }[state.weather] || '';
  }
  $('stat-found').textContent = `✅ ${state.found.size}/${levelDiffs().length}`;
  $('stat-streak').textContent = `🔥×${state.streak}`;
  const rec = recordFor(level.id);
  $('stat-best').textContent = `${'⭐'.repeat(rec.stars || 0) || '☆'} ${rec.bestMs ? t().bestTime(fmtTime(rec.bestMs)) : t().bestTime('--:--')}`;
  $('hint-count').textContent = `(${state.hintsLeft})`;
  $('btn-hint').disabled = state.hintsLeft <= 0 || state.finished;
  $('level-name').textContent = t().levelOf(state.levelIndex, level.name[lang]);
  const diffEl = $('stat-difficulty');
  if (diffEl) diffEl.textContent = difficultyName();
}

function say(msg) { $('message').textContent = msg; }

// ---- home intro + Full Experience journey (independent progress) ----
const INTRO = {
  en: {
    title: '🐈 Midnight Cat Café',
    story: 'Explore different scenes within one picture; in the smallest details, discover hidden surprises.\n\nIt is late at night — welcome to this warm little cat café.\n\nUnder the lamplight, cats yawn lazily, an unfinished hot drink sits on the table, and the street outside is quiet. But do not leave just yet — this picture hides many corners worth exploring, and one gentle tap may bring an unexpected discovery.',
    pills: ['3 scenes','29 differences','161 random candidates','3 AI cats','3 difficulties','Weather & snow','Original BGM','Offline'],
    featH: '✨ Game features',
    feat: [
      '🖼️ Many scenes in one picture: explore different areas of the same map, from indoors to the street, from the café to festival scenes, and find the details and surprises hidden in every corner.',
      '🐾 Interactive map items: the map is not just a background. Tap items, decorations and cats in the scene to trigger fun interactions and see how this little world answers you.',
      '🔎 Classic spot-the-difference: study the two pictures carefully and find the hidden differences — a test of observation and patience.',
      '🐈 The cats\' daily life: the cats are not just decoration! They play, nap and cause mischief around the map. Sometimes they help you spot a difference with a thoughtful hint; sometimes they suddenly make trouble and leave you laughing. Whether they are here to help or to hinder… depends on their mood.',
      '💡 Hints and challenges: use a hint when you are stuck, or challenge yourself to finish faster.',
      '🎨 Many themes to explore: from the cosy café to a winter town to the joyful Spring Festival reunion night, every scene has its own atmosphere and details.',
      '🎲 Random differences: in levels that support random generation, every playthrough may bring a different challenge.',
      '🏆 Clear records: record your exploration results and keep beating your best.',
    ],
    howH: '🌙 How would you like to play tonight?',
    how: [
      'You can hunt for every difference in earnest, or set the challenge aside for a while, tap the items on the map and say hello to the cats.',
      'A cat might show you the way — or throw your rhythm off with one paw.',
      'There is no task you must rush to finish. Slow down and explore this café and the little world around it.',
      'Push open the door, switch on the light — tonight\'s story begins with you.',
    ],
    flow: '🌙 Full Experience: Café tutorial → Christmas challenge → Spring Festival reunion → free exploration',
    start: '▶ Start Game', full: '🌙 Full Experience', challenge: '⏱ Challenge', challengePick: '⏱ Timed 3-scene run — pick difficulty:', challengeGuide: (m) => `⏱ Challenge! Finish this scene within ${m}!`, challengeNext: 'Next challenge scene →', challengeDone: '🏆 Challenge complete!', challengeTotal: (t,b) => `Total time ${t} · Best ${b}`, challengeRetry: 'Retry scene', home: 'Home', timeUp: "⏰ Time's up!",
    guide: ['🌙 Journey 1/3: find differences, pet a cat, try a hint!','🎄 Journey 2/3: winter town — mind the timer and your hearts!','🧧 Journey 3/3: Spring Festival reunion night — random differences, festival fun!'],
    cont: 'Continue the journey →', free: 'Free exploration →',
    done: ' Journey complete — now explore freely, replay for stars!',
  },
  zh: {
    title: '🐈 深夜猫咪咖啡馆',
    story: '在一幅画里，探索不同场景；在细微之处，发现藏起来的惊喜。\n\n夜深了，欢迎来到这间温暖的猫咪咖啡馆。\n\n灯光下，猫咪慵懒地打着哈欠，桌上摆着没喝完的热饮，窗外是安静的街道。但别急着离开——这幅画里藏着许多值得探索的角落，也许轻轻一点，就会有意想不到的发现。',
    pills: ['3 个场景','29 处差异','161 个随机候选','3 只 AI 猫','3 档难度','天气与积雪','原创 BGM','离线可玩'],
    featH: '✨ 游戏特色',
    feat: [
      '🖼️ 一图多场景：在同一幅地图中探索不同区域，从室内到街道，从咖啡馆到节日场景，发现藏在各个角落的细节与惊喜。',
      '🐾 地图物品交互：地图不只是背景。点击场景中的物品、装饰和猫咪，触发有趣的互动，看看这个小小的世界会给你什么回应。',
      '🔎 经典找不同：仔细观察两幅画面，找出隐藏的差异，考验你的观察力与耐心。',
      '🐈 猫咪的日常：猫咪可不只是背景板！它们会在地图里悠闲地玩耍、打盹、捣蛋。有时会主动帮你发现不同，给你一点贴心提示；有时又会突然捣乱，让你哭笑不得。至于它们究竟是来帮忙的，还是来添乱的……就得看当时的心情了。',
      '💡 提示与挑战：遇到难题时使用提示，也可以挑战更快的通关时间。',
      '🎨 多主题探索：从温馨咖啡馆，到冬日小镇，再到热闹喜庆的春节团圆夜，每个场景都有独特的氛围与细节。',
      '🎲 随机差异：在支持随机生成的关卡中，每次游玩都可能遇到不同的挑战。',
      '🏆 通关记录：记录自己的探索成果，不断刷新成绩。',
    ],
    howH: '🌙 今晚，想怎么玩？',
    how: [
      '你可以认真寻找每一处不同，也可以暂时放下挑战，随手点一点地图上的物品，和猫咪打个招呼。',
      '说不定某只猫咪会给你指条明路，也可能一爪子打乱你的节奏。',
      '没有必须匆忙完成的任务。慢下来，探索这间咖啡馆，以及它周围藏着的小小世界。',
      '推开门，点亮灯，今晚的故事由你开始。',
    ],
    flow: '🌙 完整体验：咖啡馆熟悉玩法 → 圣诞挑战 → 春节团圆夜 → 自由探索',
    start: '▶ 开始游戏', full: '🌙 完整体验', challenge: '⏱ 挑战模式', challengePick: '⏱ 三关限时串联——选难度：', challengeGuide: (m) => `⏱ 挑战模式！在 ${m} 内找齐这一关！`, challengeNext: '下一关挑战 →', challengeDone: '🏆 挑战完成！', challengeTotal: (t,b) => `总用时 ${t} · 最佳 ${b}`, challengeRetry: '重试本关', home: '回首页', timeUp: '⏰ 时间到啦！',
    guide: ['🌙 旅程 1/3：找不同、摸摸猫、试试提示！','🎄 旅程 2/3：冬日小镇——留意计时和爱心！','🧧 旅程 3/3：春节团圆夜——随机差异，节日互动！'],
    cont: '继续旅程 →', free: '自由探索 →',
    done: ' 旅程完成——现在自由探索，刷星级吧！',
  },
};
let fullExp = false;
// Challenge mode: timed 3-scene run, reusing difficulty rules.
// Per-scene countdown by difficulty (seconds); records are kept
// separately and never touch normal best times / stars.
const CHALLENGE_LIMITS = { easy: [240, 300, 360], normal: [180, 240, 300], hard: [120, 180, 240] };
let challenge = null; // { difficulty, totalMs }
function challengeLimitMs() {
  return challenge ? CHALLENGE_LIMITS[challenge.difficulty][state.levelIndex] * 1000 : null;
}
function challengeRemainingMs() {
  const lim = challengeLimitMs();
  return lim == null ? null : lim - elapsedMs();
}
function loadChallengeBest() {
  try { return JSON.parse(localStorage.getItem('cat-cafe-challenge') || '{}'); } catch (e) { return {}; }
}
function saveChallengeBest(best) {
  try { localStorage.setItem('cat-cafe-challenge', JSON.stringify(best)); } catch (e) { /* in-memory only */ }
}
function startChallenge(d) {
  if (!DIFFICULTY_IDS.includes(d)) return;
  ensureAudio(); sfx.click();
  fullExp = false;
  setDifficulty(d);
  challenge = { difficulty: d, totalMs: 0 };
  if (safeStartLevel(0)) {
    startBgm();
    say(INTRO[lang].challengeGuide(fmtTime(challengeLimitMs())));
  } else challenge = null;
}
function saveFullExp(step, done) {
  try { localStorage.setItem('cat-cafe-full-exp', JSON.stringify({ step, done: !!done })); } catch (e) { /* in-memory only */ }
}
function renderIntro() {
  const c = INTRO[lang];
  $('intro-title').textContent = c.title;
  $('intro-story').innerHTML = c.story.split('\n\n').map((x) => `<p>${x}</p>`).join('');
  $('intro-pills').innerHTML = c.pills.map((x) => `<span class="intro-pill">${x}</span>`).join('');
  $('intro-feat-h').textContent = c.featH;
  $('intro-feat').innerHTML = c.feat.map((x) => `<li>${x}</li>`).join('');
  $('intro-how-h').textContent = c.howH;
  $('intro-how').innerHTML = c.how.map((x) => `<li>${x}</li>`).join('');
  $('intro-flow').textContent = c.flow;
  $('btn-start-game').textContent = c.start;
  $('btn-full-exp').textContent = c.full;
  $('btn-challenge').textContent = c.challenge;
  $('challenge-label').textContent = c.challengePick;
  for (const btn of document.querySelectorAll('.challenge-diff-btn')) {
    const d = btn.dataset.challengeDiff;
    btn.textContent = `${t().difficultyNames[d]} · ${CHALLENGE_LIMITS[d].map((sec) => fmtTime(sec * 1000)).join('/')}`;
  }
}
function guideFullExp() {
  if (!fullExp) return;
  saveFullExp(state.levelIndex, false);
  later(400, () => { if (fullExp) say(INTRO[lang].guide[state.levelIndex]); });
}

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
  renderIntro();
  // Level cards render every scene as a thumbnail; if that ever throws
  // it must not take the playable pictures down with it.
  try { drawTutorial(); } catch (err) { if (DEBUG) console.error('[cat-cafe] drawTutorial', err); }
  try { updateStatus(); } catch (err) { if (DEBUG) console.error('[cat-cafe] updateStatus', err); }
  try { buildLevelCards(); } catch (err) { if (DEBUG) console.error('[cat-cafe] buildLevelCards', err); }
}

// ---------- views ----------
function show(view) {
  if (view !== 'play') stopBgm();
  if (view === 'levels') {
    // Leaving to the level list ends this game: cancel its timers
    // and stop its clock/cats so nothing fires behind the cards.
    bumpSession();
    state.playing = false;
    state.popup = null;
    state.santa = null;
    santaSpawnAt = Infinity;
    state.kids = null;
    state.kidsNextAt = Infinity;
    state.block = null;
  }
  $('intro-view').hidden = view !== 'intro';
  $('play-view').hidden = view !== 'play';
  $('level-line').hidden = view !== 'play';
  $('levels-view').hidden = view !== 'levels';
  $('win-view').hidden = view !== 'win';
  if (view !== 'play') pauseTimer(true); else pauseTimer(false);
}

function setDifficulty(d) {
  if (!DIFFICULTY_IDS.includes(d)) return;
  state.difficulty = d;
  try { localStorage.setItem('cat-cafe-difficulty', d); }
  catch (err) { if (DEBUG) console.warn('[cat-cafe] difficulty unwritable', err); }
  for (const level of LEVELS) state.stars[level.id] = recordFor(level.id).stars || 0;
  buildLevelCards();
  updateStatus();
}
function buildLevelCards() {
  const totalEl = $('total-time');
  if (totalEl) totalEl.textContent = records.totalMs > 0 ? t().totalTime(fmtTime(records.totalMs)) : '';
  // Difficulty picker + a subtitle that matches the chosen tier.
  const label = $('difficulty-label');
  if (label) label.textContent = t().difficulty;
  for (const btn of document.querySelectorAll('.difficulty-btn')) {
    const d = btn.dataset.difficulty;
    btn.textContent = t().difficultyNames[d];
    btn.classList.toggle('selected', d === state.difficulty);
    btn.setAttribute('aria-pressed', String(d === state.difficulty));
  }
  const sub = $('levels-sub');
  if (sub) {
    sub.textContent = lang === 'zh'
      ? `第一关 ${diffCountFor(LEVELS[0])} 处差异，第二关 ${diffCountFor(LEVELS[1])} 处（点错 ${maxMistakesFor(LEVELS[1])} 次失败），第三关 ${diffCountFor(LEVELS[2])} 处。`
      : `Scene 1 hides ${diffCountFor(LEVELS[0])} differences, scene 2 hides ${diffCountFor(LEVELS[1])} (${maxMistakesFor(LEVELS[1])} wrong taps end it), scene 3 hides ${diffCountFor(LEVELS[2])}.`;
  }
  const wrap = $('level-cards');
  wrap.innerHTML = '';
  LEVELS.forEach((level, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card';
    const rec = recordFor(level.id);
    const stars = rec.stars || 0;
    card.innerHTML = `<div class="thumb">${renderScene(level, 'A')}</div>
      <h3>${level.name[lang]}</h3>
      <p>${t().levelMeta(i)}</p>
      <p class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>
      <p class="best">${rec.bestMs ? t().bestTime(fmtTime(rec.bestMs)) : t().notCleared}</p>`;
    card.addEventListener('click', () => { ensureAudio(); sfx.click(); challenge = null; fullExp = false; safeStartLevel(i); });
    wrap.appendChild(card);
  });
}

// ---------- level-1 tutorial: gentle, skippable, never blocking ----------
const TUTORIAL_EVENTS = ['pet', 'popup', 'yard', 'dark'];
function tutorialSeen() {
  try { return localStorage.getItem('cat-cafe-tutorial-done') === '1'; } catch (err) { if (DEBUG) console.warn('[cat-cafe] tutorial flag unreadable', err); return false; }
}
function markTutorialSeen() {
  try { localStorage.setItem('cat-cafe-tutorial-done', '1'); } catch (err) { if (DEBUG) console.warn('[cat-cafe] tutorial flag unwritable', err); }
}
function drawTutorial() {
  const bar = $('tutorial');
  const show = state.tutorialStep >= 0 && LEVELS[state.levelIndex].explorable;
  bar.hidden = !show;
  if (!show) return;
  $('tutorial-text').textContent = t().tutorial[state.tutorialStep];
  $('btn-tutorial-skip').textContent = t().tutorialSkip;
  $('btn-tutorial-skip').style.display = state.tutorialStep >= 4 ? 'none' : '';
}
function tutorialEvent(kind) {
  if (state.tutorialStep < 0 || state.tutorialStep >= 4) return;
  state.tutorialDone.add(kind);
  // Advance past every step already done, in any order the player chose.
  let step = state.tutorialStep;
  while (step < 4 && state.tutorialDone.has(TUTORIAL_EVENTS[step])) step += 1;
  if (step !== state.tutorialStep) {
    state.tutorialStep = step;
    if (step === 1 && !state.tutorialDemoDone) {
      state.tutorialDemoDone = true;
      later(1400, () => catFurnitureDemo('wardrobe'));
    }
    if (step >= 4) {
      markTutorialSeen();
      later(6000, () => { if (state.tutorialStep >= 4) { state.tutorialStep = -1; drawTutorial(); } });
    }
    drawTutorial();
  }
}
function startTutorial() {
  state.tutorialDone = new Set();
  state.tutorialStep = LEVELS[state.levelIndex].tutorial && !tutorialSeen() && !challenge ? 0 : -1;
  drawTutorial();
}

// ---------- randomised differences ----------
// Level 1 draws 7 from 46 (2 easy / 3 medium / 2 hard, >=4 types,
// every place contributes, fixed night-lamp). Level 2 draws 10 from
// its bigger pool (3/4/3, >=5 types, bedroom+street+square+shop
// always contribute, fixed tree lights). Neither repeats last game.
//
// The draw is constructive, not rejection sampling: candidates are
// Fisher-Yates shuffled, then an exact backtracking search with
// forward checking (difficulty quotas, place coverage, type count,
// minimum separation so two chosen differences never sit on top of
// each other) finds a combination satisfying every constraint.
// There is no silent slice() fallback: if the pool configuration
// ever becomes unsatisfiable, that is reported loudly (console +
// throw in debug) and a deterministic best-effort set is used so
// the game still opens.
const DIFF_RULES = {
  cafe: {
    total: 7, quota: { easy: 2, medium: 3, hard: 2 },
    places: ['yard', 'wardrobe', 'drawer', 'bed'], minTypes: 4,
  },
  xmas: {
    total: 10, quota: { easy: 3, medium: 4, hard: 3 },
    places: ['main', 'yard', 'square', 'shop'], minTypes: 5,
  },
  ny: {
    total: 12, quota: { easy: 4, medium: 4, hard: 4 },
    places: ['main', 'yard', 'square', 'shop'], minTypes: 5,
  },
};
// Per-difficulty quotas: easy draws 2 fewer (leaning easy/medium),
// hard draws 2 more (leaning medium/hard). Place coverage, type
// count, fixed difference and separation rules stay the same, so
// every tier is the same game with a different amount of hunt.
const DIFF_QUOTAS = {
  cafe: {
    easy: { easy: 2, medium: 2, hard: 1 },
    normal: { easy: 2, medium: 3, hard: 2 },
    hard: { easy: 3, medium: 3, hard: 3 },
  },
  xmas: {
    easy: { easy: 3, medium: 3, hard: 2 },
    normal: { easy: 3, medium: 4, hard: 3 },
    hard: { easy: 4, medium: 4, hard: 4 },
  },
  ny: {
    easy: { easy: 4, medium: 3, hard: 3 },
    normal: { easy: 4, medium: 4, hard: 4 },
    hard: { easy: 5, medium: 5, hard: 4 },
  },
};
function diffRulesFor(level, difficulty = state.difficulty) {
  const key = level.theme || 'cafe';
  const base = DIFF_RULES[key];
  const quota = DIFF_QUOTAS[key][difficulty];
  return {
    ...base,
    quota,
    total: quota.easy + quota.medium + quota.hard,
    // Easy hunts are shorter; keep the type spread but never ask
    // for more types than there are differences.
    minTypes: Math.min(base.minTypes, quota.easy + quota.medium + quota.hard),
  };
}
const DIFF_MIN_SEPARATION = 40; // logical px between chosen centres

function validateDiffPool(level, pool, rules) {
  const problems = [];
  const ids = new Set();
  for (const d of pool) {
    if (ids.has(d.id)) problems.push(`duplicate id ${d.id}`);
    ids.add(d.id);
    if (!['easy', 'medium', 'hard'].includes(d.difficulty)) problems.push(`${d.id}: bad difficulty`);
    if (!d.type || !d.where) problems.push(`${d.id}: missing type/where`);
    if (!(d.x >= 0 && d.x <= W && d.y >= 0 && d.y <= H)) problems.push(`${d.id}: centre outside scene`);
    if (!(d.radius >= 24 && d.radius <= 64)) problems.push(`${d.id}: radius out of range`);
  }
  const fixed = pool.find((d) => d.id === level.fixedDiff);
  if (!fixed) problems.push(`fixed difference ${level.fixedDiff} missing from pool`);
  for (const [diff, need] of Object.entries(rules.quota)) {
    const have = pool.filter((d) => d.difficulty === diff).length;
    if (have < need) problems.push(`only ${have} ${diff} candidates, quota is ${need}`);
  }
  for (const w of rules.places) {
    if (!pool.some((d) => d.where === w)) problems.push(`no candidate in ${w}`);
  }
  return problems;
}

function drawDiffs(pool) {
  const level = LEVELS[state.levelIndex];
  const rules = diffRulesFor(level);
  const problems = validateDiffPool(level, pool, rules);
  if (problems.length) {
    console.error('[cat-cafe] difference pool misconfigured:', problems);
    if (DEBUG) throw new Error(`difference pool misconfigured: ${problems.join('; ')}`);
  }
  const fixed = pool.find((d) => d.id === level.fixedDiff) || pool[0];
  const prevKey = `cat-cafe-prev-diffs-${level.id}-${state.difficulty}`;
  let prev = '';
  try { prev = localStorage.getItem(prevKey) || ''; }
  catch (err) { if (DEBUG) console.warn('[cat-cafe] prev-diffs unreadable', err); }

  const rest = pool.filter((d) => d !== fixed);
  const slots = rules.total - 1;
  const quotaLeft0 = { ...rules.quota };
  quotaLeft0[fixed.difficulty] -= 1;

  // Exact search over the shuffled candidates. Pruning keeps it
  // tiny: quota exhaustion, uncovered places that can no longer be
  // covered, type count that can no longer be reached, separation.
  function search(candidates, avoidKey) {
    const chosen = [];
    const quotaLeft = { ...quotaLeft0 };
    const types = new Set([fixed.type]);
    const covered = new Set([fixed.where]);
    // Suffix aggregates for forward checking.
    const suffixPlaces = new Array(candidates.length + 1);
    const suffixTypes = new Array(candidates.length + 1);
    suffixPlaces[candidates.length] = new Set();
    suffixTypes[candidates.length] = new Set();
    for (let i = candidates.length - 1; i >= 0; i--) {
      suffixPlaces[i] = new Set(suffixPlaces[i + 1]).add(candidates[i].where);
      suffixTypes[i] = new Set(suffixTypes[i + 1]).add(candidates[i].type);
    }
    function dfs(i) {
      if (chosen.length === slots) {
        if (!rules.places.every((w) => covered.has(w))) return null;
        if (types.size < rules.minTypes) return null;
        const all = [fixed, ...chosen];
        if (avoidKey && all.map((d) => d.id).sort().join(',') === avoidKey) return null;
        return all;
      }
      if (i >= candidates.length) return null;
      const slotsLeft = slots - chosen.length;
      if (candidates.length - i < slotsLeft) return null;
      const uncovered = rules.places.filter((w) => !covered.has(w));
      if (uncovered.length > slotsLeft) return null;
      if (uncovered.some((w) => !suffixPlaces[i].has(w))) return null;
      const newTypesPossible = [...suffixTypes[i]].filter((ty) => !types.has(ty)).length;
      if (types.size + Math.min(slotsLeft, newTypesPossible) < rules.minTypes) return null;
      if (Object.values(quotaLeft).reduce((a, b) => a + b, 0) !== slotsLeft) return null;

      const d = candidates[i];
      const separated = [fixed, ...chosen].every((c) => c.where !== d.where
        || Math.hypot(c.x - d.x, c.y - d.y) >= DIFF_MIN_SEPARATION);
      if (quotaLeft[d.difficulty] > 0 && separated) {
        chosen.push(d); quotaLeft[d.difficulty] -= 1;
        const hadType = types.has(d.type); types.add(d.type);
        const hadPlace = covered.has(d.where); covered.add(d.where);
        const hit = dfs(i + 1);
        if (hit) return hit;
        chosen.pop(); quotaLeft[d.difficulty] += 1;
        if (!hadType) types.delete(d.type);
        if (!hadPlace) covered.delete(d.where);
      }
      return dfs(i + 1);
    }
    return dfs(0);
  }

  const found = search(shuffle(rest), prev) || search(shuffle(rest), '');
  if (found) {
    try { localStorage.setItem(prevKey, found.map((d) => d.id).sort().join(',')); }
    catch (err) { if (DEBUG) console.warn('[cat-cafe] prev-diffs unwritable', err); }
    return found;
  }
  // Unsatisfiable configuration: never return a silent slice().
  // Report it, then build a deterministic quota-respecting set in
  // pool order so the game still opens while the config is fixed.
  console.error('[cat-cafe] no difference combination satisfies the rules for', level.id);
  if (DEBUG) throw new Error(`no valid difference combination for ${level.id}`);
  const quotaLeft = { ...quotaLeft0 };
  const fallback = [fixed];
  for (const d of [...rest].sort((a, b) => a.id.localeCompare(b.id))) {
    if (fallback.length >= rules.total) break;
    if (quotaLeft[d.difficulty] > 0) { fallback.push(d); quotaLeft[d.difficulty] -= 1; }
  }
  return fallback;
}
const levelDiffs = () => (LEVELS[state.levelIndex].explorable
  ? state.activeDiffs : LEVELS[state.levelIndex].diffs);


// ---------- level 2: scattered gifts + Santa the NPC ----------
// Gifts scatter once at game start (3-5 across bedroom / street /
// square / shop), fixed all game, identical in A and B, never respawn.
const GIFT_SPOTS = [
  { where: 'main', x: 300, y: 444 }, { where: 'main', x: 150, y: 446 },
  { where: 'yard', x: 250, y: 448 }, { where: 'yard', x: 420, y: 448 },
  { where: 'square', x: 200, y: 448 }, { where: 'square', x: 430, y: 448 },
  { where: 'shop', x: 190, y: 446 }, { where: 'shop', x: 280, y: 448 },
];
const GIFT_COLS = [['#d64545', '#ffd166'], ['#2e7d4f', '#ff9dd2'], ['#3a7bd5', '#fff6ec'], ['#b8568e', '#7ae0a3'], ['#e8b44a', '#d64545']];
function scatterGifts() {
  const spots = shuffle(GIFT_SPOTS)
    .slice(0, 3 + Math.floor(Math.random() * 3));
  if (!spots.some((g) => ['yard', 'square'].includes(g.where))) spots[0] = GIFT_SPOTS[4];
  if (!spots.some((g) => ['main', 'shop'].includes(g.where))) spots[1] = GIFT_SPOTS[0];
  return spots.map((g, i) => ({ ...g, id: `gift${i}`, opened: false, box: GIFT_COLS[i % 5][0], ribbon: GIFT_COLS[i % 5][1] }));
}
function burstAt(x, y, ctx, byCat = false) {
  const picIds = ctx === state.view && !state.popup ? ['pic-a', 'pic-b'] : [];
  for (const id of picIds) {
    const el = document.createElement('div');
    el.className = 'gift-burst';
    el.style.left = `${(x / W) * 100}%`;
    el.style.top = `${(y / H) * 100}%`;
    const emojis = LEVELS[state.levelIndex].theme === 'ny'
      ? ['🧧', '🪙', '🍬', '🏮', '✨', '🍊', '🧨', '💝']
      : ['🎀', '⭐', '🔔', '🍬', '❄️', '✨', '🎄', '💝'];
    el.innerHTML = emojis
      .map((e, i) => `<span style="--a:${i * 45}deg;--d:${44 + (i % 3) * 16}px">${e}</span>`).join('');
    $(id).appendChild(el);
    later(1500, () => el.remove());
  }
  ensureAudio(); sfx.found(); tone(1318, 0.12, 0.3, 'sine', 0.12);
  say(byCat ? themeStr().giftCat : themeStr().giftBurst);
}
function openGift(gift, byCat = false) {
  if (gift.opened) return;
  gift.opened = true;
  drawPictures();
  burstAt(gift.x, gift.y - 24, gift.where, byCat);
}

// Santa appears once per game on the street or the square (random
// timing and spot). The nearest cat walks over slowly and puts the
// hat on — only that cat wears it for the rest of the game. Santa
// never blocks play; tapping him is never a mistake.
const SANTA_SPOTS = [
  { where: 'yard', x: 205, y: 436 }, { where: 'yard', x: 392, y: 436 },
  { where: 'square', x: 205, y: 438 }, { where: 'square', x: 428, y: 438 },
];
const VIEW_GRAPH = {
  main: ['yard'], yard: ['main', 'square', 'shop'],
  square: ['yard', 'sky'], shop: ['yard'], sky: ['square'],
  wardrobe: ['main'], drawer: ['main'], bed: ['main'],
};
function viewDistance(a, b) {
  if (a === b) return 0;
  if ((VIEW_GRAPH[a] || []).includes(b)) return 1;
  return 2;
}
let santaSpawnAt = Infinity;
function maybeSpawnSanta(now) {
  if (state.santaDone || state.santa || !state.playing || state.finished) return;
  if (now < santaSpawnAt) return;
  spawnSanta();
}
function spawnSanta(spot) {
  if (state.santaDone || state.santa) return;
  const at = spot || SANTA_SPOTS[Math.floor(Math.random() * SANTA_SPOTS.length)];
  state.santa = { ...at, phase: 'waiting' };
  drawPictures();
  say(themeStr().santaArrive);
  ensureAudio(); tone(523, 0, 0.2); tone(659, 0.16, 0.2); tone(784, 0.32, 0.32);
  // Nearest cat by place distance, then by position.
  const ranked = state.catPos
    .map((c) => ({
      c,
      score: viewDistance(c.where, at.where) * 500
        + (c.where === at.where ? Math.hypot(c.x - at.x, c.y - at.y) : 200),
    }))
    .sort((a, b) => a.score - b.score);
  const cat = ranked[0]?.c;
  if (!cat || state.catOverride[cat.id]) { finishSanta(null); return; }
  const entry = { yard: { x: 140, y: 434 }, square: { x: 120, y: 436 } }[at.where];
  const meetX = Math.min(540, Math.max(60, at.x - 78));
  const phases = [];
  if (cat.where !== at.where) {
    phases.push({ dur: 0.9, where: cat.where, x1: cat.x, y1: cat.y, x2: cat.x, y2: cat.y, pose: 'walk', state: 'fadeout', fade: 'out' });
    phases.push({ dur: 0.9, where: at.where, x1: entry.x, y1: entry.y, x2: entry.x, y2: entry.y, pose: 'walk', state: 'fadein', fade: 'in' });
  }
  const from = cat.where === at.where ? { x: cat.x, y: cat.y } : entry;
  phases.push(runPhase(at.where, from.x, from.y, meetX, at.y, 130)); // slow walk over
  phases.push({
    dur: 1.4, where: at.where, x1: meetX, y1: at.y, x2: meetX, y2: at.y,
    pose: 'sit', state: 'curious', bubble: 'question',
    onStart: () => {
      state.hatCat = cat.id;
      if (state.santa) state.santa.phase = 'giving';
      drawPictures();
      burstAt(at.x, at.y - 120, at.where);
      say(themeStr().santaGift);
    },
  });
  phases.push({ dur: 1.8, where: at.where, x1: meetX, y1: at.y, x2: meetX, y2: at.y, pose: 'sit', state: 'sit' });
  phases.push({ dur: 0.8, where: at.where, x1: meetX, y1: at.y, x2: meetX, y2: at.y, pose: 'walk', state: 'fadeout', fade: 'out' });
  startOverride(cat.id, 'santahat', phases);
  const totalMs = phases.reduce((acc, ph) => acc + ph.dur, 0) * 1000;
  later(totalMs + 400, () => finishSanta(cat.id));
}
function finishSanta(catId) {
  if (state.santaDone) return;
  state.santaDone = true;
  if (state.santa) state.santa.phase = 'leaving';
  drawPictures();
  say(themeStr().santaBye);
  later(1400, () => {
    state.santa = null;
    if (LEVELS[state.levelIndex].theme === 'xmas' && state.playing) drawPictures();
  });
}

// Level 3: a pair of children randomly appears on the street to
// play for a while, then leaves; another pair may come later. They
// chase along the bottom lane (never resting on a difference),
// tapping them is never a mistake. A/B always agree.
function maybeKids(now) {
  if (!state.playing || state.finished) return;
  // Street fireworks: staying on the street continuously for 10 s
  // while the kids are there makes them light the firework tube.
  // Leaving the street (or the kids leaving) resets the timer;
  // once lit it keeps going for the rest of the game.
  const onStreet = state.view === 'yard' && !state.popup;
  if (!state.fwLit && !state.fwPhase) {
    if (onStreet && state.kids) {
      if (!state.streetSince) state.streetSince = now;
      else if (now - state.streetSince >= 10000) {
        state.fwPhase = 'walk';
        state.kids.phase = 'toTube';
        state.kids.fromX = state.kids.x;
        state.kids.phaseAt = now;
      }
    } else {
      state.streetSince = null;
    }
  }
  if (state.kids && state.fwPhase) {
    const k = state.kids;
    const targetX = 292; // kid pair stops just left of the tube
    if (state.fwPhase === 'walk') {
      const p = Math.min(1, (now - k.phaseAt) / 1600);
      k.x = k.fromX + (targetX - k.fromX) * p;
      k.dir = targetX >= k.fromX ? 1 : -1;
      if (onStreet) {
        for (const el of kidsEls) {
          perfSetAttr(el, 'transform', `translate(${k.x.toFixed(1)} ${k.y})`);
        }
      }
      if (p >= 1) {
        state.fwPhase = 'fuse';
        k.phaseAt = now;
        if (onStreet) drawPictures();
      }
    } else if (state.fwPhase === 'fuse' && now - k.phaseAt >= 1300) {
      state.fwPhase = null;
      state.fwLit = true;
      festivalCatReact(); // a watching cat answers the first burst
      k.phase = 'playing';
      k.until = Math.max(k.until, now + 12000);
      // Resume the chase from where they stand.
      const phase = Math.max(0, Math.min(300, k.x - 120));
      k.start = now - (phase / 46) * 1000;
      if (audioCtx && !state.muted) tone(98, 0, 0.35, 'sine', 0.05);
      if (onStreet) drawPictures();
    }
    return;
  }
  if (state.kids) {
    const k = state.kids;
    k.t = (now - k.start) / 1000;
    const span = 300;
    const phase = (k.t * 46) % (span * 2);
    k.x = 120 + (phase < span ? phase : span * 2 - phase);
    const dir = phase < span ? 1 : -1;
    if (now > k.until) {
      state.kids = null;
      state.kidsNextAt = now + 14000 + Math.random() * 16000;
      if (state.view === 'yard') drawPictures();
    } else if (dir !== k.dir) {
      k.dir = dir;
      if (state.view === 'yard' && !state.popup) drawPictures();
    } else if (state.view === 'yard' && !state.popup) {
      // Move the pair by transform only: redrawing both pictures
      // every frame would restart every CSS animation in the scene.
      for (const el of kidsEls) {
        perfSetAttr(el, 'transform', `translate(${k.x.toFixed(1)} ${k.y})`);
      }
    }
    return;
  }
  if (now >= state.kidsNextAt) {
    state.kids = {
      x: 160, y: 442, dir: 1, phase: 'playing',
      start: now, t: 0, until: now + 16000 + Math.random() * 8000,
    };
    if (state.view === 'yard') drawPictures();
  }
}
function crackerSound() {
  if (!audioCtx || state.muted) return;
  for (let i = 0; i < 14; i++) {
    const at = Math.random() * 0.55;
    const len = audioCtx.sampleRate * 0.05;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let j = 0; j < len; j++) data[j] = (Math.random() * 2 - 1) * (1 - j / len);
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 1600;
    const g = audioCtx.createGain();
    const t0 = audioCtx.currentTime + at;
    g.gain.setValueAtTime(0.16, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
    src.connect(hp).connect(g).connect(audioCtx.destination);
    src.start(t0);
  }
  tone(98, 0, 0.3, 'sine', 0.07);
}

function howtoFor(level) {
  const n = diffCountFor(level);
  if (level.theme === 'xmas') {
    return lang === 'zh'
      ? `🎄 圣诞小镇！找齐 ${n} 处不同，点错 ${maxMistakesFor(level)} 次失败哦！`
      : `🎄 Christmas town! Find ${n} differences — ${maxMistakesFor(level)} wrong taps end the game!`;
  }
  if (level.theme === 'ny') {
    return lang === 'zh'
      ? `🧧 春节快乐！在灯笼和对联之间找齐 ${n} 处不同！`
      : `🧧 Spring Festival! Find ${n} differences among the lanterns and couplets!`;
  }
  return level.explorable ? t().howtoCafe : t().howto;
}
// Entering a level must never silently do nothing (embedded/chat
// webviews can throw on storage, audio or layout APIs): any failure
// still lands the player on that level's scene with a plain message.
function safeStartLevel(i) {
  try {
    startLevel(i);
    return true;
  } catch (err) {
    console.error('[cat-cafe] startLevel failed', i, err);
    try {
      state.levelIndex = i;
      $('pic-a').innerHTML = renderScene(LEVELS[i], 'A');
      $('pic-b').innerHTML = renderScene(LEVELS[i], 'B');
      show('play');
      say(lang === 'zh' ? '这一关打开时出了点小问题，再点一次重开试试 🐾'
        : 'This level hit a snag opening — tap Restart to try again 🐾');
    } catch (err2) { console.error('[cat-cafe] level fallback failed', err2); }
    return false;
  }
}
function startLevel(i) {
  bumpSession(); // old game's timers can no longer touch this one
  state.levelIndex = i;
  state.activeDiffs = LEVELS[i].explorable ? drawDiffs(LEVELS[i].diffs) : LEVELS[i].diffs;
  state.found = new Set();
  state.foundOrder = [];
  state.mistakes = 0;
  state.hintsLeft = hintsFor(LEVELS[i]);
  state.hintTarget = null;
  state.hintsUsed = 0;
  state.streak = 0;
  state.penaltyMs = 0;
  state.pausedMs = 0;
  state.pauseStart = 0;
  state.finished = false;
  state.finishedAt = 0;
  state.pendingFail = false;
  state.catPets = 0;
  state.lastReaction = '';
  state.lastEncounter = '';
  encounterNear.clear();
  for (const k of Object.keys(encounterCooldownUntil)) delete encounterCooldownUntil[k];
  state.reactionStep = {};
  state.catReactUntil = {};
  state.catPetStreak = {};
  state.catLastPetAt = {};
  state.cursor.visible = false;
  state.view = 'main';
  state.popup = null;
  state.lights = true;
  state.catTime = { ginger: 0, grey: 0, black: 0 };
  state.catRender = {};
  state.catFrozenUntil = {};
  state.catOverride = {};
  state.catFadeInUntil = {};
  state.lampHintDone = false;
  state.popupClosing = false;
  state.viewTransition = false;
  state.lastCatDemoAt = performance.now();
  state.tutorialDemoDone = false;
  state.gifts = LEVELS[i].theme ? scatterGifts() : [];
  state.santaDone = false;
  state.santa = null;
  state.hatCat = null;
  state.failed = false;
  state.viewStack = [];
  state.snowAmt = { ginger: 0, grey: 0, black: 0 };
  const weatherParam = params.get('weather');
  state.weather = ['clear', 'light', 'heavy'].includes(weatherParam)
    ? weatherParam
    : ['clear', 'light', 'heavy'][Math.floor(Math.random() * 3)];
  santaSpawnAt = LEVELS[i].theme === 'xmas'
    ? performance.now() + (params.has('santa') ? 1200 : 7000 + Math.random() * 12000)
    : Infinity;
  state.kids = null;
  state.block = null;
  state.blockCount = 0;
  state.blockCooldownUntil = 0;
  state.blockNextCheckAt = performance.now() + 25000;
  state.missCooldownUntil = 0;
  state.hintCooldownUntil = 0;
  state.fwLit = false;
  state.fwPhase = null;
  state.streetSince = null;
  state.kidsNextAt = LEVELS[i].theme === 'ny'
    ? performance.now() + (params.has('kids') ? 900 : 5000 + Math.random() * 9000)
    : Infinity;
  stopBgm();
  state.prevCatState = {};
  state.playing = true;
  state.startedAt = performance.now();
  drawPictures();
  updateStatus();
  startTutorial();
  startBgm(); // café lullaby / Christmas / Spring Festival (once audio unlocked)
  say(howtoFor(LEVELS[i]));
  show('play');
}

// ---------- cat petting: free, never penalised ----------
// Baseline weights love:meow:hiss = 5:3:1, tuned by personality:
// ginger's love weight is maxed (hearts at basically every touch),
// black's love is minimal (an ear-flick glance; hearts are a rare
// honour, meow restrained), grey woken from sleep always hisses
// (the 💢 grumpy theatre). Four pets in a row always hiss — the cat
// is fed up. Clicks during a reaction (and its 1s cooldown) are
// ignored for that cat.
const REACTION_WEIGHTS = {
  ginger: [['love', 92], ['meow', 7], ['hiss', 1]],
  black: [['glance', 62], ['meow', 24], ['love', 4], ['hiss', 10]],
  grey: [['love', 45], ['meow', 40], ['hiss', 15]],
};
function pickReaction(id) {
  const table = REACTION_WEIGHTS[id] || [['love', 5], ['meow', 3], ['hiss', 1]];
  let roll = Math.random() * table.reduce((a, [, w]) => a + w, 0);
  for (const [kind, w] of table) { roll -= w; if (roll < 0) return kind; }
  return table[0][0];
}
function reactCat(cat, forcedKind = null) {
  const now = performance.now();
  if (now < (state.catReactUntil[cat.id] || 0)) return state.lastReaction || 'love';
  const step = state.reactionStep[cat.id] || 0;
  state.reactionStep[cat.id] = step + 1;
  const streak = now - (state.catLastPetAt[cat.id] || -1e9) < 8000
    ? (state.catPetStreak[cat.id] || 0) + 1 : 1;
  state.catPetStreak[cat.id] = streak;
  state.catLastPetAt[cat.id] = now;
  const wasSleeping = cat.state === 'sleep';
  let kind;
  if (wasSleeping && cat.id === 'grey' && LEVELS[state.levelIndex].explorable
      && !state.catOverride.grey) {
    kind = 'wakeGrey';
    state.greyWokenAt = now;
    const dir = cat.x > 400 ? -1 : 1;
    const wx = Math.min(540, Math.max(60, cat.x + dir * 86));
    startOverride('grey', 'waketheatre', [
      { dur: 1.5, where: cat.where, x1: cat.x, y1: cat.y, x2: cat.x, y2: cat.y, pose: 'sit', state: 'wake' },
      runPhase(cat.where, cat.x, cat.y, wx, cat.y, 105),
      { dur: 1.1, where: cat.where, x1: wx, y1: cat.y, x2: wx, y2: cat.y, pose: 'groom', state: 'groom' },
      runPhase(cat.where, wx, cat.y, cat.x, cat.y, 105),
      { dur: 1.6, where: cat.where, x1: cat.x, y1: cat.y, x2: cat.x, y2: cat.y, pose: 'sleep', state: 'sleep' },
    ]);
  } else if (wasSleeping) {
    kind = 'wake'; // woken cats hiss, cute version
  } else if (forcedKind) {
    kind = forcedKind;
  } else if (streak >= 4) {
    kind = 'hiss'; // petted four times running: fed up
    state.catPetStreak[cat.id] = 0;
  } else {
    kind = pickReaction(cat.id);
  }
  const fxKind = kind === 'wakeGrey' ? 'wake' : kind;
  const animMs = kind === 'wakeGrey' ? 1700 : wasSleeping ? 3000 : 1300;
  state.catReactUntil[cat.id] = now + animMs + 1000; // + 1s cooldown
  // The cat stops what it was doing and faces you; a woken cat is
  // grumpy (💢 + hiss) for a bit, then its clock resumes.
  state.catFrozenUntil[cat.id] = now
    + (kind === 'wakeGrey' ? 1600 : wasSleeping ? 3200 : 2600);
  state.catPets += 1;
  if (state.snowAmt[cat.id]) state.snowAmt[cat.id] *= 0.15; // a good shake
  tutorialEvent('pet');
  state.lastReaction = kind;
  document.body.dataset.catPets = String(state.catPets);
  document.body.dataset.lastReaction = kind;
  document.body.dataset.petStreak = String(state.catPetStreak[cat.id]);
  ensureAudio();
  meow(cat.pitch, fxKind === 'wake' ? 'hiss' : fxKind);
  // Both pictures' copies of this cat react together, staying in sync.
  for (const el of document.querySelectorAll(`#pictures [data-cat="${cat.id}"], #popup-pics [data-cat="${cat.id}"]`)) {
    el.classList.remove('react-love', 'react-meow', 'react-hiss', 'react-puff', 'react-wake', 'react-glance');
    void el.getBoundingClientRect();
    el.classList.add(`react-${fxKind}`);
    later(animMs, () => el.classList.remove(`react-${fxKind}`));
  }
  return kind;
}

// Cat-cat encounters (all levels): when two cats come close in the
// same place, a small chance they melt at each other (hearts) or
// have a cute little quarrel (flat ears, 💢, tiny hiss) — usually
// nothing happens and they walk on. Per-pair cooldown so the same
// pair cannot retrigger back to back. The street never triggers
// (at most one cat there in levels 2-3). No text, soft sound only.
const encounterNear = new Set();
const encounterCooldownUntil = {};
function playEncounter(a, b, kind) {
  state.lastEncounter = kind;
  document.body.dataset.lastEncounter = kind;
  const cls = kind === 'love' ? 'react-love' : 'react-hiss';
  for (const cat of [a, b]) {
    state.catFrozenUntil[cat.id] = Math.max(state.catFrozenUntil[cat.id] || 0,
      performance.now() + 1500);
    for (const el of document.querySelectorAll(
      `#pictures [data-cat="${cat.id}"], #popup-pics [data-cat="${cat.id}"]`)) {
      el.classList.remove('react-love', 'react-meow', 'react-hiss', 'react-puff', 'react-wake');
      void el.getBoundingClientRect();
      el.classList.add(cls);
      later(1400, () => el.classList.remove(cls));
    }
  }
  if (audioCtx && !state.muted) {
    if (kind === 'love') { meow(760, 'love'); later(220, () => meow(620, 'love')); }
    else { meow(500, 'hiss'); later(260, () => meow(760, 'hiss')); }
  }
}
function maybeEncounter(now, forceKind = null) {
  if (!state.playing || state.finished) return null;
  const cats = (state.catPos || []).filter((c) => c.opacity > 0.5
    && !state.catOverride[c.id] && c.state !== 'sleep');
  for (let i = 0; i < cats.length; i++) {
    for (let j = i + 1; j < cats.length; j++) {
      const a = cats[i]; const b = cats[j];
      if (a.where !== b.where) continue;
      // Street (levels 2-3) holds at most one cat, so no meetings
      // there; the level-1 courtyard is fine.
      if (a.where === 'yard' && ['xmas', 'ny'].includes(LEVELS[state.levelIndex].theme)) continue;
      const key = `${a.id}+${b.id}`;
      const near = Math.hypot(a.x - b.x, a.y - b.y) < 115;
      if (!near) { encounterNear.delete(key); continue; }
      if (encounterNear.has(key) && !forceKind) continue;
      encounterNear.add(key);
      if (now < (encounterCooldownUntil[key] || 0) && !forceKind) continue;
      encounterCooldownUntil[key] = now + 25000;
      let kind = forceKind;
      if (!kind) {
        const roll = Math.random();
        kind = roll < 0.16 ? 'love' : roll < 0.28 ? 'quarrel' : null;
      }
      if (kind) { playEncounter(a, b, kind); return kind; }
      return null;
    }
  }
  return null;
}

// ---------- cat deliberately blocks a difference (levels 2-3) ----------
// The one exception to "cats never rest on a difference": rarely, a
// cat walks over to an unfound difference, sits on it in picture A
// with a smirk, and stays about 12 seconds. Picture B stays clear
// and tappable; petting the cat makes it move off at once. Guards:
// never level 1, never the last difference, never the fixed
// lights-off difference, never a popup difference, at most twice a
// game with a cooldown, street still holds at most one cat.
function blockCandidates() {
  const level = LEVELS[state.levelIndex];
  if (state.levelIndex === 0 || !state.playing || state.finished) return [];
  const remaining = levelDiffs().filter((d) => !state.found.has(d.id));
  if (remaining.length <= 2) return []; // never block the endgame
  const pairs = [];
  for (const diff of remaining) {
    if (diff.id === level.fixedDiff || diff.needsDark) continue;
    if (['wardrobe', 'drawer', 'bed', 'sky'].includes(diff.where)) continue;
    if (diff.y < 125 || diff.y > 428 || diff.x < 56 || diff.x > 544) continue;
    for (const cat of state.catPos || []) {
      if (cat.opacity < 0.5) continue;
      if (cat.state === 'sleep' || state.catOverride[cat.id]) continue;
      if (performance.now() < (state.catFrozenUntil[cat.id] || 0)) continue;
      // Street gate: entering the street is fine only if it is
      // empty or this cat is already the street's one cat.
      if (diff.where === 'yard' && cat.where !== 'yard'
          && (state.catPos || []).some((c) => c.id !== cat.id && c.where === 'yard' && c.opacity > 0.05)) continue;
      if (cat.where === diff.where
          && Math.hypot(cat.x - diff.x, cat.y - (diff.y + 62)) < 40) continue;
      pairs.push({ cat, diff });
    }
  }
  return pairs;
}
function blockLeaveSpot(diff) {
  const options = [diff.x + 155, diff.x - 155, diff.x + 105, diff.x - 105]
    .filter((x) => x >= 52 && x <= 548)
    .map((x) => ({ x, y: 434 }));
  const clear = options.find((spot) => levelDiffs().every((d) => {
    if (state.found.has(d.id) || d.where !== diff.where) return true;
    return Math.hypot(spot.x - d.x, (spot.y - 70) - d.y) > d.radius + 40;
  }));
  return clear || options[0] || { x: diff.x < W / 2 ? 480 : 120, y: 434 };
}
function startBlock(force = false) {
  const now = performance.now();
  if (state.block || state.blockCount >= 2) return false;
  if (!force && now < state.blockCooldownUntil) return false;
  const pairs = shuffle(blockCandidates());
  if (!pairs.length) return false;
  const { cat, diff } = pairs[0];
  const tx = Math.min(544, Math.max(56, diff.x));
  const ty = Math.min(446, Math.max(170, diff.y + 62));
  const leave = blockLeaveSpot(diff);
  state.block = {
    catId: cat.id, diffId: diff.id, where: diff.where,
    phase: 'walk', until: 0, leave,
  };
  state.blockCount += 1;
  document.body.dataset.blockCount = String(state.blockCount);
  const travel = cat.where === diff.where
    ? [runPhase(diff.where, cat.x, cat.y, tx, ty, 255)]
    : [
      { dur: 0.55, where: cat.where, x1: cat.x, y1: cat.y, x2: cat.x, y2: cat.y, pose: 'walk', state: 'fadeout', fade: 'out' },
      { dur: 0.55, where: diff.where, x1: tx < W / 2 ? 84 : 516, y1: 434, x2: tx < W / 2 ? 84 : 516, y2: 434, pose: 'walk', state: 'fadein', fade: 'in' },
      runPhase(diff.where, tx < W / 2 ? 84 : 516, 434, tx, ty, 255),
    ];
  startOverride(cat.id, 'block', [
    ...travel,
    {
      dur: 12, where: diff.where, x1: tx, y1: ty, x2: tx, y2: ty,
      pose: 'sit', state: 'block', bubble: 'smirk',
      onStart: () => {
        if (state.block && state.block.catId === cat.id) {
          state.block.phase = 'sit';
          state.block.until = performance.now() + 12000;
        }
      },
    },
    {
      ...runPhase(diff.where, tx, ty, leave.x, leave.y, 270),
      onStart: () => {
        if (state.block && state.block.catId === cat.id) {
          state.block = null;
          state.blockCooldownUntil = performance.now() + 45000;
        }
      },
    },
    { dur: 0.6, where: diff.where, x1: leave.x, y1: leave.y, x2: leave.x, y2: leave.y, pose: 'walk', state: 'fadeout', fade: 'out' },
  ]);
  return true;
}
function endBlock() {
  const b = state.block;
  if (!b) return;
  state.block = null;
  state.blockCooldownUntil = performance.now() + 45000;
  const cat = (state.catPos || []).find((c) => c.id === b.catId);
  if (!cat || !state.playing || state.finished) return;
  startOverride(b.catId, 'block-leave', [
    runPhase(b.where, cat.x, cat.y, b.leave.x, b.leave.y, 285),
    { dur: 0.6, where: b.where, x1: b.leave.x, y1: b.leave.y, x2: b.leave.x, y2: b.leave.y, pose: 'walk', state: 'fadeout', fade: 'out' },
  ]);
}
function maybeBlock(now) {
  if (state.levelIndex === 0 || state.block || state.blockCount >= 2) return;
  if (now < state.blockNextCheckAt || now < state.blockCooldownUntil) return;
  state.blockNextCheckAt = now + 5000;
  if (Math.random() < 0.10) startBlock();
}

function catAt(level, x, y, ctx) {
  let best = null; let bestDist = Infinity;
  const cats = level.explorable
    ? state.catPos.filter((c) => c.where === ctx && c.opacity > 0.4)
      .map((c) => ({ id: c.id, pitch: c.pitch, state: c.state, where: c.where, x: c.x, y: c.y - 52 * c.scale, r: c.r * c.scale + 14 }))
    : level.cats;
  for (const cat of cats) {
    const d = Math.hypot(x - cat.x, y - cat.y);
    if (d <= cat.r && d < bestDist) { best = cat; bestDist = d; }
  }
  return best;
}

function zoneAt(level, x, y, ctx) {
  if (!level.explorable) return null;
  let best = null; let bestDist = Infinity;
  for (const zone of zonesForLevel(level)[ctx] || []) {
    const d = Math.hypot(x - zone.x, y - zone.y);
    if (d <= zone.r && d < bestDist) { best = zone; bestDist = d; }
  }
  return best;
}

// A cat watching the festival fun (lion dance, firecrackers, drum,
// fireworks) answers with hearts or a meow — never a mistake, and a
// sleeping cat is left in peace.
function festivalCatReact() {
  const cat = (state.catPos || []).find((c) => c.where === state.view
    && c.opacity > 0.15 && c.state !== 'sleep' && !c.override);
  if (cat) reactCat(cat, Math.random() < 0.65 ? 'love' : 'meow');
}
function interact(zone) {
  ensureAudio();
  if (zone.id === 'wardrobe' || zone.id === 'drawer' || zone.id === 'bed') { openPopup(zone.id); return; }
  if (zone.id === 'door') { goThroughDoor(); return; }
  if (zone.id === 'toSquare') { goToView('square'); return; }
  if (zone.id === 'toShop') { goToView('shop'); return; }
  if (zone.id === 'toSky') { goToView('sky'); return; }
  if (zone.id === 'toStreet') { goBack(); return; }
  if (zone.id === 'switch') {
    state.lights = !state.lights;
    state.lastManualLightsAt = performance.now();
    if (!state.lights) tutorialEvent('dark');
    sfx.click();
    say(state.lights ? t().lightsOn : (themeStr()?.lightsOff || t().lightsOff));
    drawPictures();
    return;
  }
  if (zone.id === 'fire') {
    sfx.click();
    say(t().fireMsg);
    for (const id of ['pic-a', 'pic-b']) {
      $(id).classList.remove('fire-flare');
      void $(id).offsetWidth;
      $(id).classList.add('fire-flare');
      later(2600, () => $(id).classList.remove('fire-flare'));
    }
    return;
  }
  if (zone.id === 'pond') { sfx.click(); say(t().pondMsg); }
  if (zone.id === 'lion') {
    ensureAudio(); tone(82, 0, 0.5, 'sine', 0.14); tone(164, 0.14, 0.34, 'triangle', 0.1);
    say(themeStr().lionMsg);
    festivalCatReact();
    return;
  }
  if (zone.id === 'cracker') {
    ensureAudio(); crackerSound();
    say(themeStr().crackerMsg);
    festivalCatReact();
    for (const id of ['pic-a', 'pic-b']) {
      const pic = $(id);
      pic.classList.remove('fuse-lit');
      void pic.offsetWidth;
      pic.classList.add('fuse-lit');
      later(900, () => pic.classList.remove('fuse-lit'));
    }
    later(420, () => burstAt(zone.x, zone.y - 30, state.view));
    return;
  }
  if (zone.id === 'drum') {
    ensureAudio(); tone(82, 0, 0.5, 'sine', 0.14); tone(123, 0.16, 0.4, 'sine', 0.1);
    say(themeStr().drumMsg);
    festivalCatReact();
    return;
  }
}

// ---------- core tap logic ----------
// One tap triggers exactly one thing. Candidates (unfound difference,
// furniture/entrance zone, gift, Santa, cat, already-found marker)
// compete by normalised distance (distance / hit radius), so the
// thing whose centre the tap is proportionally closest to wins and
// overlapping circles stay predictable; exact ties break in the
// priority order below. Differences get a minimum tap radius so a
// small visual target is still tappable on a phone, without
// enlarging every zone.
const DIFF_MIN_TAP_RADIUS = 34;

function diffCandidateAt(level, x, y, ctx) {
  let best = null;
  for (const diff of levelDiffs()) {
    if (!diffHere(diff, ctx)) continue;
    const r = Math.max(diff.radius, DIFF_MIN_TAP_RADIUS);
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d > r) continue;
    const found = state.found.has(diff.id);
    const cand = {
      kind: found ? 'already' : 'diff', diff, dist: d, norm: d / r,
      priority: found ? 5 : 0,
    };
    if (!best || cand.norm < best.norm
        || (cand.norm === best.norm && cand.priority < best.priority)) best = cand;
  }
  return best;
}
function zoneCandidateAt(level, x, y, ctx) {
  const zone = zoneAt(level, x, y, ctx);
  if (!zone) return null;
  const d = Math.hypot(x - zone.x, y - zone.y);
  return { kind: 'zone', zone, dist: d, norm: d / zone.r, priority: 1 };
}
function giftCandidateAt(x, y, ctx) {
  let best = null;
  for (const gift of state.gifts) {
    if (gift.opened || gift.where !== ctx) continue;
    const d = Math.hypot(x - gift.x, y - (gift.y - 18));
    if (d <= 42 && (!best || d < best.dist)) {
      best = { kind: 'gift', gift, dist: d, norm: d / 42, priority: 2 };
    }
  }
  return best;
}
function santaCandidateAt(x, y, ctx) {
  if (!state.santa || state.santa.where !== ctx) return null;
  const d = Math.hypot(x - state.santa.x, y - (state.santa.y - 80));
  return d <= 86 ? { kind: 'santa', dist: d, norm: d / 86, priority: 2 } : null;
}
function kidsCandidateAt(x, y, ctx) {
  if (!state.kids || ctx !== 'yard') return null;
  const d = Math.min(
    Math.hypot(x - state.kids.x, y - (state.kids.y - 60)),
    Math.hypot(x - (state.kids.x + (state.kids.dir || 1) * 86), y - (state.kids.y - 60)),
  );
  return d <= 62 ? { kind: 'kids', dist: d, norm: d / 62, priority: 2 } : null;
}
function catCandidateAt(level, x, y, ctx, variant = 'A') {
  const cat = catAt(level, x, y, ctx);
  if (!cat) return null;
  const isBlocker = state.block && state.block.catId === cat.id;
  if (isBlocker && variant === 'B') return null; // cat only sits in A
  const d = Math.hypot(x - cat.x, y - cat.y);
  // Petting the blocking cat wins over the difference under it.
  return { kind: 'cat', cat, dist: d, norm: (d / cat.r) * (isBlocker ? 0.4 : 1), priority: isBlocker ? 0 : 3 };
}
function resolveTap(level, x, y, ctx, variant = 'A') {
  const candidates = [
    diffCandidateAt(level, x, y, ctx),
    zoneCandidateAt(level, x, y, ctx),
    giftCandidateAt(x, y, ctx),
    santaCandidateAt(x, y, ctx),
    kidsCandidateAt(x, y, ctx),
    catCandidateAt(level, x, y, ctx, variant),
  ].filter(Boolean);
  candidates.sort((a, b) => (a.norm - b.norm) || (a.priority - b.priority));
  return candidates[0] || null;
}

function handleDiffTap(diff) {
  if (diff.needsDark && state.lights) {
    // Visible only in the dark: guide, never count as a mistake.
    say(themeStr()?.lampOnTap || t().lampOnTap);
    return;
  }
  state.found.add(diff.id);
  state.foundOrder.push(diff.id);
  state.streak += 1;
  if (state.hintTarget && state.hintTarget.id === diff.id) state.hintTarget = null;
  const picIds = state.popup ? ['pop-a', 'pop-b'] : ['pic-a', 'pic-b'];
  for (const id of picIds) {
    $(id).appendChild(markerEl(diff, 'marker'));
    // Brief golden pulse + sparkles at the find, both pictures.
    const pulse = document.createElement('div');
    pulse.className = 'found-pulse';
    pulse.style.left = `${(diff.x / W) * 100}%`;
    pulse.style.top = `${(diff.y / H) * 100}%`;
    pulse.innerHTML = Array.from({ length: 6 }, (_, i) =>
      `<span style="--a:${i * 60}deg"></span>`).join('');
    $(id).appendChild(pulse);
    later(700, () => pulse.remove());
  }
  sfx.found();
  tone(1568, 0.09, 0.28, 'sine', 0.09);
  say(t().found[Math.floor(Math.random() * t().found.length)]);
  updateStatus();
  if (state.block && state.block.diffId === diff.id) later(400, endBlock);
  else if (state.block && levelDiffs().length - state.found.size <= 1) endBlock();
  if (state.found.size === 2) later(900, gingerLampHint);
  if (state.found.size === levelDiffs().length) finishLevel();
}
function handleCatTap(cat) {
  // Petting a cat is never a mistake: no penalty, just a reaction.
  // Petting the blocking cat makes it move off at once, happily.
  if (state.block && state.block.catId === cat.id) {
    endBlock();
    say(t().catMsg[reactCat(cat, cat.id === 'black' ? 'meow' : 'love')]);
    return;
  }
  say(t().catMsg[reactCat(cat)]);
}
function handleSantaTap() {
  say(themeStr().santaArrive);
  ensureAudio(); tone(784, 0, 0.18); tone(988, 0.14, 0.24);
}
function handleMiss(x, y, picEl, ctx, level) {
  // Red X at the tap, shake, streak reset; the question bubble
  // shows only over ginger (see showMissQuestion). No cat moves.
  // Level 1 adds 5s and never fails; level 2 has 4 chances total.
  state.mistakes += 1;
  state.missCooldownUntil = performance.now() + 350;
  state.streak = 0;
  state.penaltyMs += 5000;
  sfx.miss();
  // Short haptic buzz on phones (longer on the failing miss);
  // follows the sound toggle, silently absent on desktop.
  if (!state.muted && navigator.vibrate) {
    try {
      const mm = maxMistakesFor(level);
      navigator.vibrate(mm && state.mistakes >= mm ? [90, 40, 140] : 70);
    } catch (err) { if (DEBUG) console.warn('[cat-cafe] vibrate', err); }
  }
  showMissQuestion(ctx);
  const maxMiss = maxMistakesFor(level);
  if (maxMiss) {
    const left = maxMiss - state.mistakes;
    say(left > 0 ? themeStr().missLeft(left) : themeStr().failTitle);
  } else {
    say(t().miss);
  }
  if (picEl) {
    const xEl = document.createElement('div');
    xEl.className = 'miss-x';
    xEl.textContent = '✗';
    xEl.style.left = `${(x / W) * 100}%`;
    xEl.style.top = `${(y / H) * 100}%`;
    picEl.appendChild(xEl);
    later(700, () => xEl.remove());
    picEl.classList.remove('shake');
    void picEl.offsetWidth;
    picEl.classList.add('shake');
  }
  updateStatus();
  if (maxMiss && state.mistakes >= maxMiss && !state.finished) {
    // Lock input during the short fail delay so extra taps cannot
    // change the result (find more, or miss a 5th time).
    state.pendingFail = true;
    later(750, failLevel);
  }
}

function tapAt(x, y, picEl, ctx = context()) {
  if (!state.playing || state.finished || state.pendingFail) return;
  ensureAudio();
  const level = LEVELS[state.levelIndex];
  const hit = resolveTap(level, x, y, ctx, picEl && picEl.id.endsWith('-b') ? 'B' : 'A');
  if (!hit) {
    // Misclick cooldown (~350ms): frantic tapping cannot stack
    // mistakes or vibration. A real hit (difference, cat,
    // furniture) during the cooldown still works normally.
    if (performance.now() < state.missCooldownUntil) return;
    handleMiss(x, y, picEl, ctx, level);
    return;
  }
  if (hit.kind === 'diff') handleDiffTap(hit.diff);
  else if (hit.kind === 'already') say(t().already); // clear feedback, no re-score, no mistake
  else if (hit.kind === 'zone') interact(hit.zone);
  else if (hit.kind === 'gift') openGift(hit.gift);
  else if (hit.kind === 'santa') handleSantaTap();
  else if (hit.kind === 'kids') {
    say(themeStr().kidsMsg);
    ensureAudio(); tone(880, 0, 0.14); tone(1174, 0.1, 0.2);
    burstAt(x, y, ctx);
  }
  else if (hit.kind === 'cat') handleCatTap(hit.cat);
}

function failLevel(reason) {
  const timedOut = reason === 'timeout';
  if (state.finished) return;
  state.pendingFail = false;
  bumpSession(); // Santa/demo/hint timers from this game stop here
  state.finishedAt = performance.now();
  state.popup = null;
  drawPopup();
  state.finished = true;
  state.failed = true;
  saveRecords();
  state.playing = false;
  stopBgm();
  sfx.miss(); tone(392, 0.18, 0.3, 'triangle', 0.12); tone(330, 0.42, 0.42, 'triangle', 0.12);
  const level = LEVELS[state.levelIndex];
  $('win-stars').textContent = '🐾';
  $('win-title').textContent = timedOut ? INTRO[lang].timeUp : (themeStr()?.failTitle || t().failTitle);
  $('win-stats').textContent = `${level.name[lang]} · ${difficultyName()} · ${(themeStr()?.failStats || t().failStats)(state.found.size, levelDiffs().length)}`;
  $('win-cat').textContent = themeStr()?.failCat || t().failCat;
  $('win-art').innerHTML = failArt(level.theme || 'cafe');
  $('btn-next').style.display = 'none';
  $('btn-again').textContent = challenge ? INTRO[lang].challengeRetry : t().again;
  $('btn-win-levels').textContent = challenge ? INTRO[lang].home : t().backLevels;
  show('win');
}


// ---------- victory art: one themed illustration per level ----------
// Pure SVG reusing the three hero cats in their usual style.
function victoryArt(theme) {
  const cats = (hat) => `
    <g transform="translate(112 266) scale(1.12)">${greyCat(hat)}</g>
    <g transform="translate(240 268) scale(1.0)">${gingerCat(hat)}</g>
    <g transform="translate(362 264) scale(1.02)">${blackCat(hat)}</g>`;
  const stars = [[40, 36], [96, 22], [180, 30], [300, 24], [392, 34], [448, 52], [140, 58], [340, 60]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#e8ecff"/>`).join('');
  if (theme === 'xmas') {
    const snow = Array.from({ length: 42 }, (_, i) =>
      `<circle cx="${(i * 53) % 480}" cy="${(i * 37) % 250}" r="${1.6 + (i % 3) * 0.7}" fill="#ffffff" opacity="0.85"/>`).join('');
    return `<svg viewBox="0 0 480 300" role="img" aria-label="Christmas night with the three cats">
      <rect width="480" height="300" fill="#1d2a4d"/>
      ${stars}<circle cx="420" cy="48" r="26" fill="#fff3b0"/>
      <path d="M 240 18 L 292 108 Q 240 92 188 108 Z" fill="#2e7d4f"/>
      <path d="M 240 62 L 308 168 Q 240 148 172 168 Z" fill="#35945e"/>
      <path d="M 240 112 L 322 226 Q 240 204 158 226 Z" fill="#2e7d4f"/>
      ${[[240, 60, '#ffd166'], [216, 104, '#ff7a7a'], [266, 110, '#7ab8ff'], [200, 156, '#ffd166'], [282, 162, '#ff9dd2'], [240, 140, '#ff7a7a'], [188, 204, '#7ab8ff'], [296, 208, '#ffd166']]
        .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}
      <path d="M 240 2 l 5 12 l 13 1 l -10 8 l 3 13 l -11 -7 l -11 7 l 3 -13 l -10 -8 l 13 -1z" fill="#ffd166"/>
      <rect y="252" width="480" height="48" fill="#e8f0fc"/>
      <g><rect x="52" y="232" width="42" height="34" rx="5" fill="#d64545"/><rect x="68" y="232" width="10" height="34" fill="#ffd166"/><rect x="48" y="222" width="50" height="12" rx="5" fill="#b83a3a"/></g>
      <g><rect x="392" y="238" width="38" height="30" rx="5" fill="#2e7d4f"/><rect x="407" y="238" width="9" height="30" fill="#fff6ec"/><rect x="388" y="229" width="46" height="11" rx="5" fill="#256b42"/></g>
      ${cats(true)}${snow}</svg>`;
  }
  if (theme === 'ny') {
    const lantern = (x, ch) => `<g transform="translate(${x} 66)">
      <line x1="0" y1="-66" x2="0" y2="-30" stroke="#33222e" stroke-width="3"/>
      <ellipse rx="27" ry="31" fill="#d62839" stroke="#33222e" stroke-width="3"/>
      <path d="M -27 0 q 27 12 54 0 M -20 -22 q 20 10 40 0 M -20 22 q 20 -10 40 0" fill="none" stroke="#a11f2e" stroke-width="2.6"/>
      <text y="9" text-anchor="middle" font-size="24" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">${ch}</text>
      <path d="M -6 31 v 18 M 0 32 v 22 M 6 31 v 18" stroke="#e8b44a" stroke-width="3.4" stroke-linecap="round"/></g>`;
    const burst = (x, y, c) => Array.from({ length: 10 }, (_, i) => {
      const a = i / 10 * Math.PI * 2;
      return `<line x1="${x + Math.cos(a) * 8}" y1="${y + Math.sin(a) * 8}" x2="${x + Math.cos(a) * 24}" y2="${y + Math.sin(a) * 24}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="${x + Math.cos(a) * 29}" cy="${y + Math.sin(a) * 29}" r="2.6" fill="${c}"/>`;
    }).join('');
    return `<svg viewBox="0 0 480 300" role="img" aria-label="Spring Festival night with the three cats and a lion dancer">
      <rect width="480" height="300" fill="#16264d"/>
      ${stars}
      <circle cx="240" cy="66" r="42" fill="#fff3b0"/>
      <circle cx="224" cy="54" r="8" fill="#e8d98f"/><circle cx="258" cy="80" r="6" fill="#e8d98f"/>
      ${burst(88, 128, '#ff9db0')}${burst(398, 138, '#ffd166')}
      ${lantern(52, '福')}${lantern(428, '春')}
      <g transform="translate(124 150) scale(0.62)">
        <circle r="45" fill="#e63946" stroke="#33222e" stroke-width="4"/>
        <circle cx="-38" cy="-34" r="12" fill="#f2b544" stroke="#33222e" stroke-width="3"/>
        <circle cx="38" cy="-34" r="12" fill="#f2b544" stroke="#33222e" stroke-width="3"/>
        <circle cy="-40" r="13" fill="#cfe8f2" stroke="#e8b44a" stroke-width="5"/>
        <circle cx="-20" cy="-8" r="14" fill="#ffffff" stroke="#33222e" stroke-width="3.4"/>
        <circle cx="20" cy="-8" r="14" fill="#ffffff" stroke="#33222e" stroke-width="3.4"/>
        <circle cx="-20" cy="-6" r="6.4" fill="#33222e"/><circle cx="20" cy="-6" r="6.4" fill="#33222e"/>
        <ellipse cy="12" rx="13" ry="9" fill="#f2b544" stroke="#33222e" stroke-width="3"/>
        <path d="M -24 26 Q 0 48 24 26 L 18 40 Q 0 54 -18 40 Z" fill="#a11f2e" stroke="#33222e" stroke-width="3"/>
        <path d="M -12 42 v 18 M 0 46 v 18 M 12 42 v 18" stroke="#fff6ec" stroke-width="7" stroke-linecap="round"/>
      </g>
      <rect y="252" width="480" height="48" fill="#5e2a33"/>
      <ellipse cx="240" cy="272" rx="196" ry="22" fill="#a11f2e"/>
      <ellipse cx="240" cy="272" rx="196" ry="22" fill="none" stroke="#e8b44a" stroke-width="3" stroke-dasharray="8 7"/>
      ${cats(false)}
      <g transform="translate(240 286)">
        <path d="M -34 0 h 68 q -6 20 -34 20 q -28 0 -34 -20z" fill="#2e7d8f" stroke="#33222e" stroke-width="2.6"/>
        ${[[-20, -4], [0, -8], [20, -4], [-10, 2], [12, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#fff6ec" stroke="#e8d8c8" stroke-width="1.6"/>`).join('')}
      </g>
      <g transform="translate(96 262) rotate(-8)"><rect x="-15" y="-24" width="30" height="46" rx="5" fill="#d62839" stroke="#33222e" stroke-width="2.4"/><circle cy="-4" r="9" fill="#e8b44a"/><text y="3" text-anchor="middle" font-size="13" font-weight="700" fill="#a11f2e" font-family="Georgia,serif">福</text></g>
      <g transform="translate(388 262) rotate(8)"><rect x="-15" y="-24" width="30" height="46" rx="5" fill="#d62839" stroke="#33222e" stroke-width="2.4"/><circle cy="-4" r="9" fill="#e8b44a"/><text y="3" text-anchor="middle" font-size="13" font-weight="700" fill="#a11f2e" font-family="Georgia,serif">春</text></g>
    </svg>`;
  }
  // cafe (level 1)
  const bulbs = Array.from({ length: 9 }, (_, i) => {
    const x = 36 + i * 51; const y = 34 + Math.sin(i / 8 * Math.PI) * 18;
    return `<circle cx="${x}" cy="${y}" r="6" fill="#ffd98a"/><circle cx="${x}" cy="${y}" r="13" fill="#ffd98a" opacity="0.22"/>`;
  }).join('');
  const cup = (x, c) => `<g transform="translate(${x} 262)">
    <path d="M -17 -16 h 34 l -4 24 q -13 7 -26 0z" fill="${c}" stroke="#33222e" stroke-width="2.6"/>
    <path d="M 17 -12 q 14 2 10 12 q -3 8 -13 6" fill="none" stroke="#33222e" stroke-width="3"/>
    <path d="M -7 -24 q 4 -7 0 -13 M 6 -24 q 4 -7 0 -13" fill="none" stroke="#fff6ec" stroke-width="3" stroke-linecap="round" opacity="0.8"/></g>`;
  return `<svg viewBox="0 0 480 300" role="img" aria-label="Midnight cafe with the three cats">
    <rect width="480" height="300" fill="#2c3a3a"/>
    <rect x="168" y="52" width="144" height="128" rx="14" fill="#1d2a4d" stroke="#5d3820" stroke-width="7"/>
    <path d="M 262 82 a 30 30 0 1 0 18 44 a 24 24 0 1 1 -18 -44z" fill="#ffe9a8"/>
    ${stars}
    <path d="M 240 52 v 128 M 168 116 h 144" stroke="#5d3820" stroke-width="6"/>
    <path d="M 20 26 Q 240 74 460 26" fill="none" stroke="#33222e" stroke-width="3"/>
    ${bulbs}
    <rect y="252" width="480" height="48" fill="#4a3226"/>
    <ellipse cx="240" cy="274" rx="200" ry="22" fill="#7a3a4a"/>
    <g transform="translate(64 196)">
      <path d="M 0 -34 l 10 22 l 24 3 l -18 16 l 5 24 l -21 -13 l -21 13 l 5 -24 l -18 -16 l 24 -3z" fill="#ffd98a" stroke="#33222e" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="-6" cy="-8" r="3" fill="#33222e"/><circle cx="8" cy="-8" r="3" fill="#33222e"/>
      <path d="M -5 2 q 6 5 12 0" fill="none" stroke="#33222e" stroke-width="2.6" stroke-linecap="round"/>
      <circle r="46" fill="#ffd98a" opacity="0.14"/>
    </g>
    ${cats(false)}${cup(168, '#d64545')}${cup(316, '#3a7bd5')}
  </svg>`;
}


// ---------- fail art: the cats comfort you, one per level ----------
// Same style as the victory art, softer mood: Ginger offers a warm
// drink, Grey sits sleepily beside you, the black cat keeps a
// dignified watch. Warm, never scolding.
function failArt(theme) {
  const cats = (hat) => `
    <g transform="translate(112 266) scale(1.12)">${greyCat(hat)}</g>
    <g transform="translate(240 268) scale(1.0)">${gingerCat(hat)}</g>
    <g transform="translate(362 264) scale(1.02)">${blackCat(hat)}</g>`;
  const stars = [[40, 36], [96, 22], [180, 30], [300, 24], [392, 34], [448, 52], [140, 58], [340, 60]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#e8ecff" opacity="0.75"/>`).join('');
  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})"
    d="M 0 7 C -12 -4 -6 -14 0 -6 C 6 -14 12 -4 0 7 Z" fill="${c}" opacity="0.9"/>`;
  const comfort = `
    ${heart(240, 128, 1.15, '#ff9db0')}${heart(196, 148, 0.8, '#ffb3c4')}${heart(286, 146, 0.85, '#ff9db0')}
    <text x="86" y="150" font-size="19" font-weight="700" fill="#c9d4e8" font-family="Georgia,serif">z</text>
    <text x="100" y="132" font-size="25" font-weight="700" fill="#c9d4e8" font-family="Georgia,serif">Z</text>`;
  const mug = (x, c) => `<g transform="translate(${x} 270)">
    <path d="M -19 -18 h 38 l -4 27 q -15 8 -30 0z" fill="${c}" stroke="#33222e" stroke-width="2.6"/>
    <path d="M 19 -14 q 15 2 11 13 q -3 9 -14 7" fill="none" stroke="#33222e" stroke-width="3"/>
    <path d="M -8 -27 q 4 -8 0 -15 M 7 -27 q 4 -8 0 -15" fill="none" stroke="#fff6ec" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
    ${heart(0, -4, 0.62, '#fff6ec')}</g>`;
  if (theme === 'xmas') {
    const snow = Array.from({ length: 36 }, (_, i) =>
      `<circle cx="${(i * 53) % 480}" cy="${(i * 37) % 250}" r="${1.6 + (i % 3) * 0.7}" fill="#ffffff" opacity="0.8"/>`).join('');
    return `<svg viewBox="0 0 480 300" role="img" aria-label="The three cats comfort you on a snowy Christmas night">
      <rect width="480" height="300" fill="#22304f"/>
      ${stars}<circle cx="420" cy="48" r="24" fill="#fff3b0" opacity="0.9"/>
      <path d="M 64 96 L 104 176 Q 64 162 24 176 Z" fill="#2e7d4f"/>
      <path d="M 64 140 L 116 226 Q 64 208 12 226 Z" fill="#35945e"/>
      ${[[64, 128, '#ffd166'], [48, 168, '#ff7a7a'], [82, 174, '#7ab8ff'], [64, 196, '#ff9dd2']]
        .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('')}
      <path d="M 64 78 l 4 10 l 11 1 l -8 7 l 2 11 l -9 -6 l -9 6 l 2 -11 l -8 -7 l 11 -1z" fill="#ffd166"/>
      <rect y="252" width="480" height="48" fill="#e8f0fc"/>
      <ellipse cx="240" cy="274" rx="198" ry="22" fill="#b83a4a"/>
      <ellipse cx="240" cy="274" rx="198" ry="22" fill="none" stroke="#fff6ec" stroke-width="3" stroke-dasharray="9 8"/>
      ${cats(true)}${comfort}${mug(240, '#d64545')}${snow}</svg>`;
  }
  if (theme === 'ny') {
    const lantern = (x, ch) => `<g transform="translate(${x} 62)">
      <line x1="0" y1="-62" x2="0" y2="-28" stroke="#33222e" stroke-width="3"/>
      <ellipse rx="25" ry="29" fill="#d62839" stroke="#33222e" stroke-width="3"/>
      <circle r="40" fill="#ffb454" opacity="0.16"/>
      <path d="M -25 0 q 25 11 50 0 M -18 -20 q 18 9 36 0 M -18 20 q 18 -9 36 0" fill="none" stroke="#a11f2e" stroke-width="2.6"/>
      <text y="9" text-anchor="middle" font-size="22" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">${ch}</text>
      <path d="M -6 29 v 16 M 0 30 v 20 M 6 29 v 16" stroke="#e8b44a" stroke-width="3.4" stroke-linecap="round"/></g>`;
    return `<svg viewBox="0 0 480 300" role="img" aria-label="The three cats comfort you under Spring Festival lanterns">
      <rect width="480" height="300" fill="#1b2a4a"/>
      ${stars}<circle cx="240" cy="60" r="36" fill="#fff3b0" opacity="0.92"/>
      ${lantern(56, '福')}${lantern(424, '春')}
      <rect y="252" width="480" height="48" fill="#5e2a33"/>
      <ellipse cx="240" cy="274" rx="198" ry="22" fill="#a11f2e"/>
      <ellipse cx="240" cy="274" rx="198" ry="22" fill="none" stroke="#e8b44a" stroke-width="3" stroke-dasharray="8 7"/>
      ${cats(false)}${comfort}
      <g transform="translate(240 284)">
        <path d="M -32 0 h 64 q -6 19 -32 19 q -26 0 -32 -19z" fill="#2e7d8f" stroke="#33222e" stroke-width="2.6"/>
        ${[[-18, -4], [0, -8], [18, -4], [-9, 2], [11, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff6ec" stroke="#e8d8c8" stroke-width="1.6"/>`).join('')}
        <path d="M -8 -20 q 4 -8 0 -14 M 8 -20 q 4 -8 0 -14" fill="none" stroke="#fff6ec" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
      </g>
      <g transform="translate(104 264) rotate(-8)"><rect x="-15" y="-24" width="30" height="46" rx="5" fill="#d62839" stroke="#33222e" stroke-width="2.4"/><circle cy="-4" r="9" fill="#e8b44a"/><text y="3" text-anchor="middle" font-size="13" font-weight="700" fill="#a11f2e" font-family="Georgia,serif">福</text></g>
      <g transform="translate(384 252) scale(0.5)">
        <circle r="45" fill="#e63946" stroke="#33222e" stroke-width="4"/>
        <circle cx="-20" cy="-8" r="14" fill="#ffffff" stroke="#33222e" stroke-width="3.4"/>
        <circle cx="20" cy="-8" r="14" fill="#ffffff" stroke="#33222e" stroke-width="3.4"/>
        <circle cx="-20" cy="-6" r="6.4" fill="#33222e"/><circle cx="20" cy="-6" r="6.4" fill="#33222e"/>
        <ellipse cy="12" rx="13" ry="9" fill="#f2b544" stroke="#33222e" stroke-width="3"/>
        <path d="M -24 26 Q 0 48 24 26 L 18 40 Q 0 54 -18 40 Z" fill="#a11f2e" stroke="#33222e" stroke-width="3"/>
      </g>
    </svg>`;
  }
  // cafe (level 1)
  const bulbs = Array.from({ length: 9 }, (_, i) => {
    const x = 36 + i * 51; const y = 34 + Math.sin(i / 8 * Math.PI) * 18;
    return `<circle cx="${x}" cy="${y}" r="6" fill="#ffd98a"/><circle cx="${x}" cy="${y}" r="14" fill="#ffd98a" opacity="0.2"/>`;
  }).join('');
  return `<svg viewBox="0 0 480 300" role="img" aria-label="The three cats comfort you in the midnight cafe">
    <rect width="480" height="300" fill="#2c3a3a"/>
    <rect x="168" y="52" width="144" height="128" rx="14" fill="#1d2a4d" stroke="#5d3820" stroke-width="7"/>
    <path d="M 262 82 a 30 30 0 1 0 18 44 a 24 24 0 1 1 -18 -44z" fill="#ffe9a8"/>
    ${stars}
    <path d="M 240 52 v 128 M 168 116 h 144" stroke="#5d3820" stroke-width="6"/>
    <path d="M 20 26 Q 240 74 460 26" fill="none" stroke="#33222e" stroke-width="3"/>
    ${bulbs}
    <circle cx="240" cy="196" r="118" fill="#ffb454" opacity="0.1"/>
    <rect y="252" width="480" height="48" fill="#4a3226"/>
    <ellipse cx="240" cy="274" rx="200" ry="22" fill="#7a3a4a"/>
    <g transform="translate(64 196)">
      <path d="M 0 -34 l 10 22 l 24 3 l -18 16 l 5 24 l -21 -13 l -21 13 l 5 -24 l -18 -16 l 24 -3z" fill="#ffd98a" stroke="#33222e" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="-6" cy="-8" r="3" fill="#33222e"/><circle cx="8" cy="-8" r="3" fill="#33222e"/>
      <path d="M -5 2 q 6 5 12 0" fill="none" stroke="#33222e" stroke-width="2.6" stroke-linecap="round"/>
      <circle r="46" fill="#ffd98a" opacity="0.14"/>
    </g>
    ${cats(false)}${comfort}${mug(240, '#d64545')}
  </svg>`;
}

function finishLevel() {
  if (state.finished) return;
  bumpSession();
  state.finishedAt = performance.now();
  state.popup = null;
  drawPopup();
  state.finished = true;
  state.playing = false;
  stopBgm();
  sfx.win();
  const level = LEVELS[state.levelIndex];
  const secs = elapsedMs() / 1000;
  const starScale = DIFFICULTY[state.difficulty].starScale;
  const [t3, t2] = ([[150, 240], [210, 330], [270, 420]][state.levelIndex] || [180, 300])
    .map((v) => v * starScale);
  let stars = 1;
  if (secs <= t3 && state.mistakes <= 3 && state.hintsUsed === 0) stars = 3;
  else if (secs <= t2 && state.mistakes <= 6) stars = 2;
  const rec = recordFor(level.id);
  let isRecord = false;
  if (challenge) {
    // Challenge runs keep their own best total; normal best/stars untouched.
    challenge.lastMs = Math.round(elapsedMs());
    challenge.totalMs += challenge.lastMs;
  } else {
    isRecord = !rec.bestMs || elapsedMs() < rec.bestMs;
    if (isRecord) rec.bestMs = Math.round(elapsedMs());
    rec.stars = Math.max(rec.stars || 0, stars);
    state.stars[level.id] = rec.stars;
    saveRecords();
  }
  $('win-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('win-title').textContent = state.levelIndex === LEVELS.length - 1 ? t().lastWin : t().winTitle;
  $('win-stats').textContent = `${level.name[lang]} · ${difficultyName()} · ${t().winStats(fmtTime(elapsedMs()), state.mistakes, state.hintsUsed)}`
    + (challenge ? '' : ` · ${t().bestTime(fmtTime(rec.bestMs))}${isRecord ? ` · ${t().newRecord}` : ''}`);
  $('win-cat').textContent = t().winCat;
  $('win-art').innerHTML = victoryArt(level.theme || 'cafe');
  if (challenge) {
    const last = state.levelIndex === LEVELS.length - 1;
    if (last) {
      const best = loadChallengeBest();
      const prev = best[challenge.difficulty];
      const isBest = !prev || challenge.totalMs < prev;
      if (isBest) { best[challenge.difficulty] = challenge.totalMs; saveChallengeBest(best); }
      $('win-title').textContent = INTRO[lang].challengeDone;
      $('win-stats').textContent += ` · ${INTRO[lang].challengeTotal(fmtTime(challenge.totalMs), fmtTime(best[challenge.difficulty]))}${isBest ? ` · ${t().newRecord}` : ''}`;
      $('btn-next').style.display = 'none';
    } else {
      $('btn-next').textContent = INTRO[lang].challengeNext;
      $('btn-next').style.display = '';
    }
    $('btn-again').textContent = t().again;
    $('btn-win-levels').textContent = INTRO[lang].home;
  } else if (fullExp) {
    const last = state.levelIndex === LEVELS.length - 1;
    saveFullExp(state.levelIndex + 1, last);
    if (last) $('win-cat').textContent += INTRO[lang].done;
    $('btn-next').textContent = last ? INTRO[lang].free : INTRO[lang].cont;
    $('btn-next').style.display = '';
  } else {
    $('btn-next').textContent = t().next;
    $('btn-next').style.display = state.levelIndex < LEVELS.length - 1 ? '' : 'none';
  }
  if (!challenge) {
    $('btn-again').textContent = t().again;
    $('btn-win-levels').textContent = t().backLevels;
  }
  later(650, () => { if (state.finished && !state.failed) show('win'); });
}

function useHint() {
  if (!state.playing || state.finished || state.pendingFail) return;
  if (performance.now() < state.hintCooldownUntil) return; // anti-spam
  ensureAudio();
  const level = LEVELS[state.levelIndex];
  const remaining = levelDiffs().filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  if (state.hintsLeft <= 0) { say(t().noHints); return; }
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintCooldownUntil = performance.now() + 600;
  const hintBtn = $('btn-hint');
  hintBtn.classList.add('cooling');
  later(600, () => hintBtn.classList.remove('cooling'));
  // Tiered hints: first press circles the general area of the
  // easiest remaining difference, second press (same target)
  // circles it exactly. Each tier costs one hint.
  const order = { easy: 0, medium: 1, hard: 2 };
  remaining.sort((a, b) => order[a.difficulty] - order[b.difficulty]);
  let diff = remaining[0];
  let stage = 1;
  if (state.hintTarget && state.hintTarget.stage === 1) {
    const again = remaining.find((d) => d.id === state.hintTarget.id);
    if (again) { diff = again; stage = 2; }
  }
  state.hintTarget = stage === 1 ? { id: diff.id, stage: 1 } : null;
  const ringFor = (picId) => {
    const ring = markerEl(diff, stage === 1 ? 'hint-ring hint-area' : 'hint-ring');
    if (stage === 1) {
      const r = Math.max(118, diff.radius * 3.4);
      ring.style.width = `${((r * 2) / W) * 100}%`;
    }
    $(picId).appendChild(ring);
    later(2600, () => ring.remove());
  };
  sfx.hint();
  const where = diff.where || 'main';
  if (diff.needsDark && state.lights) {
    state.lights = false;
    if (state.view !== 'main' || state.popup) { state.popup = null; state.view = 'main'; }
    drawPictures();
    say(t().hintDark);
    for (const id of ['pic-a', 'pic-b']) ringFor(id);
    updateStatus();
    return;
  }
  if (level.explorable && where !== context()) {
    if (where === 'wardrobe' || where === 'drawer' || where === 'bed') {
      if (state.view !== 'main') { state.view = 'main'; drawPictures(); }
      openPopup(where);
    } else {
      state.popup = null;
      if (state.view !== where) state.viewStack.push(state.view);
      state.view = where;
      drawPictures();
    }
    say(t().hintPlace(placeName(where)));
  } else {
    say(t().hintMsg);
  }
  const hintPics = state.popup ? ['pop-a', 'pop-b'] : ['pic-a', 'pic-b'];
  for (const id of hintPics) ringFor(id);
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
let totalSaveTick = 0;
setInterval(() => {
  if (state.playing && !state.finished) {
    if (challenge && challengeRemainingMs() <= 0 && !state.pendingFail) {
      state.pendingFail = true;
      failLevel('timeout');
      return;
    }
    updateStatus();
    if (!document.hidden) {
      records.totalMs += 500;
      totalSaveTick += 1;
      if (totalSaveTick % 10 === 0) saveRecords();
    }
  }
}, 500);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseTimer(true);
  else if (state.playing) pauseTimer(false);
});

// ---------- input: Pointer Events unify mouse / touch / pen ----------
for (const id of ['pic-a', 'pic-b', 'pop-a', 'pop-b']) {
  const pic = $(id);
  pic.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const rect = pic.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // Client -> logical 600x450 via the picture's own box, so page
    // zoom, rotation and any screen size map to the same point.
    const x = ((ev.clientX - rect.left) / rect.width) * W;
    const y = ((ev.clientY - rect.top) / rect.height) * H;
    if (x < 0 || x > W || y < 0 || y > H) return;
    state.cursor = { x, y, visible: state.cursor.visible };
    tapAt(x, y, pic, id.startsWith('pop') ? state.popup : state.view);
  });
}
$('btn-tutorial-skip').addEventListener('click', () => {
  state.tutorialStep = -1;
  markTutorialSeen();
  drawTutorial();
});
$('btn-popup-close').addEventListener('click', closePopup);
$('popup').addEventListener('pointerdown', (ev) => { if (ev.target === $('popup')) closePopup(); });
$('btn-back').addEventListener('click', () => { ensureAudio(); goBack(); });

for (const btn of document.querySelectorAll('.difficulty-btn')) {
  btn.addEventListener('click', () => { ensureAudio(); sfx.click(); setDifficulty(btn.dataset.difficulty); });
}
$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => { ensureAudio(); sfx.click(); if (safeStartLevel(state.levelIndex) && challenge) say(INTRO[lang].challengeGuide(fmtTime(challengeLimitMs()))); });
$('btn-levels').addEventListener('click', () => { ensureAudio(); sfx.click(); challenge = null; fullExp = false; buildLevelCards(); show('levels'); });
// One-tap shortcuts straight into levels 2 and 3 (owner's shortcuts;
// also the reliable entry when a level card sits below the fold in
// an embedded chat webview).
for (const [id, lvl] of [['btn-direct-l2', 1], ['btn-direct-l2-big', 1],
                         ['btn-direct-l3', 2], ['btn-direct-l3-big', 2]]) {
  const btn = $(id);
  if (btn) btn.addEventListener('click', () => { ensureAudio(); sfx.click(); challenge = null; fullExp = false; if (safeStartLevel(lvl)) startBgm(); });
}
$('btn-lang').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  applyLang();
  if (!$('play-view').hidden) { drawPictures(); updateStatus(); }
});
$('btn-sound').addEventListener('click', () => {
  state.muted = !state.muted;
  $('btn-sound').setAttribute('aria-pressed', String(!state.muted));
  $('btn-sound').firstChild.textContent = state.muted ? '🔇 ' : '🔊 ';
  if (state.muted) stopBgm();
  else { ensureAudio(); sfx.click(); startBgm(); }
});
$('btn-next').addEventListener('click', () => {
  if (challenge) {
    if (safeStartLevel(Math.min(state.levelIndex + 1, LEVELS.length - 1))) {
      startBgm();
      say(INTRO[lang].challengeGuide(fmtTime(challengeLimitMs())));
    }
    return;
  }
  if (fullExp && state.levelIndex === LEVELS.length - 1) { fullExp = false; buildLevelCards(); show('levels'); return; }
  if (safeStartLevel(Math.min(state.levelIndex + 1, LEVELS.length - 1))) guideFullExp();
});
$('btn-start-game').addEventListener('click', () => { ensureAudio(); sfx.click(); fullExp = false; challenge = null; buildLevelCards(); show('levels'); });
$('btn-full-exp').addEventListener('click', () => {
  ensureAudio(); sfx.click(); fullExp = true; challenge = null;
  if (safeStartLevel(0)) { startBgm(); guideFullExp(); }
});
$('btn-challenge').addEventListener('click', () => {
  ensureAudio(); sfx.click();
  const picker = $('challenge-picker');
  picker.hidden = !picker.hidden;
});
for (const btn of document.querySelectorAll('.challenge-diff-btn')) {
  btn.addEventListener('click', () => startChallenge(btn.dataset.challengeDiff));
}
$('btn-again').addEventListener('click', () => {
  if (challenge && !state.failed && state.levelIndex === LEVELS.length - 1) {
    challenge.totalMs = 0; // replay the whole challenge run
    if (safeStartLevel(0)) { startBgm(); say(INTRO[lang].challengeGuide(fmtTime(challengeLimitMs()))); }
    return;
  }
  if (challenge && !state.failed && challenge.lastMs) challenge.totalMs -= challenge.lastMs; // replaying a won scene must not double-count
  if (safeStartLevel(state.levelIndex) && challenge) {
    startBgm();
    say(INTRO[lang].challengeGuide(fmtTime(challengeLimitMs())));
  }
});
$('btn-win-levels').addEventListener('click', () => {
  if (challenge) { challenge = null; renderIntro(); show('intro'); return; }
  buildLevelCards(); show('levels');
});

document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'r') { startLevel(state.levelIndex); return; }
  if (key === 'm') { $('btn-sound').click(); return; }
  if (ev.key === 'Escape') { if (state.popup) { closePopup(); return; } challenge = null; fullExp = false; buildLevelCards(); show('levels'); return; }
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
    tapAt(state.cursor.x, state.cursor.y, state.popup ? $('pop-a') : $('pic-a'));
  }
});

// Small read-only handle so automated tests can verify real state
// (it cannot change the game; taps still go through tapAt).
window.__catCafe = {
  state: () => ({
    level: state.levelIndex,
    found: [...state.found],
    remaining: levelDiffs().length - state.found.size,
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    finished: state.finished,
    catPets: state.catPets,
    lastReaction: state.lastReaction,
    lastEncounter: state.lastEncounter,
    view: state.view,
    popup: state.popup,
    lights: state.lights,
    tutorialStep: state.tutorialStep,
    weather: state.weather,
    failed: state.failed,
    hatCat: state.hatCat,
    santa: state.santa ? { ...state.santa } : null,
    kids: state.kids ? { ...state.kids } : null,
    fwLit: state.fwLit,
    fwPhase: state.fwPhase,
    difficulty: state.difficulty,
    maxMistakes: maxMistakesFor(LEVELS[state.levelIndex]),
    block: state.block ? { ...state.block } : null,
    blockCount: state.blockCount,
    snowAmt: { ...state.snowAmt },
    bgmPlaying: Boolean(bgm.timer),
    bgmTrack: bgm.track,
    catTime: { ...state.catTime },
    elapsedMs: Math.round(elapsedMs()),
    challenge: challenge ? { ...challenge, remainingMs: Math.round(challengeRemainingMs()) } : null,
  }),
  diffs: () => levelDiffs().map((d) => ({ ...d })),
  lampHintDone: () => state.lampHintDone,
  reactionWeights: () => JSON.parse(JSON.stringify(REACTION_WEIGHTS)),
  cats: () => (LEVELS[state.levelIndex].explorable
    ? state.catPos.map((c) => ({ ...c, frozen: performance.now() < (state.catFrozenUntil[c.id] || 0) }))
    : LEVELS[state.levelIndex].cats.map((c) => ({ ...c }))),
  ...(DEBUG ? {
    seekCat: (id, tSec) => { state.catTime[id] = tSec; state.prevCatState[id] = null; applyCatPositions(); },
    forceSanta: (where, x, y) => spawnSanta({ where, x, y }),
    forceKids: () => { state.kidsNextAt = 0; maybeKids(performance.now()); },
    forceEncounter: (kind) => maybeEncounter(performance.now(), kind),
    forceBlock: () => startBlock(true),
    forceCatHint: (id = 'ginger') => { state.catHintAt = performance.now(); (state.catHintUntil ||= {})[id] = performance.now() + 1800; applyCatPositions(); return true; },
    setDifficulty: (d) => { setDifficulty(d); startLevel(state.levelIndex); },
    setWeather: (w) => { state.weather = w; drawPictures(); updateStatus(); },
    setSnow: (id, amt) => { state.snowAmt[id] = amt; applyCatPositions(); },
    gotoView: (v) => { state.popup = null; state.view = v; drawPictures(); },
    openPopup: (k) => openPopup(k),
    failArt: (theme) => failArt(theme),
    startChallenge: (d) => startChallenge(d),
    forceChallengeTimeout: () => { if (challenge) { state.startedAt -= challengeLimitMs() + 1000; } },
  } : {}),
};

// Boot: playable scene first, chrome second. Any single failure leaves
// a game on screen instead of two blank panels.
const startParam = Number(params.get('level') ?? window.__CATCAFE_BOOT_LEVEL);
const bootLevel = Number.isInteger(startParam) && startParam >= 0 && startParam < LEVELS.length ? startParam : 0;
try {
  startLevel(bootLevel);
} catch (err) {
  console.error('[cat-cafe] boot failed, rendering static scene', err);
  try {
    $('pic-a').innerHTML = renderScene(LEVELS[bootLevel], 'A');
    $('pic-b').innerHTML = renderScene(LEVELS[bootLevel], 'B');
    show('play');
  } catch (err2) { console.error('[cat-cafe] static fallback failed', err2); }
}
try { applyLang(); } catch (err) { console.error('[cat-cafe] applyLang failed', err); }
try {
  if (params.has('levels')) { buildLevelCards(); show('levels'); }
  else if (!params.has('level')) { renderIntro(); show('intro'); }
} catch (err) { console.error('[cat-cafe] level list failed', err); }
