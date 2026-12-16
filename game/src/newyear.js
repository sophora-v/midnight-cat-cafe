// Level 3 — Spring Festival （春节）, Chinese festival theme (the
// owner's timeline: café night -> Christmas Eve -> Spring Festival).
// Living room (sofa, tangyuan on the tea table, couplets, a pair of
// red lanterns) -> Chinese street (grey brick, red doors, lantern
// strings, stalls, a full moon, children playing in pairs) -> stage
// (two lion dancers) plus a bedroom. Wardrobe / drawer / under-bed
// close-ups become the festival goods cabinet, the red-packet drawer
// and under the sofa. Red packets scatter at game start and never
// respawn.
// Top-level names carry an n- prefix: the trial bundle concatenates
// every module into one classic script, so names must not collide.

import { gingerCat, greyCat, blackCat } from './cats.js';

const NSO = '#33222e';
const NRED = '#c92a2a';
const NGOLD = '#f2b544';

function nGlowDefs(uid) {
  const g = (name, col, a) => `<radialGradient id="${name}${uid}">
      <stop offset="0" stop-color="${col}" stop-opacity="${a}"/>
      <stop offset="0.45" stop-color="${col}" stop-opacity="${a * 0.45}"/>
      <stop offset="1" stop-color="${col}" stop-opacity="0"/>
    </radialGradient>`;
  return g('nWarm', '#ffb454', 0.55) + g('nLantern', '#ff9a3d', 0.8)
    + g('nMoon', '#ffe9a8', 0.45) + g('nSwitch', '#ffd98a', 0.75);
}
const nGlow = (uid, name, x, y, r, cls = '') =>
  `<circle class="soft-glow ${cls}" cx="${x}" cy="${y}" r="${r}" fill="url(#${name}${uid})"/>`;

function nLantern(x, y, s = 1, lit = true, uid = '', ch = '福') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="n-lantern-sway">
    ${lit ? nGlow(uid, 'nLantern', 0, 0, 46) : ''}
    <line x1="0" y1="-52" x2="0" y2="-24" stroke="#5d3820" stroke-width="3"/>
    <rect x="-13" y="-27" width="26" height="7" rx="3" fill="${NGOLD}" stroke="${NSO}" stroke-width="2"/>
    <ellipse cx="0" cy="0" rx="27" ry="24" fill="${lit ? '#e63946' : '#8a4a4a'}" stroke="${NSO}" stroke-width="2.8"/>
    <path d="M -27 0 h 54 M -19 -19 q 19 9 38 0 M -19 19 q 19 -9 38 0" fill="none" stroke="#a11f2e" stroke-width="2"/>
    <ellipse cx="0" cy="0" rx="11" ry="24" fill="none" stroke="#a11f2e" stroke-width="2"/>
    <text x="0" y="8" text-anchor="middle" font-size="21" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">${ch}</text>
    <rect x="-13" y="21" width="26" height="7" rx="3" fill="${NGOLD}" stroke="${NSO}" stroke-width="2"/>
    <path d="M -7 28 v 20 M 0 28 v 26 M 7 28 v 20" stroke="#e63946" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="0" cy="58" r="4" fill="${NGOLD}"/>
  </g></g>`;
}
function nFuDiamond(x, y, s = 1, col = '#ffe9a8', rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <rect x="-26" y="-26" width="52" height="52" rx="6" transform="rotate(45)" fill="${NRED}" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="-20" y="-20" width="40" height="40" rx="4" transform="rotate(45)" fill="none" stroke="${NGOLD}" stroke-width="2.2"/>
    <text x="0" y="11" text-anchor="middle" font-size="30" font-weight="700" fill="${col}" font-family="Georgia,serif">福</text>
  </g>`;
}
function nCouplet(x, y, text, rot = 0) {
  const chars = [...text].map((c, i) =>
    `<text x="0" y="${-58 + i * 34}" text-anchor="middle" font-size="27" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">${c}</text>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="-19" y="-92" width="38" height="184" rx="5" fill="${NRED}" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="-14" y="-87" width="28" height="174" rx="3" fill="none" stroke="${NGOLD}" stroke-width="1.8"/>
    ${chars}</g>`;
}
function nPacket(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <rect x="-17" y="-26" width="34" height="52" rx="5" fill="#d62839" stroke="${NSO}" stroke-width="2.6"/>
    <path d="M -17 -14 q 17 12 34 0" fill="none" stroke="${NGOLD}" stroke-width="2.6"/>
    <circle cx="0" cy="4" r="11" fill="none" stroke="${NGOLD}" stroke-width="2.4"/>
    <text x="0" y="10" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">福</text>
  </g>`;
}
function nTangyuan(x, y, n = 5, s = 1) {
  const pos = [[-22, -6], [0, -11], [22, -6], [-11, 3], [12, 3]];
  let balls = '';
  for (let i = 0; i < n; i++) {
    balls += `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="10.5" fill="#fff8ec" stroke="${NSO}" stroke-width="2.2"/>
      <circle cx="${pos[i][0] - 3}" cy="${pos[i][1] - 3}" r="2.6" fill="#ffffff"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="steam" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round">
      <path d="M -14 -26 q -6 -12 0 -22"/><path d="M 12 -28 q 6 -12 0 -22"/></g>
    <path d="M -42 -8 h 84 q -6 30 -42 30 q -36 0 -42 -30z" fill="#2e7d8f" stroke="${NSO}" stroke-width="2.8"/>
    <ellipse cx="0" cy="-8" rx="42" ry="9" fill="#bfe3ea" stroke="${NSO}" stroke-width="2.4"/>
    ${balls}
    <path d="M 30 -20 l 26 -18 M 38 -14 l 24 -12" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}
function nCrackerString(x, y, n = 7, s = 1) {
  let s2 = `<line x1="${x}" y1="${y - 64 * s}" x2="${x}" y2="${y + n * 17 * s}" stroke="#5d3820" stroke-width="2.6"/>`;
  for (let i = 0; i < n; i++) {
    const cy = y + i * 17 * s;
    s2 += `<g transform="translate(${x} ${cy}) rotate(${i % 2 ? 16 : -16}) scale(${s})">
      <rect x="-7" y="-11" width="14" height="22" rx="4" fill="#d62839" stroke="${NSO}" stroke-width="2"/>
      <rect x="-7" y="-3" width="14" height="5" fill="${NGOLD}"/></g>`;
  }
  return s2;
}
function nTanghulu(x, y, n = 4) {
  let s = `<line x1="${x}" y1="${y + 54}" x2="${x}" y2="${y - 52}" stroke="#8a5a33" stroke-width="3.4"/>`;
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${x}" cy="${y - 40 + i * 24}" r="11" fill="#d62839" stroke="${NSO}" stroke-width="2.4"/>
      <circle cx="${x - 4}" cy="${y - 44 + i * 24}" r="3" fill="#ffb3c4"/>`;
  }
  return s;
}
function nKid(x, y, s, coat, flip, lanternKid) {
  return `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})">
    <ellipse cx="0" cy="2" rx="24" ry="5" fill="#1c2438" opacity="0.35"/>
    <path d="M -8 -34 l -6 32 M 9 -34 l 12 30" stroke="#3a4a6b" stroke-width="11" stroke-linecap="round"/>
    <ellipse cx="-15" cy="0" rx="9" ry="5" fill="#33222e"/><ellipse cx="23" cy="-2" rx="9" ry="5" fill="#33222e"/>
    <path d="M -17 -78 q 17 -12 34 0 l 5 46 q -22 9 -44 0 z" fill="${coat}" stroke="${NSO}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 0 -84 v 48" stroke="${NGOLD}" stroke-width="4"/>
    <circle cx="0" cy="-58" r="4" fill="${NGOLD}"/><circle cx="0" cy="-44" r="4" fill="${NGOLD}"/>
    <path class="kid-arm" d="M 16 -72 q 22 -10 28 -28" fill="none" stroke="${coat}" stroke-width="11" stroke-linecap="round"/>
    <path d="M -16 -72 q -20 6 -24 24" fill="none" stroke="${coat}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="45" cy="-101" r="7" fill="#ffd9b8" stroke="${NSO}" stroke-width="2.2"/>
    <circle cx="-41" cy="-46" r="7" fill="#ffd9b8" stroke="${NSO}" stroke-width="2.2"/>
    <circle cx="0" cy="-98" r="19" fill="#ffd9b8" stroke="${NSO}" stroke-width="2.8"/>
    <path d="M -19 -104 q 4 -18 19 -18 q 16 0 19 18 q -19 -9 -38 0z" fill="#33222e"/>
    <circle cx="-17" cy="-116" r="7" fill="#33222e"/><circle cx="17" cy="-116" r="7" fill="#33222e"/>
    <circle cx="-17" cy="-116" r="3.4" fill="#e63946"/><circle cx="17" cy="-116" r="3.4" fill="#e63946"/>
    <circle cx="-7" cy="-98" r="2.6" fill="#33222e"/><circle cx="7" cy="-98" r="2.6" fill="#33222e"/>
    <path d="M -6 -88 q 6 6 12 0" fill="none" stroke="#33222e" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="-13" cy="-90" rx="5" ry="3.4" fill="#ff9db0"/><ellipse cx="13" cy="-90" rx="5" ry="3.4" fill="#ff9db0"/>
    ${lanternKid ? `<line x1="45" y1="-101" x2="58" y2="-78" stroke="#5d3820" stroke-width="3"/>${nLantern(58, -58, 0.52, true, '', '春')}` : ''}
  </g>`;
}
function nKids(opts) {
  const k = opts.kids;
  if (!k || k.phase === 'gone') return '';
  return `<g class="ny-kids" data-kids="1" transform="translate(${k.x} ${k.y})">
    <g class="kid-bob">${nKid(0, 0, 0.82, '#d62839', k.dir || 1, true)}</g>
    <g class="kid-bob" style="animation-delay:0.18s">${nKid((k.dir || 1) * 86, 0, 0.78, '#e8b44a', k.dir || 1, false)}</g>
  </g>`;
}
// Lion-dance performer (舞狮): big lion head held high — round eyes
// with blinking lids, mirror disc, horn, fur mane, jaw that opens and
// closes over a beard — over a scalloped cape body, with the
// performer's red trouser legs and shoes dancing underneath.
// capeCol is the cape trim (a difference recolours it); lettuce adds
// the traditional 采青 greens bundle at the lion's chest.
function nLionDancer(x, y, s, capeCol, lettuce, flip, cls) {
  const mane = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    mane.push(`<circle cx="${(Math.cos(a) * 44).toFixed(1)}" cy="${(Math.sin(a) * 42).toFixed(1)}" r="13" fill="${i % 2 ? '#f2b544' : '#fff6ec'}" stroke="${NSO}" stroke-width="2.4"/>`);
  }
  const scallops = [0, 1, 2].map((row) => {
    const yy = -66 - row * 22;
    const w = 46 - row * 7;
    const bumps = [];
    for (let i = 0; i < 5; i++) {
      bumps.push(`<circle cx="${(-w + (i * w) / 2).toFixed(1)}" cy="${yy}" r="13" fill="${row % 2 ? '#fff6ec' : capeCol}" stroke="${NSO}" stroke-width="2.4"/>`);
    }
    return bumps.join('');
  }).join('');
  return `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})"><g class="${cls}">
    <ellipse cx="0" cy="4" rx="46" ry="8" fill="#4a1420" opacity="0.4"/>
    <!-- performer's legs mid-step -->
    <path d="M -14 -58 L -26 -14" stroke="#c92a2a" stroke-width="17" stroke-linecap="round"/>
    <path d="M 14 -58 L 30 -26 L 24 -8" fill="none" stroke="#a11f2e" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -26 -22 h 15 M 22 -34 l 13 6" stroke="#fff6ec" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="-30" cy="-4" rx="14" ry="7" fill="#33222e"/>
    <ellipse cx="28" cy="-3" rx="14" ry="7" fill="#33222e"/>
    <path d="M -40 -8 h 20 M 18 -7 h 20" stroke="#fff6ec" stroke-width="3.4"/>
    <!-- scalloped cape body -->
    <path d="M -48 -52 Q 0 -38 48 -52 L 38 -128 Q 0 -142 -38 -128 Z" fill="#d62839" stroke="${NSO}" stroke-width="3" stroke-linejoin="round"/>
    ${scallops}
    <path d="M 0 -52 V -134" stroke="${NGOLD}" stroke-width="4"/>
    <!-- arms up holding the head -->
    <path d="M -34 -118 Q -52 -146 -40 -168" fill="none" stroke="#c92a2a" stroke-width="15" stroke-linecap="round"/>
    <path d="M 34 -118 Q 52 -146 40 -168" fill="none" stroke="#c92a2a" stroke-width="15" stroke-linecap="round"/>
    <circle cx="-40" cy="-170" r="8" fill="#ffd9b8" stroke="${NSO}" stroke-width="2.2"/>
    <circle cx="40" cy="-170" r="8" fill="#ffd9b8" stroke="${NSO}" stroke-width="2.2"/>
    ${lettuce ? `<g transform="translate(0 -96)">
      <circle cx="-13" cy="2" r="13" fill="#7ac74f" stroke="${NSO}" stroke-width="2.4"/>
      <circle cx="13" cy="2" r="13" fill="#5cab3f" stroke="${NSO}" stroke-width="2.4"/>
      <circle cx="0" cy="-9" r="14" fill="#9be15d" stroke="${NSO}" stroke-width="2.4"/>
      <path d="M 0 -20 q 3 -12 12 -15" fill="none" stroke="#3f7a2a" stroke-width="3.6" stroke-linecap="round"/>
      <rect x="-5" y="8" width="10" height="16" rx="4" fill="#e8f5d0" stroke="${NSO}" stroke-width="2.2"/>
    </g>` : ''}
    <!-- lion head -->
    <g transform="translate(0 -178)"><g class="lion-head">
      ${mane.join('')}
      <circle r="45" fill="#e63946" stroke="${NSO}" stroke-width="3.2"/>
      <path d="M -45 6 A 45 45 0 0 0 45 6 L 45 20 A 45 45 0 0 1 -45 20 Z" fill="#fff6ec"/>
      <circle cx="-38" cy="-34" r="12" fill="#f2b544" stroke="${NSO}" stroke-width="2.6"/>
      <circle cx="38" cy="-34" r="12" fill="#f2b544" stroke="${NSO}" stroke-width="2.6"/>
      <circle cx="-38" cy="-34" r="5.4" fill="#c92a2a"/><circle cx="38" cy="-34" r="5.4" fill="#c92a2a"/>
      <path d="M 0 -58 q 7 -16 0 -26 q -7 10 0 26z" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.6"/>
      <circle cx="0" cy="-40" r="13" fill="#cfe8f2" stroke="${NGOLD}" stroke-width="4"/>
      <circle cx="-4" cy="-45" r="4" fill="#ffffff"/>
      <path d="M -30 -26 q 10 -9 20 -2 M 10 -28 q 10 -7 20 2" fill="none" stroke="#33222e" stroke-width="5" stroke-linecap="round"/>
      <g>
        <circle cx="-20" cy="-8" r="14" fill="#ffffff" stroke="${NSO}" stroke-width="2.8"/>
        <circle cx="20" cy="-8" r="14" fill="#ffffff" stroke="${NSO}" stroke-width="2.8"/>
        <circle cx="-20" cy="-6" r="6.4" fill="#33222e"/><circle cx="20" cy="-6" r="6.4" fill="#33222e"/>
        <circle cx="-22" cy="-9" r="2.2" fill="#ffffff"/><circle cx="18" cy="-9" r="2.2" fill="#ffffff"/>
        <path class="lion-lid" d="M -34 -12 A 14 14 0 0 1 -6 -12 L -6 -16 A 14 14 0 0 0 -34 -16 Z" fill="#e63946"/>
        <path class="lion-lid" d="M 6 -12 A 14 14 0 0 1 34 -12 L 34 -16 A 14 14 0 0 0 6 -16 Z" fill="#e63946"/>
      </g>
      <ellipse cx="0" cy="10" rx="13" ry="9" fill="#f2b544" stroke="${NSO}" stroke-width="2.6"/>
      <circle cx="-5" cy="10" r="2.6" fill="#a11f2e"/><circle cx="5" cy="10" r="2.6" fill="#a11f2e"/>
      <ellipse cx="-32" cy="14" rx="8" ry="5.4" fill="#ff9db0"/><ellipse cx="32" cy="14" rx="8" ry="5.4" fill="#ff9db0"/>
      <path d="M -24 24 h 48 v 7 h -48z" fill="#ffffff" stroke="${NSO}" stroke-width="2.2"/>
      <path d="M -12 24 v 7 M 0 24 v 7 M 12 24 v 7" stroke="#c9b896" stroke-width="2"/>
      <g class="lion-jaw">
        <path d="M -26 32 Q 0 58 26 32 L 20 46 Q 0 62 -20 46 Z" fill="#a11f2e" stroke="${NSO}" stroke-width="2.6"/>
        <path d="M -14 44 q 2 16 -3 24 M 0 48 v 22 M 14 44 q -2 16 3 24" fill="none" stroke="#fff6ec" stroke-width="6" stroke-linecap="round"/>
      </g>
    </g></g>
  </g></g>`;
}
function nPackets(opts, where) {
  if (!opts.gifts) return '';
  return opts.gifts.filter((g) => g.where === where && !g.opened)
    .map((g) => `<g class="gift-box" data-gift="${g.id}" transform="translate(${g.x} ${g.y})">${nPacket(0, -16, 0.95, (g.x % 17) - 8)}</g>`).join('');
}
const nCats = () => `${gingerCat(false)}${greyCat(false)}${blackCat(false)}`;
// Gentle Spring Festival snow: light flakes outdoors, a few seen through
// the windows indoors. Same in A and B, never a difference.
function nSnow(opts, n, seed, box = [5, 0, 590, 430]) {
  const weather = (opts && opts.weather) || 'light';
  if (weather === 'clear') return '';
  if (weather === 'heavy') n = Math.round(n * 2.2);
  const [x0, y0, w, h] = box;
  let s = '<g class="snowfall" fill="#ffffff" pointer-events="none">';
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 67 + seed * 31) % w);
    const y = y0 + ((i * 43 + seed * 17) % h);
    s += `<circle class="snowflake" cx="${x}" cy="${y}" r="${1.5 + (i % 3) * 0.8}" opacity="${0.4 + (i % 4) * 0.12}" style="animation-delay:${(i * 0.53).toFixed(2)}s;animation-duration:${(5.5 + (i % 5)).toFixed(1)}s"/>`;
  }
  return s + '</g>' + (weather === 'heavy' && w > 300
    ? '<rect width="600" height="450" fill="#dfe9f7" opacity="0.08" pointer-events="none"/>' : '');
}
const nDark = (opts) => (opts.lights === false
  ? '<rect width="600" height="450" fill="#141c38" opacity="0.52" pointer-events="none"/>' : '');

// Click zones. View ids are shared with level 2's map graph:
// main = living room, yard = street, square = stage, shop = bedroom.
export const NY_ZONES = {
  main: [
    { id: 'door', x: 60, y: 300, r: 62, box: [60, 290, 86, 226, 14] },
    { id: 'toShop', x: 392, y: 272, r: 54, box: [392, 280, 78, 182, 39] },
    { id: 'wardrobe', x: 535, y: 285, r: 60, box: [535, 290, 106, 192, 14] },
    { id: 'drawer', x: 430, y: 368, r: 44, box: [430, 378, 114, 74, 12] },
    { id: 'bed', x: 205, y: 374, r: 62, box: [196, 376, 224, 76, 20] },
    { id: 'switch', x: 468, y: 172, r: 30, box: [468, 172, 36, 46, 9] },
  ],
  yard: [
    { id: 'door', x: 70, y: 300, r: 60, box: [70, 304, 94, 198, 14] },
    { id: 'toSquare', x: 532, y: 300, r: 58, box: [532, 304, 106, 198, 20] },
    { id: 'cracker', x: 300, y: 392, r: 44, box: [300, 354, 74, 118, 18] },
  ],
  square: [
    { id: 'toStreet', x: 58, y: 372, r: 56, box: [58, 374, 86, 106, 16] },
    { id: 'drum', x: 120, y: 352, r: 34, box: [120, 352, 94, 94, 47] },
    { id: 'lion', x: 238, y: 272, r: 52 },
    { id: 'lion', x: 362, y: 272, r: 52 },
    { id: 'cracker', x: 548, y: 404, r: 42, box: [548, 400, 60, 84, 16] },
  ],
  shop: [
    { id: 'toStreet', x: 572, y: 300, r: 56, box: [572, 300, 46, 198, 14] },
    { id: 'wardrobe', x: 500, y: 215, r: 56, box: [500, 248, 96, 196, 14] },
    { id: 'drawer', x: 392, y: 352, r: 44, box: [392, 366, 130, 78, 12] },
    { id: 'bed', x: 185, y: 368, r: 64, box: [185, 372, 270, 84, 18] },
  ],
  wardrobe: [], drawer: [], bed: [],
};

// ================= living room (main) =================
export function renderNyMain(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `nm${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const lanternLit = lights || !D('lanternlit');
  let oranges = '';
  const orangePos = [[482, 318], [502, 300], [522, 322], [492, 342], [514, 344], [502, 326]];
  for (let i = 0; i < (D('kumquat') ? 4 : 6); i++) {
    oranges += `<circle cx="${orangePos[i][0]}" cy="${orangePos[i][1]}" r="9" fill="#ff9a3d" stroke="${NSO}" stroke-width="2.2"/>`;
  }
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Spring Festival living room ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>${nGlowDefs(uid)}
    <linearGradient id="nWall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7e3c2"/><stop offset="1" stop-color="#eecfa4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#nWall${uid})"/>
  <rect y="386" width="600" height="64" fill="#9c6a42"/>
  ${[0, 1, 2, 3].map((i) => `<line x1="0" y1="${402 + i * 16}" x2="600" y2="${402 + i * 16}" stroke="#7d5230" stroke-width="3"/>`).join('')}
  <ellipse cx="300" cy="424" rx="190" ry="24" fill="${D('rug') ? '#2e7d8f' : '#b83a3a'}" stroke="${NSO}" stroke-width="2.6"/>
  <ellipse cx="300" cy="424" rx="150" ry="16" fill="none" stroke="${NGOLD}" stroke-width="3" stroke-dasharray="10 8"/>

  <!-- street door with couplets (left) -->
  <g>
    <rect x="18" y="150" width="86" height="238" rx="8" fill="#8a2f2f" stroke="${NSO}" stroke-width="3.2"/>
    <rect x="30" y="166" width="62" height="92" rx="6" fill="#a83a3a" stroke="${NGOLD}" stroke-width="2.4"/>
    <rect x="30" y="272" width="62" height="92" rx="6" fill="#a83a3a" stroke="${NGOLD}" stroke-width="2.4"/>
    <circle cx="88" cy="282" r="7" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.2"/>
    ${nFuDiamond(61, 212, 0.72)}
  </g>
  ${nCouplet(126, 238, '迎春接福', D('couplet') ? 7 : 0)}

  <!-- wall calendar + scroll painting -->
  ${D('calendar') ? '' : `<g transform="translate(168 104)">
    <rect x="-30" y="-40" width="60" height="80" rx="6" fill="#fff6ec" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="-30" y="-40" width="60" height="24" rx="6" fill="#d62839"/>
    <text x="0" y="-22" text-anchor="middle" font-size="17" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">春节</text>
    <text x="0" y="24" text-anchor="middle" font-size="27" font-weight="700" fill="#c92a2a" font-family="Georgia,serif">初一</text>
  </g>`}
  <g transform="translate(300 148) scale(0.88)">
    <rect x="-58" y="-52" width="116" height="104" rx="8" fill="#fff6ec" stroke="#8a5a33" stroke-width="5"/>
    <circle cx="26" cy="-24" r="15" fill="#ffd98a"/>
    <path d="M -48 34 Q -18 -6 8 22 Q 30 2 48 30 V 44 H -48 Z" fill="#7fae8e"/>
    <path d="M -34 18 q 6 -22 20 -26 M -20 14 q 2 -16 14 -22" fill="none" stroke="#5d3820" stroke-width="4" stroke-linecap="round"/>
    ${[[-22, -12], [-8, -20], [2, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ff9db0" stroke="${NSO}" stroke-width="1.8"/>`).join('')}
  </g>
  ${nFuDiamond(300, 168, 0.001, D('fu') ? '#3ec6b8' : '#ffe9a8')}
  <g transform="translate(218 198)">${nFuDiamond(0, 0, 0.56, D('fu') ? '#3ec6b8' : '#ffe9a8')}</g>

  <!-- the pair of red lanterns: fixed dark difference -->
  ${nLantern(238, 76, 0.82, lanternLit, uid, '福')}
  ${nLantern(362, 76, 0.82, lanternLit, uid, '春')}

  <!-- round window with the full moon -->
  <g>
    <circle cx="455" cy="104" r="46" fill="#5d3820"/>
    <circle cx="455" cy="104" r="39" fill="#1d2c52"/>
    ${nGlow(uid, 'nMoon', 466, 92, 40)}
    <circle cx="466" cy="92" r="${D('moonwin') ? 13 : 19}" fill="#fff3b0"/>
    <path d="M 416 104 h 78 M 455 65 v 78" stroke="#5d3820" stroke-width="5"/>
    <circle cx="455" cy="104" r="46" fill="none" stroke="${NGOLD}" stroke-width="3"/>
  </g>

  <!-- bedroom doorway (centre right) -->
  <g>
    <path d="M 356 388 V 216 a 36 36 0 0 1 72 0 V 388 Z" fill="#6e4525" stroke="${NSO}" stroke-width="3"/>
    <path d="M 366 388 V 222 a 26 26 0 0 1 52 0 V 388 Z" fill="#3a2a44"/>
    <circle cx="392" cy="252" r="15" fill="#fff3b0" opacity="0.9"/>
    <rect x="372" y="318" width="40" height="34" rx="6" fill="#b83a3a"/>
    <path d="M 356 216 q 36 -22 72 0" fill="none" stroke="${NRED}" stroke-width="9"/>
    ${nLantern(392, 196, 0.5, lights, uid, '安')}
  </g>

  <!-- festival goods cabinet (right) + kumquat tree -->
  <g>
    <rect x="492" y="196" width="92" height="192" rx="10" fill="#7a4a2b" stroke="${NSO}" stroke-width="3.2"/>
    <rect x="502" y="210" width="72" height="74" rx="7" fill="#96683d" stroke="${NGOLD}" stroke-width="2.2"/>
    <rect x="502" y="296" width="72" height="78" rx="7" fill="#96683d" stroke="${NGOLD}" stroke-width="2.2"/>
    <circle cx="538" cy="248" r="17" fill="none" stroke="${NGOLD}" stroke-width="3"/>
    <text x="538" y="256" text-anchor="middle" font-size="19" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">福</text>
    <circle cx="528" cy="334" r="6" fill="${NGOLD}"/><circle cx="548" cy="334" r="6" fill="${NGOLD}"/>
  </g>
  <g>
    <path d="M 478 388 h 48 l -7 -34 h -34 z" fill="#b83a3a" stroke="${NSO}" stroke-width="2.6"/>
    <path d="M 502 354 q -4 -34 -22 -48 M 502 354 q 2 -38 14 -56 M 502 354 q 14 -28 30 -36" fill="none" stroke="#3f7a4a" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="486" cy="310" rx="19" ry="15" fill="#4c9a5f"/><ellipse cx="516" cy="304" rx="20" ry="16" fill="#4c9a5f"/>
    <ellipse cx="502" cy="290" rx="19" ry="15" fill="#5cab72"/>
    ${oranges}
  </g>

  <!-- sofa + tea table with tangyuan -->
  <g>
    <rect x="104" y="282" width="204" height="76" rx="24" fill="#a83a4a" stroke="${NSO}" stroke-width="3.2"/>
    <rect x="92" y="318" width="228" height="58" rx="22" fill="#c24a5a" stroke="${NSO}" stroke-width="3.2"/>
    <rect x="126" y="296" width="70" height="52" rx="14" fill="#d96a76"/>
    <rect x="212" y="296" width="70" height="52" rx="14" fill="#d96a76"/>
    <rect x="138" y="300" width="46" height="42" rx="11" fill="${D('cushion') ? '#3ec6b8' : '#f2b544'}" stroke="${NSO}" stroke-width="2.6" transform="rotate(-6 161 321)"/>
    <text x="161" y="330" text-anchor="middle" font-size="21" font-weight="700" fill="#a11f2e" font-family="Georgia,serif" transform="rotate(-6 161 321)">福</text>
    <rect x="226" y="300" width="46" height="42" rx="11" fill="#2e7d8f" stroke="${NSO}" stroke-width="2.6" transform="rotate(6 249 321)"/>
  </g>
  <g>
    <ellipse cx="252" cy="392" rx="104" ry="17" fill="#6e4525" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="170" y="392" width="14" height="34" fill="#5d3820"/><rect x="320" y="392" width="14" height="34" fill="#5d3820"/>
  </g>
  ${nTangyuan(196, 368, D('tangyuan') ? 3 : 5, 0.88)}
  <g transform="translate(268 354)">
    <ellipse cx="0" cy="16" rx="24" ry="15" fill="#c94f4f" stroke="${NSO}" stroke-width="2.6"/>
    <path d="M -22 10 q -16 -2 -18 10 q 9 5 17 1 M 22 8 q 14 -8 16 3 q -7 7 -16 3" fill="none" stroke="#c94f4f" stroke-width="6"/>
    <circle cx="0" cy="0" r="6" fill="${NGOLD}"/>
    ${D('teapot') ? '' : '<path d="M -14 6 q 14 -7 28 0" fill="none" stroke="#ffe9a8" stroke-width="3.4"/>'}
  </g>
  ${D('candytray') ? '' : `<g transform="translate(324 376) scale(0.88)">
    <path d="M -34 0 h 68 l -9 18 h -50 z" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.6"/>
    ${[[-20, -8], [0, -13], [20, -8]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${['#ff7a7a', '#7ae0a3', '#ff9dd2'][i]}" stroke="${NSO}" stroke-width="2.2"/>`).join('')}
  </g>`}

  <!-- TV console under the painting -->
  <g>
    <rect x="238" y="238" width="124" height="14" rx="5" fill="#6e4525"/>
    <rect x="252" y="196" width="96" height="46" rx="7" fill="#22303c" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="259" y="203" width="82" height="32" rx="4" fill="#7ab8d9"/>
    <circle cx="322" cy="213" r="8" fill="#fff3b0"/>
    <path d="M 259 235 Q 284 214 306 228 Q 326 214 341 226 V 235 Z" fill="#3f7a5a"/>
    ${D('tvcat') ? `<g transform="translate(282 224) scale(0.34)">
      <ellipse cx="0" cy="10" rx="24" ry="18" fill="#33222e"/><circle cx="0" cy="-14" r="16" fill="#33222e"/>
      <path d="M -14 -24 l 3 -13 l 10 8 M 14 -24 l -3 -13 l -10 8" fill="#33222e"/>
      <circle cx="-6" cy="-15" r="2.6" fill="#ffd166"/><circle cx="6" cy="-15" r="2.6" fill="#ffd166"/></g>` : ''}
  </g>

  <!-- red-packet drawer cabinet -->
  <g>
    <rect x="386" y="332" width="88" height="56" rx="9" fill="#7a4a2b" stroke="${NSO}" stroke-width="3"/>
    <rect x="396" y="342" width="68" height="20" rx="5" fill="#96683d" stroke="${NGOLD}" stroke-width="2"/>
    <circle cx="430" cy="352" r="5" fill="${NGOLD}"/>
    ${nPacket(412, 322, 0.62, -10)}${nPacket(448, 320, 0.62, 9)}
  </g>

  ${nSnow(opts, 12, 3, [428, 54, 78, 78])}
  ${nPackets(opts, 'main')}
  ${nDark(opts)}
  <!-- light switch with breathing glow -->
  <g>
    <circle class="switch-glow${lights ? '' : ' switch-glow-dark'}" cx="468" cy="172" r="34" fill="url(#nSwitch${uid})"/>
    <rect x="455" y="156" width="26" height="34" rx="7" fill="#fff6ec" stroke="${NSO}" stroke-width="2.6"/>
    <rect x="462" y="${lights ? 162 : 172}" width="12" height="12" rx="4" fill="${lights ? NGOLD : '#8a7a68'}"/>
  </g>
  ${nCats()}
</svg>`;
}

// ================= bedroom (shop view id) =================
export function renderNyBedroom(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `nb${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let tassels = '';
  for (let i = 0; i < (D('curtain') ? 4 : 7); i++) {
    tassels += `<circle cx="${196 + i * 13}" cy="196" r="4.4" fill="${NGOLD}"/>`;
  }
  const clockHand = D('alarmclock') ? 130 : 55;
  const hx = 360 + Math.sin(clockHand * Math.PI / 180) * 13;
  const hy = 285 - Math.cos(clockHand * Math.PI / 180) * 13;
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Spring Festival bedroom ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>${nGlowDefs(uid)}
    <linearGradient id="nBedWall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f3dcc0"/><stop offset="1" stop-color="#e6c39c"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#nBedWall${uid})"/>
  <rect y="390" width="600" height="60" fill="#9c6a42"/>
  <ellipse cx="280" cy="426" rx="180" ry="22" fill="#a83a4a" stroke="${NSO}" stroke-width="2.6"/>
  <ellipse cx="280" cy="426" rx="140" ry="15" fill="none" stroke="${NGOLD}" stroke-width="3" stroke-dasharray="10 8"/>

  <!-- window, full moon, red curtains -->
  <g>
    <rect x="196" y="52" width="208" height="150" rx="12" fill="#5d3820"/>
    <rect x="208" y="64" width="184" height="126" rx="8" fill="#1d2c52"/>
    ${nGlow(uid, 'nMoon', 300, 104, 58)}
    <circle cx="300" cy="104" r="${D('bedmoon') ? 22 : 34}" fill="#fff3b0"/>
    <circle cx="288" cy="94" r="6" fill="#e8d98f"/><circle cx="312" cy="116" r="4.6" fill="#e8d98f"/>
    ${[[232, 84], [258, 150], [352, 80], [368, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#ffffff"/>`).join('')}
    ${nSnow(opts, 16, 5, [212, 66, 176, 118])}
    <path d="M 208 190 Q 252 158 300 180 Q 348 158 392 186 V 190 Z" fill="#2c4468"/>
    <path d="M 196 52 h 44 q -6 76 8 150 h -52 z" fill="#b83a3a" stroke="${NSO}" stroke-width="2.8"/>
    <path d="M 404 52 h -44 q 6 76 -8 150 h 52 z" fill="#b83a3a" stroke="${NSO}" stroke-width="2.8"/>
    ${tassels}
    ${nFuDiamond(300, 168, 0.5)}
  </g>
  ${nLantern(120, 92, 0.8, lights, uid, '安')}
  ${nLantern(562, 80, 0.6, lights, uid, '康')}

  <!-- bed with red quilt -->
  <g>
    <rect x="56" y="238" width="34" height="150" rx="12" fill="#6e4525" stroke="${NSO}" stroke-width="3"/>
    <rect x="56" y="352" width="272" height="36" rx="10" fill="#7a4a2b" stroke="${NSO}" stroke-width="3"/>
    <rect x="82" y="300" width="246" height="62" rx="18" fill="${D('bedquilt') ? '#e88aa0' : '#c92a2a'}" stroke="${NSO}" stroke-width="3.2"/>
    <path d="M 82 330 q 60 -16 123 0 q 63 16 123 0" fill="none" stroke="${NGOLD}" stroke-width="4"/>
    ${[[140, 322], [205, 336], [272, 322]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#ffe9a8" stroke-width="2.6"/>`).join('')}
    <rect x="92" y="262" width="76" height="44" rx="15" fill="#fff6ec" stroke="${NSO}" stroke-width="2.8"/>
    ${D('pillowfu') ? `<g transform="translate(130 284)">${nFuDiamond(0, 0, 0.42)}</g>` : ''}
    <rect x="176" y="266" width="64" height="40" rx="14" fill="#ffe9a8" stroke="${NSO}" stroke-width="2.6"/>
  </g>
  <g transform="translate(250 412)">
    <ellipse cx="-24" cy="0" rx="24" ry="10" fill="${D('bedslippers') ? '#3ec6b8' : '#d62839'}" stroke="${NSO}" stroke-width="2.4"/>
    <ellipse cx="26" cy="2" rx="24" ry="10" fill="${D('bedslippers') ? '#3ec6b8' : '#d62839'}" stroke="${NSO}" stroke-width="2.4"/>
    <circle cx="-34" cy="-7" r="6" fill="#fff6ec"/><circle cx="16" cy="-5" r="6" fill="#fff6ec"/>
  </g>

  <!-- desk, lamp, alarm clock, photo -->
  <g>
    <rect x="330" y="318" width="150" height="14" rx="6" fill="#7a4a2b" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="342" y="332" width="13" height="56" fill="#5d3820"/><rect x="456" y="332" width="13" height="56" fill="#5d3820"/>
    <rect x="376" y="332" width="58" height="34" rx="6" fill="#96683d" stroke="${NGOLD}" stroke-width="2.2"/>
    <circle cx="405" cy="349" r="5" fill="${NGOLD}"/>
  </g>
  <g>
    ${lights ? nGlow(uid, 'nWarm', 420, 248, 52) : ''}
    <path d="M 420 318 v -44" stroke="#5d3820" stroke-width="6" stroke-linecap="round"/>
    <path d="M 396 274 h 48 l -10 -34 h -28 z" fill="${D('desklamp') ? '#3a7bd5' : '#e63946'}" stroke="${NSO}" stroke-width="2.8" stroke-linejoin="round"/>
    <ellipse cx="420" cy="320" rx="22" ry="6" fill="#5d3820"/>
  </g>
  <g>
    <circle cx="360" cy="285" r="24" fill="#fff6ec" stroke="#c92a2a" stroke-width="5"/>
    <line x1="360" y1="285" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#33222e" stroke-width="4" stroke-linecap="round"/>
    <line x1="360" y1="285" x2="360" y2="268" stroke="#33222e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="360" cy="285" r="3.6" fill="#c92a2a"/>
    <path d="M 344 264 q -8 -12 -18 -10 M 376 264 q 8 -12 18 -10" fill="none" stroke="#c92a2a" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g transform="translate(455 130) rotate(${D('bedphoto') ? 13 : 0})">
    <rect x="-36" y="-44" width="72" height="88" rx="7" fill="#fff6ec" stroke="#8a5a33" stroke-width="5"/>
    <circle cx="0" cy="-14" r="17" fill="#ffd9b8" stroke="${NSO}" stroke-width="2.4"/>
    <path d="M -24 34 q 6 -30 24 -30 q 18 0 24 30z" fill="#d62839"/>
    ${nPacket(18, 18, 0.5, 12)}
  </g>

  <!-- wardrobe with knot -->
  <g>
    <rect x="456" y="150" width="88" height="238" rx="10" fill="#7a4a2b" stroke="${NSO}" stroke-width="3.2"/>
    <line x1="500" y1="150" x2="500" y2="388" stroke="#5d3820" stroke-width="4"/>
    <rect x="466" y="166" width="26" height="90" rx="6" fill="#96683d"/>
    <rect x="508" y="166" width="26" height="90" rx="6" fill="#96683d"/>
    <circle cx="490" cy="286" r="6" fill="${NGOLD}"/><circle cx="510" cy="286" r="6" fill="${NGOLD}"/>
    ${D('wardknot') ? '' : `<g transform="translate(500 216)">
      <path d="M 0 0 q -26 -20 -34 -4 q 12 14 34 4 q 22 10 34 -4 q -8 -16 -34 4z" fill="#d62839" stroke="${NSO}" stroke-width="2.4"/>
      <path d="M -6 8 v 44 M 6 8 v 44" stroke="#d62839" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="2" r="7" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.2"/></g>`}
  </g>
  <g>
    <rect x="550" y="206" width="44" height="192" rx="9" fill="#a11f2e" stroke="${NSO}" stroke-width="3"/>
    <rect x="559" y="220" width="26" height="70" rx="6" fill="#8c1a28"/>
    <rect x="559" y="302" width="26" height="80" rx="6" fill="#8c1a28"/>
    <circle cx="560" cy="300" r="5" fill="${NGOLD}"/>
  </g>
  ${D('bedvase') ? '' : `<g transform="translate(90 362)">
    <path d="M -16 26 q 0 -34 10 -44 h 12 q 10 10 10 44 q -16 8 -32 0z" fill="#2e7d8f" stroke="${NSO}" stroke-width="2.6"/>
    <path d="M 0 -18 q -4 -30 -22 -42 M 0 -18 q 2 -34 16 -48 M 0 -18 q 14 -24 30 -28" fill="none" stroke="#3f7a4a" stroke-width="4.4" stroke-linecap="round"/>
    ${[[-24, -62], [16, -68], [32, -48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ff9db0" stroke="${NSO}" stroke-width="2.2"/>`).join('')}
  </g>`}
  ${nCouplet(34, 252, '平安', 0)}
  ${nPackets(opts, 'shop')}
  ${nDark(opts)}
  ${nCats()}
</svg>`;
}

// ================= Chinese street (yard) =================
export function renderNyStreet(B, opts = {}) {
  const uid = `ns${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let stringLanterns = '';
  const nLan = D('lanternstring') ? 5 : 8;
  for (let i = 0; i < nLan; i++) {
    const x = 70 + i * 66;
    const y = 118 + Math.sin(i / 7 * Math.PI) * 22;
    stringLanterns += nLantern(x, y, 0.52, true, uid, ['福', '春', '喜', '乐'][i % 4]);
  }
  let crackers = '';
  const nCr = D('crackercount') ? 4 : 7;
  crackers = nCrackerString(300, 268, nCr, 0.95);
  let tiles = '';
  for (let i = 0; i < (D('rooftiles') ? 5 : 8); i++) {
    tiles += `<path d="M ${196 + i * 26} 148 q 13 12 26 0" fill="none" stroke="#31435e" stroke-width="5"/>`;
  }
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Spring Festival street ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>${nGlowDefs(uid)}
    <linearGradient id="nSky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#16264d"/><stop offset="0.65" stop-color="#27406e"/><stop offset="1" stop-color="#3a4a72"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#nSky${uid})"/>
  ${[[50, 50], [120, 34], [210, 58], [330, 38], [420, 62], [90, 92], [560, 130]].map(([x, y], i) =>
    `<circle class="twinkle" style="animation-delay:${(i * 0.5).toFixed(1)}s" cx="${x}" cy="${y}" r="2.3" fill="#e8ecff"/>`).join('')}
  ${nGlow(uid, 'nMoon', 500, 80, 74)}
  <circle cx="500" cy="80" r="${D('streetmoon') ? 30 : 42}" fill="#fff3b0"/>
  <circle cx="484" cy="66" r="8" fill="#e8d98f"/><circle cx="518" cy="96" r="6" fill="#e8d98f"/>

  <!-- rooftops -->
  <g>
    <path d="M 0 176 L 90 116 L 196 176 L 178 192 L 90 142 L 16 192 Z" fill="#31435e" stroke="${NSO}" stroke-width="3"/>
    <path d="M 176 162 L 300 96 L 424 162 L 404 180 L 300 124 L 196 180 Z" fill="#3a4f6e" stroke="${NSO}" stroke-width="3"/>
    <path d="M 404 176 L 500 122 L 600 176 L 584 192 L 500 148 L 420 192 Z" fill="#31435e" stroke="${NSO}" stroke-width="3"/>
    ${tiles}
  </g>
  <!-- grey-brick walls -->
  <rect x="8" y="186" width="176" height="196" fill="#8d99a6"/>
  <rect x="192" y="172" width="216" height="210" fill="#9aa6b2"/>
  <rect x="416" y="186" width="176" height="196" fill="#8d99a6"/>
  ${[210, 242, 274, 306, 338].map((y) => `<line x1="8" y1="${y}" x2="592" y2="${y}" stroke="#75828e" stroke-width="3"/>`).join('')}
  ${[60, 120, 250, 330, 470, 540].map((x) => `<line x1="${x}" y1="186" x2="${x}" y2="382" stroke="#75828e" stroke-width="2.4" opacity="0.6"/>`).join('')}

  <!-- home red door + couplets -->
  <g>
    <rect x="28" y="216" width="84" height="166" rx="8" fill="#a11f2e" stroke="${NSO}" stroke-width="3.2"/>
    <line x1="70" y1="216" x2="70" y2="382" stroke="#7d1622" stroke-width="4"/>
    <circle cx="58" cy="304" r="8" fill="none" stroke="${NGOLD}" stroke-width="4"/>
    <circle cx="82" cy="304" r="8" fill="none" stroke="${NGOLD}" stroke-width="4"/>
    ${nFuDiamond(70, 252, 0.62, '#ffe9a8', D('doorfu') ? 14 : 0)}
  </g>
  ${nCouplet(132, 296, '迎春', 0)}
  <!-- paper-cut window -->
  <g>
    <rect x="316" y="196" width="72" height="58" rx="7" fill="#5d3820"/>
    <rect x="324" y="204" width="56" height="42" rx="5" fill="#ffd98a"/>
    <path d="M 352 204 v 42 M 324 225 h 56" stroke="#5d3820" stroke-width="4"/>
    ${D('papercut') ? `<g transform="translate(352 225)">
      ${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-11" rx="6" ry="11" fill="#d62839" transform="rotate(${a})"/>`).join('')}
      <circle r="5" fill="${NGOLD}"/></g>` : ''}
  </g>
  <g>
    <rect x="440" y="206" width="64" height="52" rx="7" fill="#5d3820"/>
    <rect x="448" y="214" width="48" height="36" rx="5" fill="#ffd98a"/>
    <path d="M 472 214 v 36" stroke="#5d3820" stroke-width="4"/>
  </g>

  <!-- lantern string across the street -->
  <path d="M 24 92 Q 300 152 576 92" fill="none" stroke="#33222e" stroke-width="3.4"/>
  ${stringLanterns}

  <!-- tanghulu stall -->
  <g>
    <rect x="152" y="302" width="96" height="80" rx="9" fill="#7a4a2b" stroke="${NSO}" stroke-width="3"/>
    <path d="M 142 302 L 200 266 L 258 302 Z" fill="${D('stallsign') ? '#2e7d4f' : '#c92a2a'}" stroke="${NSO}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="164" y="274" width="72" height="25" rx="7" fill="#fff6ec" stroke="${NSO}" stroke-width="2.6"/>
    <text x="200" y="292" text-anchor="middle" font-size="17" font-weight="700" fill="#c92a2a" font-family="Georgia,serif">糖葫芦</text>
    ${nTanghulu(176, 350, D('tanghulu') ? 3 : 4)}
    ${nTanghulu(204, 350, 4)}
    ${nTanghulu(230, 350, 3)}
  </g>

  <!-- plum tree -->
  <g>
    <path d="M 420 382 q -6 -84 -30 -128 M 420 382 q 4 -64 26 -100" fill="none" stroke="#4a3226" stroke-width="10" stroke-linecap="round"/>
    ${[[386, 240], [412, 218], [440, 246], [424, 272], [396, 272]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="14" fill="${D('plum') ? '#b8c9e8' : '#ff9db0'}" stroke="${NSO}" stroke-width="2.4"/>`).join('')}
    ${nLantern(420, 306, 0.5, true, uid, '喜')}
  </g>

  <!-- stone lion with ribbon -->
  <g transform="translate(455 348)">
    <rect x="-30" y="18" width="60" height="18" rx="5" fill="#75828e" stroke="${NSO}" stroke-width="2.6"/>
    <ellipse cx="0" cy="2" rx="27" ry="24" fill="#93a2ae" stroke="${NSO}" stroke-width="2.8"/>
    <circle cx="0" cy="-28" r="21" fill="#93a2ae" stroke="${NSO}" stroke-width="2.8"/>
    ${[-16, -6, 6, 16].map((x) => `<circle cx="${x}" cy="-44" r="7" fill="#75828e"/>`).join('')}
    <circle cx="-8" cy="-30" r="3" fill="#33222e"/><circle cx="8" cy="-30" r="3" fill="#33222e"/>
    <path d="M -8 -16 q 8 7 16 0" fill="none" stroke="#33222e" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M -20 -8 q 20 10 40 0 l -4 12 q -16 8 -32 0z" fill="${D('lionribbon') ? '#3ec6b8' : '#d62839'}" stroke="${NSO}" stroke-width="2.2"/>
    <circle cx="24" cy="16" r="11" fill="#aab6c2" stroke="${NSO}" stroke-width="2.4"/>
  </g>

  <!-- bicycle -->
  ${D('bicycle') ? '' : `<g transform="translate(392 356)" fill="none" stroke="#31435e" stroke-width="4.4">
    <circle cx="-34" cy="18" r="19"/><circle cx="38" cy="18" r="19"/>
    <path d="M -34 18 L -4 -16 H 28 L 38 18 L 2 18 L -12 -16 M 28 -16 l 6 -12 M -16 -20 h 14"/>
    <circle cx="34" cy="-30" r="6" fill="${NGOLD}" stroke="${NSO}" stroke-width="2"/>
  </g>`}

  <!-- stage gate (right) -->
  <g>
    <rect x="500" y="238" width="16" height="144" fill="#a11f2e" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="556" y="238" width="16" height="144" fill="#a11f2e" stroke="${NSO}" stroke-width="2.8"/>
    <path d="M 484 244 L 536 208 L 588 244 L 574 256 L 536 230 L 498 256 Z" fill="#31435e" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="506" y="252" width="60" height="24" rx="7" fill="#c92a2a" stroke="${NGOLD}" stroke-width="2.4"/>
    <text x="536" y="270" text-anchor="middle" font-size="17" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">舞台</text>
    ${nLantern(508, 292, 0.5, true, uid, '乐')}
    ${nLantern(564, 292, 0.5, true, uid, '喜')}
  </g>

  <!-- stone road -->
  <rect y="382" width="600" height="68" fill="#5e6b7a"/>
  ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((c) =>
    `<ellipse cx="${52 + c * 104 + (r % 2) * 40}" cy="${398 + r * 20}" rx="42" ry="9" fill="#6e7b8a"/>`).join('')).join('')}

  <!-- hanging firecrackers + ground pile (tap to set off) -->
  <path d="M 300 196 v 22" stroke="#5d3820" stroke-width="4"/>
  ${crackers}
  <g class="cracker-pile">
    ${nCrackerString(282, 388, 3, 0.8)}${nCrackerString(318, 388, 3, 0.8)}
    <circle cx="300" cy="378" r="7" fill="#ffb454"/>
  </g>
  ${D('rabbitlantern') ? `<g transform="translate(238 352)">
    ${nGlow(uid, 'nLantern', 0, -18, 40)}
    <ellipse cx="0" cy="-14" rx="24" ry="20" fill="#fff6ec" stroke="${NSO}" stroke-width="2.8"/>
    <ellipse cx="-11" cy="-44" rx="7" ry="20" fill="#fff6ec" stroke="${NSO}" stroke-width="2.6"/>
    <ellipse cx="11" cy="-44" rx="7" ry="20" fill="#fff6ec" stroke="${NSO}" stroke-width="2.6"/>
    <ellipse cx="-11" cy="-44" rx="3.4" ry="13" fill="#ff9db0"/><ellipse cx="11" cy="-44" rx="3.4" ry="13" fill="#ff9db0"/>
    <circle cx="-8" cy="-18" r="3" fill="#33222e"/><circle cx="8" cy="-18" r="3" fill="#33222e"/>
    <ellipse cx="0" cy="-9" rx="4.4" ry="3.4" fill="#ff9db0"/>
    <circle cx="0" cy="12" r="6" fill="#d62839"/>
  </g>` : ''}

  <!-- thin snow on roofs and road -->
  ${opts.weather === 'clear' ? '' : `<g fill="#eef4ff" opacity="0.9" pointer-events="none">
    <path d="M 6 172 L 90 116 L 190 172 L 172 178 L 90 130 L 22 178 Z"/>
    <path d="M 182 158 L 300 96 L 418 158 L 400 166 L 300 112 L 202 166 Z"/>
    <path d="M 410 172 L 500 122 L 594 172 L 578 178 L 500 136 L 426 178 Z"/>
    <ellipse cx="90" cy="392" rx="70" ry="8"/><ellipse cx="300" cy="404" rx="90" ry="9"/>
    <ellipse cx="510" cy="392" rx="70" ry="8"/>
  </g>`}
  ${nSnow(opts, 30, 7)}
  <!-- ground firework tube (the kids light it after a while) -->
  <g transform="translate(340 432)">
    <ellipse cx="0" cy="4" rx="24" ry="7" fill="#4a3226" opacity="0.35"/>
    <rect x="-17" y="-40" width="34" height="42" rx="6" fill="#c92a2a" stroke="${NSO}" stroke-width="2.8"/>
    <rect x="-17" y="-40" width="34" height="11" rx="5" fill="${NGOLD}"/>
    <rect x="-17" y="-16" width="34" height="8" fill="#a11f2e"/>
    <text y="-1" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">花</text>
    <path d="M 0 -40 q 10 -12 20 -10" fill="none" stroke="#8a5a33" stroke-width="3.4" stroke-linecap="round"/>
  </g>
  ${nPackets(opts, 'yard')}
  ${nKids(opts)}
  ${nCats()}
</svg>`;
}

// ================= stage (square view id) =================
export function renderNyStage(B, opts = {}) {
  const uid = `nt${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let tassels = '';
  for (let i = 0; i < (D('curtaintassel') ? 4 : 7); i++) {
    tassels += `<path d="M ${52 + i * 16} 196 v 22" stroke="${NGOLD}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${52 + i * 16}" cy="222" r="4.6" fill="#d62839"/>`;
  }
  let pots = '';
  for (let i = 0; i < (D('stageflowers') ? 2 : 4); i++) {
    const x = 388 + i * 40;
    pots += `<g transform="translate(${x} 406)">
      <path d="M -17 0 h 34 l -6 26 h -22z" fill="#b83a3a" stroke="${NSO}" stroke-width="2.4"/>
      ${[[-11, -14], [0, -22], [11, -14]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="9" fill="#ff9db0" stroke="${NSO}" stroke-width="2"/>`).join('')}
    </g>`;
  }
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Spring Festival lion-dance stage ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>${nGlowDefs(uid)}
    <linearGradient id="nStageSky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#16264d"/><stop offset="1" stop-color="#3a2a52"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#nStageSky${uid})"/>
  ${nGlow(uid, 'nMoon', 300, 74, 80)}
  <circle cx="300" cy="74" r="${D('stagemoon') ? 30 : 44}" fill="#fff3b0"/>
  ${[[70, 50], [150, 34], [450, 40], [540, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#ffffff"/>`).join('')}

  <!-- stage platform + backdrop -->
  <rect x="36" y="118" width="528" height="252" rx="14" fill="#7d2434" stroke="${NSO}" stroke-width="3.2"/>
  <rect x="52" y="134" width="496" height="220" rx="10" fill="#a83a4a"/>
  <circle cx="300" cy="222" r="86" fill="#f7e3c2"/>
  <circle cx="300" cy="222" r="86" fill="none" stroke="${NGOLD}" stroke-width="5"/>
  <text x="300" y="252" text-anchor="middle" font-size="88" font-weight="700" fill="#c92a2a" font-family="Georgia,serif">福</text>
  ${nCouplet(96, 244, '歌舞', 0)}
  ${nCouplet(504, 244, '迎春', D('banner') ? 9 : 0)}
  <!-- red curtains -->
  <path d="M 36 118 h 92 q -22 120 -6 252 h -86 z" fill="#c92a2a" stroke="${NSO}" stroke-width="3"/>
  <path d="M 564 118 h -92 q 22 120 6 252 h 86 z" fill="#c92a2a" stroke="${NSO}" stroke-width="3"/>
  <path d="M 36 118 h 528 l -18 44 q -246 -30 -492 0z" fill="#a11f2e" stroke="${NSO}" stroke-width="3"/>
  ${tassels}
  ${D('stagelantern') ? '' : nLantern(70, 92, 0.72, true, uid, '喜')}
  ${nLantern(530, 92, 0.72, true, uid, '乐')}
  <rect x="16" y="370" width="568" height="34" rx="9" fill="#6e4525" stroke="${NSO}" stroke-width="3"/>
  ${[70, 170, 270, 370, 470].map((x) => `<line x1="${x}" y1="370" x2="${x}" y2="404" stroke="#5d3820" stroke-width="3.4"/>`).join('')}
  <rect y="404" width="600" height="46" fill="#4a3226"/>

  <!-- the two lion dancers -->
  ${nLionDancer(238, 372, 0.92, D('dancersleeve') ? '#3ec6b8' : NGOLD, false, 1, 'lion lion-a')}
  ${nLionDancer(362, 372, 0.92, NGOLD, D('dancerfan'), -1, 'lion lion-b')}

  <!-- big drum -->
  <g transform="translate(120 352)">
    <path d="M -34 30 l -12 34 M 34 30 l 12 34" stroke="#5d3820" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="46" ry="40" fill="#c92a2a" stroke="${NSO}" stroke-width="3.2"/>
    <ellipse cx="0" cy="0" rx="34" ry="29" fill="${D('drumface') ? '#7ab8d9' : '#f7e3c2'}" stroke="${NGOLD}" stroke-width="3.4"/>
    <text x="0" y="11" text-anchor="middle" font-size="30" font-weight="700" fill="#c92a2a" font-family="Georgia,serif">鼓</text>
    ${[-38, -19, 0, 19, 38].map((x) => `<circle cx="${x}" cy="${-Math.sqrt(Math.max(0, 1600 - x * x)) * 0.92}" r="4" fill="${NGOLD}"/>`).join('')}
  </g>
  ${pots}
  <g class="cracker-pile">${nCrackerString(548, 404, 3, 0.8)}</g>

  <!-- audience silhouettes -->
  <g fill="#241a30">
    ${[70, 150, 240, 340, 440, 530].map((x, i) => `<circle cx="${x}" cy="${438 + (i % 2) * 6}" r="21"/>
      <ellipse cx="${x}" cy="466" rx="30" ry="18"/>`).join('')}
  </g>
  ${opts.weather === 'clear' ? '' : `<g fill="#eef4ff" opacity="0.85" pointer-events="none">
    <path d="M 36 118 h 528 l -10 16 q -254 -22 -508 0z"/>
    <ellipse cx="120" cy="374" rx="80" ry="7"/><ellipse cx="470" cy="374" rx="90" ry="7"/>
  </g>`}
  ${nSnow(opts, 24, 11, [5, 0, 590, 300])}
  ${nPackets(opts, 'square')}
  ${nCats()}
</svg>`;
}

// ================= popups =================
function nPopupShell(uid, title, inner, opts) {
  return `<svg viewBox="0 0 600 450" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
  <defs>${nGlowDefs(uid)}</defs>
  <rect width="600" height="450" fill="#3a2430"/>
  <rect y="378" width="600" height="72" fill="#5d3820"/>
  ${opts.noLantern ? `<g transform="translate(78 66)">
      <circle r="24" fill="#ff9db0" stroke="${NSO}" stroke-width="2.8"/>
      <path d="M -22 -8 q 22 12 44 0 M -20 8 q 20 10 40 0 M -8 -22 q 10 22 0 44" fill="none" stroke="#d65a7a" stroke-width="3"/>
      <path d="M 20 16 q 26 10 34 30" fill="none" stroke="#ff9db0" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(522 64) rotate(6)">
      <rect x="-26" y="-34" width="52" height="68" rx="7" fill="#2e7d8f" stroke="${NSO}" stroke-width="2.8"/>
      <rect x="-18" y="-26" width="36" height="10" rx="4" fill="#fff6ec"/>
      <circle cx="0" cy="12" r="11" fill="${NGOLD}"/>
    </g>` : `${nLantern(70, 64, 0.55, opts.lights !== false, uid, '福')}
  ${nLantern(530, 64, 0.55, opts.lights !== false, uid, '春')}`}
  ${inner}
  ${nCats()}
</svg>`;
}
export function renderNyWardrobe(B, opts = {}) {
  const uid = `nw${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let oranges = '';
  for (let i = 0; i < (D('wardoranges') ? 4 : 7); i++) {
    oranges += `<circle cx="${104 + i * 34}" cy="140" r="15" fill="#ff9a3d" stroke="${NSO}" stroke-width="2.4"/>
      <path d="M ${104 + i * 34} 126 q 4 -9 12 -10" fill="none" stroke="#3f7a4a" stroke-width="3.4"/>`;
  }
  return nPopupShell(uid, 'Spring Festival goods cabinet close-up', `
  <rect x="56" y="52" width="488" height="334" rx="14" fill="#6e4525" stroke="${NSO}" stroke-width="3.4"/>
  <rect x="74" y="70" width="452" height="298" rx="10" fill="#8a5a33"/>
  <rect x="74" y="172" width="452" height="12" fill="#5d3820"/>
  <rect x="74" y="276" width="452" height="12" fill="#5d3820"/>
  ${oranges}
  <g transform="translate(300 238)">
    <rect x="-62" y="-34" width="124" height="68" rx="9" fill="${D('wardgift') ? '#2e7d8f' : '#c92a2a'}" stroke="${NSO}" stroke-width="3"/>
    <rect x="-8" y="-34" width="16" height="68" fill="${NGOLD}"/>
    <text x="0" y="12" text-anchor="middle" font-size="30" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">年货</text>
  </g>
  ${nPacket(140, 238, 1, -8)}${nPacket(452, 238, 1, 8)}
  <g transform="translate(470 182)">
    <circle cx="0" cy="0" r="34" fill="#e63946" stroke="${NSO}" stroke-width="3"/>
    <circle cx="-14" cy="-8" r="${D('lioneye') ? 5 : 9}" fill="#ffffff" stroke="${NSO}" stroke-width="2.4"/>
    <circle cx="14" cy="-8" r="${D('lioneye') ? 5 : 9}" fill="#ffffff" stroke="${NSO}" stroke-width="2.4"/>
    <circle cx="-14" cy="-8" r="3" fill="#33222e"/><circle cx="14" cy="-8" r="3" fill="#33222e"/>
    <path d="M -18 16 q 18 14 36 0" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-36" r="9" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.4"/>
    ${[-30, -15, 0, 15, 30].map((x) => `<circle cx="${x}" cy="-30" r="8" fill="#f2b544"/>`).join('')}
  </g>
  ${D('wardpackets') ? '' : `${nPacket(350, 332, 1.05, -6)}${nPacket(392, 336, 1.05, 7)}`}
  <g transform="translate(150 336)">
    <path d="M -46 26 h 92 l -10 -44 h -72z" fill="#b83a3a" stroke="${NSO}" stroke-width="2.8"/>
    ${[[-26, -26], [0, -34], [26, -26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#ff9a3d" stroke="${NSO}" stroke-width="2.4"/>`).join('')}
  </g>
  ${nTanghulu(486, 330, 4)}`, opts);
}
export function renderNyDrawer(B, opts = {}) {
  const uid = `nd${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let coins = '';
  for (let i = 0; i < (D('drawercoins') ? 4 : 8); i++) {
    const x = 238 + (i % 4) * 42;
    const y = 282 + Math.floor(i / 4) * 40;
    coins += `<g transform="translate(${x} ${y})">
      <circle r="17" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.6"/>
      <rect x="-6" y="-6" width="12" height="12" fill="#8a5a33"/></g>`;
  }
  return nPopupShell(uid, 'Red packet drawer close-up', `
  <rect x="56" y="52" width="488" height="334" rx="14" fill="#6e4525" stroke="${NSO}" stroke-width="3.4"/>
  <rect x="74" y="70" width="452" height="298" rx="10" fill="#96683d"/>
  <path d="M 74 216 h 452 M 300 70 v 298" stroke="#5d3820" stroke-width="4"/>
  ${nPacket(140, 150, 1.25, -7)}${nPacket(205, 156, 1.25, 6)}
  <g transform="translate(150 196)">
    <circle r="17" fill="${D('drawerseal') ? '#3ec6b8' : NGOLD}" stroke="${NSO}" stroke-width="2.6"/>
    <text y="7" text-anchor="middle" font-size="18" font-weight="700" fill="#a11f2e" font-family="Georgia,serif">福</text>
  </g>
  ${D('drawerscissors') ? '' : `<g transform="translate(450 150) rotate(18)" stroke="#c9d4e8" stroke-width="6" stroke-linecap="round">
    <path d="M -8 34 L 16 -38 M 14 34 L -14 -38" fill="none"/>
    <circle cx="-12" cy="42" r="11" fill="none" stroke="#d62839"/>
    <circle cx="18" cy="42" r="11" fill="none" stroke="#d62839"/></g>`}
  <g transform="translate(392 150)">
    <rect x="-44" y="-30" width="88" height="60" rx="8" fill="#fff6ec" stroke="${NSO}" stroke-width="2.8"/>
    <path d="M -44 -30 L 0 8 L 44 -30" fill="none" stroke="#c9b896" stroke-width="3.4"/>
    ${nPacket(0, 12, 0.55, 0)}
  </g>
  ${coins}
  <g transform="translate(470 322)">
    <rect x="-42" y="-46" width="84" height="84" rx="13" fill="#cfe8f2" opacity="0.55" stroke="${NSO}" stroke-width="2.8"/>
    ${[[-20, -18], [16, -22], [-8, 8], [22, 14], [-24, 20]].map(([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="12" fill="${['#ff7a7a', '#7ae0a3', '#ffd166', '#ff9dd2', '#7ab8ff'][i]}" stroke="${NSO}" stroke-width="2.2"/>`).join('')}
    <rect x="-46" y="-58" width="92" height="16" rx="7" fill="${D('drawercandy') ? '#2e7d4f' : '#d62839'}" stroke="${NSO}" stroke-width="2.6"/>
  </g>
  ${nTangyuan(150, 330, 5, 0.85)}`, opts);
}
export function renderNyBed(B, opts = {}) {
  const uid = `nu${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  return nPopupShell(uid, 'Under the sofa close-up', `
  <path d="M 60 96 h 480 v 58 q -240 34 -480 0z" fill="#a83a4a" stroke="${NSO}" stroke-width="3.2"/>
  <path d="M 60 154 q 240 34 480 0" fill="none" stroke="${NGOLD}" stroke-width="4"/>
  <rect x="84" y="150" width="18" height="228" fill="#5d3820"/><rect x="498" y="150" width="18" height="228" fill="#5d3820"/>
  <g transform="translate(150 340)">
    <rect x="-58" y="-42" width="116" height="84" rx="10" fill="${D('bedbox') ? '#2e7d8f' : '#c92a2a'}" stroke="${NSO}" stroke-width="3"/>
    <rect x="-8" y="-42" width="16" height="84" fill="${NGOLD}"/>
    <text y="13" text-anchor="middle" font-size="30" font-weight="700" fill="#ffe9a8" font-family="Georgia,serif">福</text>
  </g>
  ${D('bedpacket') ? '' : nPacket(300, 352, 1.15, -6)}
  ${nPacket(352, 356, 1.05, 8)}
  <g transform="translate(470 330)">
    <ellipse cx="0" cy="16" rx="${D('bedlion') ? 30 : 42}" ry="${D('bedlion') ? 26 : 36}" fill="#e63946" stroke="${NSO}" stroke-width="3"/>
    <circle cx="0" cy="-26" r="${D('bedlion') ? 24 : 33}" fill="#e63946" stroke="${NSO}" stroke-width="3"/>
    <circle cx="-13" cy="-32" r="8" fill="#ffffff"/><circle cx="13" cy="-32" r="8" fill="#ffffff"/>
    <circle cx="-13" cy="-32" r="3.4" fill="#33222e"/><circle cx="13" cy="-32" r="3.4" fill="#33222e"/>
    <path d="M -16 -8 q 16 13 32 0" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-60" r="9" fill="${NGOLD}" stroke="${NSO}" stroke-width="2.4"/>
  </g>
  <g transform="translate(420 404)">
    <ellipse cx="-26" cy="0" rx="25" ry="10" fill="${D('bedslipper') ? '#3ec6b8' : '#d62839'}" stroke="${NSO}" stroke-width="2.4"/>
    <ellipse cx="28" cy="2" rx="25" ry="10" fill="${D('bedslipper') ? '#3ec6b8' : '#d62839'}" stroke="${NSO}" stroke-width="2.4"/>
  </g>
  ${nTanghulu(92, 300, 3)}
  <circle cx="238" cy="300" r="15" fill="#ff9a3d" stroke="${NSO}" stroke-width="2.4"/>`, { ...opts, noLantern: true });
}

export function renderNyView(view, B, opts = {}) {
  if (view === 'yard') return renderNyStreet(B, opts);
  if (view === 'square') return renderNyStage(B, opts);
  if (view === 'shop') return renderNyBedroom(B, opts);
  if (view === 'wardrobe') return renderNyWardrobe(B, opts);
  if (view === 'drawer') return renderNyDrawer(B, opts);
  if (view === 'bed') return renderNyBed(B, opts);
  return renderNyMain(B, opts);
}
