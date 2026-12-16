// Level 2 — Christmas town: a brand-new map, not a café reskin.
// Bedroom (bed, desk with a tabletop tree, tall wardrobe) -> street
// (home, shop front, houses) -> square (big tree, stalls, fountain)
// plus a shop interior and a look-up sky with meteors. Wardrobe /
// desk drawer / under the bed open as close-ups (wardrobe/drawer/bed
// ids). Weather is rolled per game (clear / light snow / heavy snow)
// and snow settles on cats outdoors. Santa the NPC appears once on
// the street or square; the nearest cat walks over and gets the one
// Santa hat. Gift boxes scatter at game start and never respawn.

import { gingerCat, greyCat, blackCat } from './cats.js';

// Names here carry an x- prefix: the trial build concatenates every
// module into one classic script, so top-level names must not collide
// with cafe.js (a duplicate const once blanked the whole game).
const XSO = '#2c1e2a';

function xGlowDefs(uid) {
  const g = (name, col, a) => `<radialGradient id="${name}${uid}">
      <stop offset="0" stop-color="${col}" stop-opacity="${a}"/>
      <stop offset="0.45" stop-color="${col}" stop-opacity="${a * 0.45}"/>
      <stop offset="1" stop-color="${col}" stop-opacity="0"/>
    </radialGradient>`;
  return g('xWarm', '#ffb454', 0.5) + g('xFire', '#ff9a3d', 0.6)
    + g('xStar', '#ffd166', 0.9) + g('xBulb', '#ffcf6e', 0.65)
    + g('xMoon', '#ffe9a8', 0.42) + g('xSwitch', '#ffd98a', 0.75);
}
const glow = (uid, name, x, y, r, cls = '') =>
  `<circle class="soft-glow ${cls}" cx="${x}" cy="${y}" r="${r}" fill="url(#${name}${uid})"/>`;

function bauble(x, y, r, col) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${XSO}" stroke-width="2"/>
    <circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.28}" fill="#ffffff" opacity="0.75"/>`;
}
function giftBox(x, y, s, box, ribbon) {
  return `<g>
    <rect x="${x - 26 * s}" y="${y - 30 * s}" width="${52 * s}" height="${30 * s}" rx="${4 * s}" fill="${box}" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="${x - 30 * s}" y="${y - 40 * s}" width="${60 * s}" height="${13 * s}" rx="${4 * s}" fill="${box}" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="${x - 5 * s}" y="${y - 40 * s}" width="${10 * s}" height="${40 * s}" fill="${ribbon}"/>
    <path d="M ${x} ${y - 40 * s} q ${-16 * s} ${-14 * s} ${-20 * s} ${-4 * s} q ${10 * s} ${8 * s} ${20 * s} ${4 * s} q ${10 * s} ${4 * s} ${20 * s} ${-4 * s} q ${-4 * s} ${-10 * s} ${-20 * s} ${4 * s}" fill="${ribbon}" stroke="${XSO}" stroke-width="1.8"/>
  </g>`;
}
function stocking(x, y, col, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M -11 0 h 22 v 30 q 14 4 14 15 q 0 12 -14 12 h -8 q -14 0 -14 -14 z" fill="${col}" stroke="${XSO}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="-13" y="-7" width="26" height="12" rx="5" fill="#fff6ec" stroke="${XSO}" stroke-width="2.2"/>
    <circle cx="0" cy="22" r="4" fill="#fff6ec" opacity="0.85"/>
  </g>`;
}
function candle(x, y, h, lit = true) {
  return `<g>
    <rect x="${x - 6}" y="${y - h}" width="12" height="${h}" rx="3" fill="#f7ead0" stroke="${XSO}" stroke-width="2"/>
    ${lit ? `<ellipse class="flame" cx="${x}" cy="${y - h - 8}" rx="4.6" ry="8" fill="#ffb454"/><ellipse cx="${x}" cy="${y - h - 6}" rx="2.2" ry="4.4" fill="#ffe9a8"/>` : ''}
  </g>`;
}
function candyCane(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M 0 26 V -12 a 10 10 0 0 1 20 0" fill="none" stroke="#fff6ec" stroke-width="9" stroke-linecap="round"/>
    <path d="M 0 26 V -12 a 10 10 0 0 1 20 0" fill="none" stroke="#d64545" stroke-width="9" stroke-linecap="round" stroke-dasharray="7 9"/>
    <path d="M 0 26 V -12 a 10 10 0 0 1 20 0" fill="none" stroke="${XSO}" stroke-width="1.6" stroke-linecap="round" opacity="0.35"/>
  </g>`;
}
function garland(x1, x2, y, n, lights, uid) {
  let s = `<path d="M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 30} ${x2} ${y}" fill="none" stroke="#2e7d4f" stroke-width="5" stroke-linecap="round"/>`;
  const cols = ['#ff7a7a', '#ffd166', '#7ae0a3', '#7ab8ff', '#ff9dd2'];
  for (let i = 0; i < n; i++) {
    const bx = x1 + (x2 - x1) * (i / (n - 1));
    const by = y + Math.sin((i / (n - 1)) * Math.PI) * 15 + 4;
    s += `<g class="twinkle" style="animation-delay:${(i * 0.27).toFixed(2)}s">
      ${lights ? glow(uid, 'xBulb', bx, by, 14) : ''}
      <circle cx="${bx}" cy="${by}" r="4.4" fill="${lights ? cols[i % 5] : '#6e6250'}" stroke="${XSO}" stroke-width="1.3"/></g>`;
  }
  return s;
}
function snowflakes(n, seed = 1) {
  let s = '<g class="snowfall" fill="#ffffff">';
  for (let i = 0; i < n; i++) {
    const x = ((i * 67 + seed * 31) % 590) + 5;
    const y = (i * 43 + seed * 17) % 430;
    const r = 1.6 + (i % 3);
    s += `<circle class="snowflake" cx="${x}" cy="${y}" r="${r}" opacity="${0.45 + (i % 4) * 0.13}" style="animation-delay:${(i * 0.53).toFixed(2)}s;animation-duration:${(5 + (i % 5)).toFixed(1)}s"/>`;
  }
  return s + '</g>';
}
function santaFigure() {
  // Cosy Santa for the opening theatre; CSS animates him in and out
  // when main.js adds .santa-show to the picture.
  return `<g class="santa" aria-hidden="true">
    <ellipse cx="0" cy="4" rx="34" ry="8" fill="#241a30" opacity="0.3"/>
    <rect x="-17" y="-34" width="13" height="34" rx="6" fill="#8a2f2f" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="5" y="-34" width="13" height="34" rx="6" fill="#8a2f2f" stroke="${XSO}" stroke-width="2.6"/>
    <ellipse cx="-13" cy="-2" rx="11" ry="6" fill="#3a2a2a" stroke="${XSO}" stroke-width="2.2"/>
    <ellipse cx="14" cy="-2" rx="11" ry="6" fill="#3a2a2a" stroke="${XSO}" stroke-width="2.2"/>
    <ellipse cx="0" cy="-72" rx="37" ry="44" fill="#d64545" stroke="${XSO}" stroke-width="3"/>
    <rect x="-37" y="-52" width="74" height="13" fill="#3a2a2a"/>
    <rect x="-9" y="-52" width="18" height="13" rx="3" fill="none" stroke="#ffd166" stroke-width="3.4"/>
    <path d="M 0 -116 v 64" stroke="#fff6ec" stroke-width="9"/>
    <g class="santa-arm-l"><path d="M -32 -96 q -24 14 -22 38" fill="none" stroke="#d64545" stroke-width="17" stroke-linecap="round"/><circle cx="-53" cy="-55" r="9" fill="#fff6ec" stroke="${XSO}" stroke-width="2.4"/></g>
    <g class="santa-arm-r"><path d="M 32 -96 q 26 -8 30 -34" fill="none" stroke="#d64545" stroke-width="17" stroke-linecap="round"/><circle cx="63" cy="-133" r="9.5" fill="#fff6ec" stroke="${XSO}" stroke-width="2.4"/></g>
    <ellipse cx="0" cy="-128" rx="27" ry="25" fill="#ffd9b8" stroke="${XSO}" stroke-width="3"/>
    <path d="M -27 -122 q -4 34 27 40 q 31 -6 27 -40 q -12 12 -27 12 q -15 0 -27 -12z" fill="#fff6ec" stroke="${XSO}" stroke-width="2.4"/>
    <circle cx="-10" cy="-132" r="3.4" fill="#33222e"/><circle cx="10" cy="-132" r="3.4" fill="#33222e"/>
    <ellipse cx="0" cy="-123" rx="5.5" ry="4.4" fill="#ff9d8a"/>
    <ellipse cx="-18" cy="-122" rx="6.5" ry="4.4" fill="#ff9db0" opacity="0.75"/>
    <ellipse cx="18" cy="-122" rx="6.5" ry="4.4" fill="#ff9db0" opacity="0.75"/>
    <path d="M -28 -142 Q -20 -176 16 -182 Q 44 -184 46 -164 Q 34 -172 27 -163 Q 34 -152 27 -142 Z" fill="#d64545" stroke="${XSO}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="47" cy="-162" r="10" fill="#fff6ec" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="-31" y="-150" width="62" height="14" rx="7" fill="#fff6ec" stroke="${XSO}" stroke-width="2.8"/>
  </g>`;
}
function scatteredGifts(opts, where) {
  if (!opts.gifts) return '';
  return opts.gifts.filter((g) => g.where === where && !g.opened)
    .map((g) => `<g class="gift-box" data-gift="${g.id}" transform="translate(${g.x} ${g.y})">${giftBox(0, 0, 0.82, g.box, g.ribbon)}</g>`).join('');
}
const cats = (opts = {}) => `${gingerCat(opts.hatCat === 'ginger')}${greyCat(opts.hatCat === 'grey')}${blackCat(opts.hatCat === 'black')}`;

// Click zones for the Christmas town (bedroom / street / square /
// shop / sky). Popups reuse wardrobe/drawer/bed ids.
export const XMAS_ZONES = {
  main: [
    { id: 'door', x: 60, y: 275, r: 64, box: [60, 280, 86, 198, 43] },
    { id: 'wardrobe', x: 542, y: 220, r: 70, box: [542, 224, 94, 240, 14] },
    { id: 'drawer', x: 420, y: 340, r: 48, box: [420, 354, 134, 78, 12] },
    { id: 'bed', x: 235, y: 362, r: 72, box: [235, 358, 254, 106, 18] },
    { id: 'switch', x: 113, y: 174, r: 30, box: [113, 174, 36, 46, 9] },
  ],
  yard: [
    { id: 'door', x: 75, y: 300, r: 62, box: [75, 304, 88, 192, 44] },
    { id: 'toShop', x: 310, y: 305, r: 62, box: [310, 302, 86, 192, 40] },
    { id: 'toSquare', x: 512, y: 305, r: 60, box: [512, 304, 94, 192, 47] },
  ],
  square: [
    { id: 'toStreet', x: 62, y: 348, r: 58, box: [62, 348, 84, 94, 18] },
    { id: 'toSky', x: 505, y: 362, r: 56, box: [508, 364, 66, 128, 20] },
    { id: 'fire', x: 396, y: 410, r: 46, box: [396, 414, 64, 54, 20] },
  ],
  shop: [{ id: 'toStreet', x: 542, y: 300, r: 58, box: [542, 304, 78, 198, 39] }],
  sky: [{ id: 'toSquare', x: 70, y: 392, r: 56, box: [70, 392, 98, 86, 18] }],
  wardrobe: [], drawer: [], bed: [],
};

function xWeatherSnow(opts, seed = 1) {
  const w = opts.weather || 'light';
  if (w === 'clear') return '';
  return snowflakes(w === 'heavy' ? 72 : 26, seed) +
    (w === 'heavy' ? '<rect class="snow-veil" width="600" height="450" fill="#dfe9f7" opacity="0.13" pointer-events="none"/>' : '');
}
function xMeteor(x, y) {
  return `<g class="meteor" pointer-events="none">
    <line x1="${x}" y1="${y}" x2="${x + 74}" y2="${y - 34}" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
    <line x1="${x + 8}" y1="${y + 3}" x2="${x + 58}" y2="${y - 20}" stroke="#ffe9a8" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
    <circle cx="${x}" cy="${y}" r="4.6" fill="#ffffff"/>
  </g>`;
}
function xSantaNpc(opts, where) {
  const sa = opts.santa;
  if (!sa || sa.where !== where || sa.phase === 'gone') return '';
  return `<g class="santa-npc" transform="translate(${sa.x} ${sa.y})">${santaFigure()}
    ${sa.phase === 'waiting' ? giftBox(52, -6, 0.72, '#d64545', '#ffd166') : ''}</g>`;
}
function xLampPost(x, y, lit, uid) {
  return `<g>${lit ? glow(uid, 'xBulb', x, y - 118, 52) : ''}
    <rect x="${x - 4}" y="${y - 112}" width="8" height="112" fill="#2c3548" stroke="${XSO}" stroke-width="2.2"/>
    <path d="M ${x - 16} ${y - 112} h 32 l -7 -24 h -18 z" fill="#2c3548" stroke="${XSO}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="${x}" cy="${y - 118}" r="11" fill="${lit ? '#ffd98a' : '#5e5648'}" stroke="${XSO}" stroke-width="2.4"/>
    <path d="M ${x - 18} ${y - 136} q 18 -12 36 0" fill="#eef4ff"/>
    <ellipse cx="${x}" cy="${y + 3}" rx="22" ry="5" fill="#d6e4f7"/></g>`;
}
function xSnowman(x, y, s, scarfCol, noseLen) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-24" rx="34" ry="28" fill="#ffffff" stroke="${XSO}" stroke-width="2.8"/>
    <circle cx="0" cy="-66" r="22" fill="#ffffff" stroke="${XSO}" stroke-width="2.8"/>
    <path d="M -28 -34 q -24 -6 -34 -26 M 28 -34 q 24 -10 32 -30" fill="none" stroke="#5d3820" stroke-width="5.4" stroke-linecap="round"/>
    <circle cx="-8" cy="-70" r="3" fill="#33222e"/><circle cx="8" cy="-70" r="3" fill="#33222e"/>
    <path d="M 0 -64 l ${noseLen} 4 l ${-noseLen} 5 z" fill="#ff9a3d" stroke="${XSO}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M -10 -52 q 10 7 20 0" fill="none" stroke="#33222e" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M -20 -46 q 20 10 40 0 l -3 13 q -17 8 -34 0 z" fill="${scarfCol}" stroke="${XSO}" stroke-width="2.2"/>
    <rect x="12" y="-38" width="13" height="28" rx="5" fill="${scarfCol}" stroke="${XSO}" stroke-width="2.2"/>
    <path d="M -18 -84 q 18 -16 36 0 l -3 -18 h -30 z" fill="#d64545" stroke="${XSO}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="-22" y="-88" width="44" height="10" rx="5" fill="#fff6ec" stroke="${XSO}" stroke-width="2.2"/>
    <circle cx="17" cy="-104" r="7" fill="#fff6ec" stroke="${XSO}" stroke-width="2"/>
  </g>`;
}


// ================= bedroom (main) =================
// A cosy Christmas bedroom, a completely different layout from the
// café: door on the left wall, arched snow window, a big bed across
// the middle, desk with a tabletop tree, tall wardrobe on the right.
export function renderXmasMain(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `xm${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const weather = opts.weather || 'light';
  const treeLit = lights || !D('treelights');
  const baubleCols = ['#d64545', '#ffd166', '#3ec6b8', '#ff9dd2', '#7ab8ff'];
  let treeBaubles = '';
  [[428, 232], [462, 224], [445, 252], [424, 272], [466, 270], [445, 288]].forEach(([x, y], i) => {
    treeBaubles += bauble(x, y, 6.5, D('treebauble') && i === 1 ? '#3a7bd5' : baubleCols[i % 5]);
  });
  let treeLights = '';
  for (let i = 0; i < 11; i++) {
    const y = 205 + i * 9.5;
    const x = 445 + Math.sin(i * 1.8) * (8 + i * 2.2);
    treeLights += `<g class="twinkle" style="animation-delay:${(i * 0.23).toFixed(2)}s">
      ${treeLit ? glow(uid, 'xBulb', x, y, 13) : ''}
      <circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4" fill="${treeLit ? baubleCols[i % 5] : '#5e5648'}" stroke="${XSO}" stroke-width="1.2"/></g>`;
  }
  const blanketStripes = D('blanket') ? 2 : 4;
  let stripes = '';
  for (let i = 0; i < blanketStripes; i++) {
    stripes += `<path d="M ${196 + i * 38} 330 q 10 26 0 52" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  }
  const garlandN = D('garlandbed') ? 7 : 11;
  const bookN = D('books') ? 2 : 4;
  let books = '';
  for (let i = 0; i < bookN; i++) {
    books += `<rect x="${380 + i * 13}" y="${272 - (i % 2) * 5}" width="11" height="${34 + (i % 2) * 5}" rx="2.5" fill="${baubleCols[i % 5]}" stroke="${XSO}" stroke-width="1.8"/>`;
  }
  const clockHand = D('clock') ? 'M 330 110 L 330 92 M 330 110 L 344 118' : 'M 330 110 L 330 92 M 330 110 L 318 120';
  const winSnow = weather === 'clear' ? '' : Array.from({ length: weather === 'heavy' ? 22 : 9 }, (_, i) =>
    `<circle class="snowflake" cx="${142 + ((i * 37) % 116)}" cy="${66 + ((i * 29) % 128)}" r="${1.6 + (i % 3) * 0.7}" fill="#ffffff" opacity="0.85" style="animation-delay:${(i * 0.4).toFixed(1)}s;animation-duration:${(4 + (i % 4)).toFixed(1)}s"/>`).join('');
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Christmas bedroom">
  <defs>${xGlowDefs(uid)}
    <linearGradient id="xwall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a3a63"/><stop offset="0.62" stop-color="#2e3157"/><stop offset="1" stop-color="#3d2f4a"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#xwall${uid})"/>
  <rect y="368" width="600" height="82" fill="#5a3d2b"/>
  <path d="M 0 368 h 600" stroke="${XSO}" stroke-width="3"/>
  ${[90, 210, 340, 470].map((x) => `<path d="M ${x} 368 l -18 82" stroke="#452c1c" stroke-width="3" opacity="0.6"/>`).join('')}
  <ellipse cx="300" cy="428" rx="196" ry="22" fill="#31556b" stroke="${XSO}" stroke-width="2.6"/>
  <ellipse cx="300" cy="428" rx="160" ry="15" fill="none" stroke="#e8f0fc" stroke-width="2.6" stroke-dasharray="9 8"/>
  ${D('rugstar') ? '<path d="M 300 412 l 5 11 l 12 1 l -9 8 l 3 12 l -11 -7 l -11 7 l 3 -12 l -9 -8 l 12 -1 z" fill="#ffd166" stroke="#c9853a" stroke-width="1.8" stroke-linejoin="round"/>' : ''}
  ${garland(16, 584, 14, garlandN, lights, uid)}

  <!-- door to the street (left wall) -->
  <g>
    <path d="M 22 368 V 226 a 38 38 0 0 1 76 0 V 368 Z" fill="#3a2718" stroke="${XSO}" stroke-width="3.4"/>
    <g class="door-leaf">
      <path d="M 28 368 V 228 a 32 32 0 0 1 64 0 V 368 Z" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.8"/>
      <rect x="42" y="238" width="36" height="44" rx="7" fill="#16263f" stroke="${XSO}" stroke-width="2.6"/>
      <circle cx="68" cy="252" r="7" fill="#ffe9a8"/>
      <path d="M 42 272 q 18 -10 36 0 v 10 h -36 z" fill="#eef4ff"/>
      <circle cx="60" cy="310" r="16" fill="none" stroke="#2e7d4f" stroke-width="7.5"/>
      ${bauble(49, 299, 4.2, '#d64545')}${bauble(71, 299, 4.2, '#ffd166')}${bauble(60, 325, 4.2, '#ff9dd2')}
      <circle cx="84" cy="332" r="5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    </g>
  </g>
  <!-- arched snow window -->
  <g>
    <path d="M 132 212 V 108 a 68 58 0 0 1 136 0 V 212 Z" fill="#14223c" stroke="${XSO}" stroke-width="3.6"/>
    ${glow(uid, 'xMoon', 228, 104, 52)}
    <circle cx="228" cy="104" r="${D('bedmoon') ? 13 : 20}" fill="#ffe9a8"/>
    ${[[158, 86], [182, 132], [152, 168], [246, 158], [206, 70]].map(([x, y]) => `<circle class="twinkle" cx="${x}" cy="${y}" r="2.4" fill="#ffffff"/>`).join('')}
    ${winSnow}
    <path d="M 132 196 q 34 -20 68 -8 q 34 -14 68 2 v 22 h -136 z" fill="#eef4ff"/>
    <path d="M 200 52 v 160 M 132 132 h 136" stroke="${XSO}" stroke-width="3.2"/>
    <path d="M 124 52 q 18 78 6 164 l 24 0 q 8 -84 -4 -164 z" fill="${D('curtain') ? '#3a7bd5' : '#a83a4a'}" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M 276 52 q -18 78 -6 164 l -24 0 q -8 -84 4 -164 z" fill="#a83a4a" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="122" y="210" width="156" height="12" rx="5" fill="#5d3820" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M 122 210 q 78 -12 156 0" fill="#eef4ff"/>
  </g>

  <!-- wall clock -->
  <g>
    <circle cx="330" cy="110" r="27" fill="#fff6ec" stroke="${XSO}" stroke-width="3.4"/>
    <circle cx="330" cy="110" r="3.4" fill="#d64545"/>
    <path d="${clockHand}" stroke="#3a2a2a" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    ${[0, 90, 180, 270].map((a) => `<circle cx="${330 + Math.sin(a * Math.PI / 180) * 20}" cy="${110 - Math.cos(a * Math.PI / 180) * 20}" r="2.2" fill="#8a7a5e"/>`).join('')}
    <path d="M 312 86 q 18 -14 36 0" fill="none" stroke="#2e7d4f" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- picture of a pine -->
  <g transform="rotate(${D('bedframe') ? 7 : 0} 410 110)">
    <rect x="378" y="76" width="64" height="68" rx="6" fill="#f4e3c1" stroke="${XSO}" stroke-width="3"/>
    <rect x="386" y="84" width="48" height="52" fill="#1d3355"/>
    <path d="M 410 92 L 428 122 h -36 z M 410 106 L 432 136 h -44 z" fill="#2e7d4f"/>
    <circle cx="410" cy="90" r="4" fill="#ffd166"/>
  </g>

  <!-- big bed across the middle -->
  <g>
    <rect x="104" y="248" width="26" height="140" rx="10" fill="#5d3820" stroke="${XSO}" stroke-width="3"/>
    <circle cx="117" cy="244" r="13" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.8"/>
    <rect x="348" y="286" width="22" height="102" rx="9" fill="#5d3820" stroke="${XSO}" stroke-width="3"/>
    <circle cx="359" cy="282" r="11" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.8"/>
    <rect x="118" y="316" width="244" height="58" rx="14" fill="#fff6ec" stroke="${XSO}" stroke-width="3"/>
    <path d="M 178 318 h 184 v 44 q 0 14 -14 14 h -170 z" fill="#2e7d4f" stroke="${XSO}" stroke-width="2.8"/>
    ${stripes}
    <path d="M 178 318 q 92 16 184 0" fill="none" stroke="#e8b44a" stroke-width="4"/>
    <rect x="128" y="298" width="74" height="40" rx="16" fill="${D('pillow') ? '#ff9dd2' : '#f7ead0'}" stroke="${XSO}" stroke-width="2.8"/>
    <path d="M 140 318 q 25 10 50 0" fill="none" stroke="#d9c9a8" stroke-width="3"/>
    <rect x="118" y="372" width="244" height="18" rx="7" fill="#4a3226" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M 132 390 q 108 14 216 0 v 8 h -216 z" fill="#241a30" opacity="0.55"/>
    ${D('stockingbed') ? '' : stocking(352, 300, '#d64545', 5)}
    <g transform="translate(315 312) scale(${D('teddybed') ? 0.78 : 1})">
      <circle cx="-13" cy="-20" r="8" fill="#c98a4b" stroke="${XSO}" stroke-width="2.2"/>
      <circle cx="13" cy="-20" r="8" fill="#c98a4b" stroke="${XSO}" stroke-width="2.2"/>
      <ellipse cx="0" cy="8" rx="17" ry="19" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
      <circle cx="0" cy="-14" r="14" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
      <ellipse cx="0" cy="-8" rx="7" ry="5" fill="#f4e3c1"/>
      <circle cx="-5" cy="-17" r="1.9" fill="#33222e"/><circle cx="5" cy="-17" r="1.9" fill="#33222e"/>
      <path d="M -10 -26 q 10 -9 20 0 l -2 -10 h -16 z" fill="#d64545" stroke="${XSO}" stroke-width="2"/>
    </g>
  </g>

  <!-- desk with tabletop tree -->
  <g>
    <rect x="378" y="302" width="118" height="14" rx="6" fill="#8a5a33" stroke="${XSO}" stroke-width="2.8"/>
    <rect x="386" y="316" width="102" height="58" fill="#6e4525" stroke="${XSO}" stroke-width="2.8"/>
    <rect x="394" y="324" width="86" height="42" rx="6" fill="#7d5230" stroke="${XSO}" stroke-width="2.4"/>
    <circle cx="437" cy="345" r="5.5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    ${books}
    <g>
      <path d="M 466 302 v -20 h 26 v 20 z" fill="${D('mugdesk') ? '#3a7bd5' : '#d64545'}" stroke="${XSO}" stroke-width="2.4"/>
      <ellipse cx="479" cy="282" rx="13" ry="4" fill="#7a4a2b"/>
      <path class="steam" d="M 474 276 q -4 -9 0 -16 M 486 276 q 4 -9 0 -16" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
    </g>
    <g>
      <rect x="440" y="292" width="12" height="12" fill="#5d3820" stroke="${XSO}" stroke-width="2"/>
      <path d="M 445 178 L 478 244 Q 445 230 412 244 Z" fill="#2e7d4f" stroke="${XSO}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 445 214 L 486 292 Q 445 272 404 292 Z" fill="#35945e" stroke="${XSO}" stroke-width="2.8" stroke-linejoin="round"/>
      ${treeBaubles}${treeLights}
      <path d="M 445 158 l 5 11 l 12 1.5 l -9 8 l 3 12 l -11 -6.5 l -11 6.5 l 3 -12 l -9 -8 l 12 -1.5 z"
        fill="${treeLit ? '#ffd166' : '#6e6250'}" stroke="${XSO}" stroke-width="2.2" stroke-linejoin="round"/>
      ${!lights && treeLit ? glow(uid, 'xStar', 445, 238, 96, 'lamp-glow') : ''}
    </g>
  </g>

  <!-- tall wardrobe (right) -->
  <g>
    <rect x="502" y="84" width="86" height="284" rx="10" fill="#5d3820" stroke="${XSO}" stroke-width="3.2"/>
    <path d="M 502 92 q 43 -20 86 0" fill="none" stroke="#2e7d4f" stroke-width="7" stroke-linecap="round"/>
    ${bauble(520, 86, 6, '#d64545')}${bauble(545, 78, 6, '#ffd166')}${bauble(570, 86, 6, '#3ec6b8')}
    <g class="wardrobe-door-l"><rect x="510" y="98" width="34" height="256" rx="7" fill="#6e4525" stroke="${XSO}" stroke-width="2.4"/></g>
    <g class="wardrobe-door-r"><rect x="546" y="98" width="34" height="256" rx="7" fill="#6e4525" stroke="${XSO}" stroke-width="2.4"/></g>
    <circle cx="538" cy="232" r="5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    <circle cx="552" cy="232" r="5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    ${stocking(527, 142, '#2e7d4f', -4)}
  </g>

  ${lights ? glow(uid, 'xWarm', 300, 120, 230) : ''}
  ${lights ? '' : '<rect class="night-veil" width="600" height="450" fill="#0a1030" opacity="0.52" pointer-events="none"/>'}
  <!-- light switch: faint breathing glow hints it is tappable;
       identical on both sides, never a difference -->
  <g>
    <circle class="switch-glow${lights ? '' : ' switch-glow-dark'}" cx="113" cy="174" r="33" fill="url(#xSwitch${uid})"/>
    <rect x="102" y="158" width="22" height="32" rx="6" fill="#f4e3c1" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="108" y="${lights ? 164 : 173}" width="10" height="12" rx="3" fill="${lights ? '#ffb454' : '#8a7a5e'}" stroke="${XSO}" stroke-width="2"/>
  </g>
  ${!lights ? `<g fill="#a8f0d8" opacity="0.7">${[[120, 428], [168, 410], [216, 428], [272, 408], [330, 426], [392, 406], [438, 424]].map(([x, y]) => `<g><ellipse cx="${x}" cy="${y}" rx="6" ry="4.6"/><circle cx="${x - 6}" cy="${y - 5}" r="2.2"/><circle cx="${x}" cy="${y - 7}" r="2.2"/><circle cx="${x + 6}" cy="${y - 5}" r="2.2"/></g>`).join('')}</g>` : ''}
  ${scatteredGifts(opts, 'main')}
  ${cats(opts)}
</svg>`;
}

// ================= street =================
export function renderXmasStreet(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `xs${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const awningStripes = D('awning') ? 5 : 7;
  let awning = '';
  for (let i = 0; i < awningStripes; i++) {
    const w = 224 / awningStripes;
    awning += `<path d="M ${198 + i * w} 196 h ${w} v 26 q ${-w / 2} 12 ${-w} 0 z" fill="${i % 2 ? '#fff6ec' : '#2e7d4f'}" stroke="${XSO}" stroke-width="1.8"/>`;
  }
  const litWindows = D('housewindows') ? 2 : 4;
  let houseWins = '';
  [[462, 150], [522, 150], [462, 216], [522, 216]].forEach(([x, y], i) => {
    houseWins += `<rect x="${x}" y="${y}" width="38" height="44" rx="6" fill="${i < litWindows ? '#ffd98a' : '#22344c'}" stroke="${XSO}" stroke-width="2.6"/>
      <path d="M ${x + 19} ${y} v 44 M ${x} ${y + 22} h 38" stroke="${XSO}" stroke-width="2.2"/>`;
  });
  const icicles = D('icicles') ? 3 : 6;
  let ice = '';
  for (let i = 0; i < icicles; i++) ice += `<path d="M ${92 + i * 18} 128 l 5 20 l 5 -20 z" fill="#cfe8f2" opacity="0.9"/>`;
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Christmas street">
  <defs>${xGlowDefs(uid)}
    <linearGradient id="xsky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#101d3d"/><stop offset="0.6" stop-color="#1d3355"/><stop offset="1" stop-color="#2a4470"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#xsky${uid})"/>
  ${[[60, 44], [150, 70], [260, 38], [380, 60], [500, 36], [560, 84]].map(([x, y]) => `<circle class="twinkle" cx="${x}" cy="${y}" r="2.5" fill="#ffffff"/>`).join('')}
  ${xMeteor(120, 92)}
  ${glow(uid, 'xMoon', 548, 62, 54)}
  <circle cx="548" cy="62" r="24" fill="#ffe9a8"/>

  <!-- home (left) with door back to the bedroom -->
  <g>
    <rect x="8" y="128" width="150" height="238" fill="#4a3a5e" stroke="${XSO}" stroke-width="3"/>
    <path d="M 0 130 L 83 72 L 166 130 Z" fill="#5d3820" stroke="${XSO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 0 130 L 83 72 L 166 130" fill="none" stroke="#eef4ff" stroke-width="9" stroke-linecap="round"/>
    ${ice}
    <rect x="104" y="158" width="40" height="46" rx="6" fill="#ffd98a" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M 124 158 v 46 M 104 181 h 40" stroke="${XSO}" stroke-width="2.2"/>
    <path d="M 38 366 V 262 a 37 37 0 0 1 74 0 V 366 Z" fill="#3a2718" stroke="${XSO}" stroke-width="3.4"/>
    <g class="door-leaf">
      <path d="M 44 366 V 264 a 31 31 0 0 1 62 0 V 366 Z" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.8"/>
      <circle cx="75" cy="288" r="15" fill="none" stroke="#2e7d4f" stroke-width="7.5"/>
      ${bauble(64, 277, 4.2, '#d64545')}${bauble(86, 277, 4.2, '#ffd166')}
      <circle cx="98" cy="326" r="5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    </g>
    ${garland(14, 152, 140, 6, lights, uid)}
  </g>

  <!-- shop (centre) -->
  <g>
    <rect x="186" y="120" width="248" height="246" fill="#31556b" stroke="${XSO}" stroke-width="3"/>
    <path d="M 176 122 L 310 62 L 444 122 Z" fill="#8a2f3a" stroke="${XSO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 176 122 L 310 62 L 444 122" fill="none" stroke="#eef4ff" stroke-width="9" stroke-linecap="round"/>
    <rect x="238" y="130" width="144" height="38" rx="10" fill="${D('signshop') ? '#2e7d4f' : '#d64545'}" stroke="${XSO}" stroke-width="3"/>
    <text x="310" y="157" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="3" fill="#fff6ec">🎄 SHOP</text>
    ${awning}
    <rect x="206" y="232" width="86" height="92" rx="8" fill="#ffd98a" stroke="${XSO}" stroke-width="3"/>
    ${giftBox(232, 300, 0.62, '#d64545', '#ffd166')}${giftBox(268, 302, 0.52, '#2e7d4f', '#ff9dd2')}
    <path d="M 249 232 v 92" stroke="${XSO}" stroke-width="2.6"/>
    ${D('wreathshop') ? '' : `<circle cx="249" cy="258" r="14" fill="none" stroke="#2e7d4f" stroke-width="7"/>${bauble(240, 248, 3.8, '#d64545')}${bauble(258, 248, 3.8, '#ffd166')}`}
    <path d="M 286 366 V 262 a 30 30 0 0 1 60 0 V 366 Z" fill="#3a2718" stroke="${XSO}" stroke-width="3.2"/>
    <g class="door-leaf">
      <path d="M 291 366 V 264 a 25 25 0 0 1 50 0 V 366 Z" fill="#2e7d4f" stroke="${XSO}" stroke-width="2.6"/>
      <rect x="302" y="252" width="28" height="36" rx="6" fill="#ffd98a" stroke="${XSO}" stroke-width="2.4"/>
      <circle cx="334" cy="324" r="5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    </g>
    <rect x="362" y="238" width="56" height="76" rx="8" fill="#22344c" stroke="${XSO}" stroke-width="2.8"/>
    <g transform="rotate(${D('poster') ? 10 : 0} 390 276)">
      <rect x="370" y="248" width="40" height="56" rx="4" fill="#fff6ec" stroke="${XSO}" stroke-width="2.2"/>
      <path d="M 390 258 l 4 9 l 10 1 l -7.5 6.5 l 2.5 10 l -9 -5.5 l -9 5.5 l 2.5 -10 l -7.5 -6.5 l 10 -1 z" fill="#ffd166" stroke="#c9853a" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M 378 294 h 24 M 382 302 h 16" stroke="#c9b896" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${garland(196, 424, 182, 8, lights, uid)}
  </g>

  <!-- house (right) + arch to the square -->
  <g>
    <rect x="442" y="118" width="150" height="248" fill="#5e4456" stroke="${XSO}" stroke-width="3"/>
    <path d="M 434 120 L 517 62 L 600 120 Z" fill="#4a3226" stroke="${XSO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 434 120 L 517 62 L 600 120" fill="none" stroke="#eef4ff" stroke-width="9" stroke-linecap="round"/>
    ${houseWins}
    <path d="M 478 366 V 292 a 34 34 0 0 1 68 0 V 366 Z" fill="#16263f" stroke="${XSO}" stroke-width="3.2"/>
    <path d="M 478 366 V 292 a 34 34 0 0 1 68 0" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    <path d="M 512 268 l 4 9 l 10 1 l -7.5 6.5 l 2.5 10 l -9 -5.5 l -9 5.5 l 2.5 -10 l -7.5 -6.5 l 10 -1 z" fill="#ffd166" stroke="#c9853a" stroke-width="1.8" stroke-linejoin="round"/>
    ${garland(450, 584, 132, 6, lights, uid)}
  </g>

  <!-- snowy street -->
  <path d="M 0 366 h 600 v 84 H 0 Z" fill="#e8f0fc"/>
  <path d="M 0 402 q 200 -14 600 -4 v 52 H 0 Z" fill="#f4f8ff"/>
  ${[[150, 428], [330, 440], [500, 430]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="7" fill="#d6e4f7"/>`).join('')}
  <path d="M 60 392 q 240 16 480 0" fill="none" stroke="#b9cdea" stroke-width="5" stroke-dasharray="26 20" stroke-linecap="round"/>
  ${xLampPost(170, 392, !D('lampstreet'), uid)}
  ${xLampPost(438, 392, true, uid)}
  <!-- bench + mailbox + snowman -->
  <g>
    <rect x="146" y="372" width="88" height="11" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="146" y="350" width="88" height="10" rx="5" fill="#8a5a33" stroke="${XSO}" stroke-width="2.4"/>
    <path d="M 156 383 v 18 M 224 383 v 18 M 156 360 v 12 M 224 360 v 12" stroke="#5d3820" stroke-width="6"/>
    <path d="M 146 350 q 44 -10 88 0" fill="#eef4ff"/>
    ${D('benchgift') ? giftBox(190, 372, 0.66, '#b8568e', '#fff6ec') : ''}
  </g>
  <g transform="translate(455 378)">
    <rect x="-5" y="-34" width="10" height="40" fill="#5d3820"/>
    <path d="M -24 -34 a 24 20 0 0 1 48 0 v 22 h -48 z" fill="${D('mailbox') ? '#2e7d4f' : '#d64545'}" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="-16" y="-30" width="32" height="7" rx="3.5" fill="#3a2a2a"/>
    <path d="M -24 -52 q 24 -12 48 0" fill="#eef4ff"/>
    <circle cx="0" cy="-16" r="6" fill="#fff6ec"/>
  </g>
  ${xSnowman(552, 402, 0.72, D('snowmanstreet') ? '#2e7d4f' : '#d64545', 24)}
  ${xWeatherSnow(opts, 3)}
  ${lights ? '' : '<rect class="night-veil" width="600" height="450" fill="#0a1030" opacity="0.3" pointer-events="none"/>'}
  ${scatteredGifts(opts, 'yard')}
  ${xSantaNpc(opts, 'yard')}
  ${cats(opts)}
</svg>`;
}

// ================= square =================
export function renderXmasSquare(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `xq${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const baubleCols = ['#d64545', '#ffd166', '#3ec6b8', '#ff9dd2', '#7ab8ff', '#ff9a3d'];
  let baubles = '';
  const spots = [[300, 150], [268, 190], [334, 186], [248, 238], [352, 234], [282, 282], [322, 286], [232, 300], [368, 302], [300, 332]];
  spots.forEach(([x, y], i) => {
    if (D('treebaublesq') && i === 5) return;
    baubles += bauble(x, y, 8.5, D('squarebauble') && i === 2 ? '#3a7bd5' : baubleCols[i % 6]);
  });
  let treeLights = '';
  for (let i = 0; i < 20; i++) {
    const y = 118 + i * 12;
    const x = 300 + Math.sin(i * 1.6) * (12 + i * 3.6);
    treeLights += `<g class="twinkle" style="animation-delay:${(i * 0.19).toFixed(2)}s">
      ${lights ? glow(uid, 'xBulb', x, y, 15) : ''}
      <circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4.6" fill="${lights ? baubleCols[i % 6] : '#5e5648'}" stroke="${XSO}" stroke-width="1.3"/></g>`;
  }
  const starR = D('squarestar') ? 14 : 22;
  const giftN = D('giftpile') ? 2 : 4;
  let pile = '';
  [[348, 402], [388, 406], [366, 382], [410, 400]].slice(0, giftN).forEach(([x, y], i) => {
    pile += giftBox(x, y, 0.72, baubleCols[i % 6], '#fff6ec');
  });
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Christmas square">
  <defs>${xGlowDefs(uid)}
    <linearGradient id="xsky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0e1a38"/><stop offset="0.62" stop-color="#1d3355"/><stop offset="1" stop-color="#2a4470"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#xsky${uid})"/>
  ${[[44, 52], [120, 84], [196, 44], [420, 52], [500, 88], [566, 44], [150, 128], [462, 132]].map(([x, y]) => `<circle class="twinkle" cx="${x}" cy="${y}" r="2.6" fill="#ffffff"/>`).join('')}
  ${xMeteor(398, 74)}
  ${glow(uid, 'xMoon', 84, 66, 56)}
  <circle cx="84" cy="66" r="25" fill="#ffe9a8"/>
  <!-- rooftops behind -->
  <path d="M 0 268 L 60 216 L 124 268 V 372 H 0 Z" fill="#2c3548"/>
  <path d="M 476 268 L 540 212 L 600 268 V 372 H 476 Z" fill="#2c3548"/>
  <path d="M 0 268 L 60 216 L 124 268 M 476 268 L 540 212 L 600 268" fill="none" stroke="#eef4ff" stroke-width="8" stroke-linecap="round"/>
  ${[[30, 292], [76, 292], [508, 292], [552, 292]].map(([x, y]) => `<rect x="${x}" y="${y}" width="26" height="32" rx="5" fill="#ffd98a" stroke="${XSO}" stroke-width="2.2"/>`).join('')}
  ${garland(16, 300, 108, D('stringbulbs') ? 6 : 10, lights, uid)}
  ${garland(300, 584, 108, D('stringbulbs') ? 6 : 10, lights, uid)}

  <!-- market stall (left) -->
  <g>
    <rect x="34" y="262" width="122" height="104" fill="#5d3a2b" stroke="${XSO}" stroke-width="3"/>
    <path d="M 24 262 L 95 216 L 166 262 Z" fill="${D('stallawning') ? '#2e7d4f' : '#d64545'}" stroke="${XSO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 24 262 L 95 216 L 166 262" fill="none" stroke="#eef4ff" stroke-width="7" stroke-linecap="round"/>
    <rect x="44" y="282" width="102" height="52" rx="7" fill="#ffd98a" stroke="${XSO}" stroke-width="2.8"/>
    ${giftBox(72, 330, 0.58, '#2e7d4f', '#ffd166')}${giftBox(112, 332, 0.52, '#d64545', '#fff6ec')}
    ${candyCane(136, 306, 0.72, 10)}
    <rect x="34" y="340" width="122" height="14" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.4"/>
  </g>
  <!-- stall (right) -->
  <g>
    <rect x="444" y="262" width="122" height="104" fill="#5d3a2b" stroke="${XSO}" stroke-width="3"/>
    <path d="M 434 262 L 505 216 L 576 262 Z" fill="#31556b" stroke="${XSO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 434 262 L 505 216 L 576 262" fill="none" stroke="#eef4ff" stroke-width="7" stroke-linecap="round"/>
    <rect x="454" y="282" width="102" height="52" rx="7" fill="#ffd98a" stroke="${XSO}" stroke-width="2.8"/>
    ${candle(482, 330, 30)}${candle(512, 330, 38)}${candle(538, 330, 26)}
    <rect x="444" y="340" width="122" height="14" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.4"/>
  </g>

  <path d="M 0 366 h 600 v 84 H 0 Z" fill="#e8f0fc"/>
  <path d="M 0 404 q 220 -14 600 -4 v 50 H 0 Z" fill="#f4f8ff"/>
  <ellipse cx="300" cy="420" rx="190" ry="18" fill="#d6e4f7"/>

  <!-- big Christmas tree -->
  <g>
    <rect x="286" y="348" width="28" height="34" fill="#5d3820" stroke="${XSO}" stroke-width="2.8"/>
    <path d="M 300 82 L 372 212 Q 300 188 228 212 Z" fill="#2e7d4f" stroke="${XSO}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M 300 148 L 392 292 Q 300 262 208 292 Z" fill="#35945e" stroke="${XSO}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M 300 220 L 412 368 Q 300 334 188 368 Z" fill="#2e7d4f" stroke="${XSO}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M 238 204 q 62 28 124 0 M 220 284 q 80 34 160 0 M 202 356 q 98 36 196 0" fill="none" stroke="#e8b44a" stroke-width="3.6" stroke-dasharray="2 10" stroke-linecap="round"/>
    <path d="M 246 196 q 54 22 108 0 M 226 276 q 74 28 148 0" fill="none" stroke="#eef4ff" stroke-width="6" opacity="0.75" stroke-linecap="round"/>
    ${baubles}${treeLights}
    ${lights ? glow(uid, 'xStar', 300, 66, 70) : ''}
    <path d="M 300 ${66 - starR} l ${starR * 0.34} ${starR * 0.72} l ${starR * 0.78} ${starR * 0.1} l ${-starR * 0.58} ${starR * 0.54} l ${starR * 0.16} ${starR * 0.78} l ${-starR * 0.7} ${-starR * 0.4} l ${-starR * 0.7} ${starR * 0.4} l ${starR * 0.16} ${-starR * 0.78} l ${-starR * 0.58} ${-starR * 0.54} l ${starR * 0.78} ${-starR * 0.1} z"
      fill="${lights ? '#ffd166' : '#6e6250'}" stroke="${XSO}" stroke-width="2.8" stroke-linejoin="round"/>
    ${pile}
  </g>

  <!-- frozen fountain (left) -->
  <g>
    <ellipse cx="140" cy="404" rx="66" ry="22" fill="${D('fountain') ? '#7ab8d8' : '#bfe0f2'}" stroke="${XSO}" stroke-width="2.8"/>
    <ellipse cx="140" cy="400" rx="50" ry="15" fill="#d8f0fc"/>
    <rect x="132" y="354" width="16" height="42" fill="#8d99a6" stroke="${XSO}" stroke-width="2.4"/>
    <ellipse cx="140" cy="352" rx="32" ry="11" fill="#a8b6c4" stroke="${XSO}" stroke-width="2.4"/>
    <path d="M 140 352 q -6 -26 0 -40 q 6 14 0 40" fill="#cfe8f2" opacity="0.9"/>
    <path d="M 108 352 q 32 -12 64 0" fill="#eef4ff"/>
  </g>
  <!-- bench + brazier + snowman + telescope -->
  <g>
    <rect x="404" y="394" width="80" height="11" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="404" y="372" width="80" height="10" rx="5" fill="#8a5a33" stroke="${XSO}" stroke-width="2.4"/>
    <path d="M 414 405 v 16 M 474 405 v 16" stroke="#5d3820" stroke-width="6"/>
    ${D('benchstocking') ? stocking(444, 380, '#d64545', -5) : ''}
  </g>
  <g>
    ${glow(uid, 'xFire', 396, 420, 46)}
    <path d="M 374 424 h 44 l -8 16 h -28 z" fill="#3a2a2a" stroke="${XSO}" stroke-width="2.4"/>
    <g class="fire-flames">
      <path class="flame" d="M 396 424 q -16 -18 -5 -36 q 5 10 8 13 q 2 -15 10 -23 q 11 18 4 33 q -5 11 -17 13z" fill="#ff9a3d"/>
      <path class="flame flame-in" d="M 396 424 q -9 -11 -2 -23 q 7 5 8 12 q 5 -4 7 -10 q 7 12 0 20 q -5 6 -13 1z" fill="#ffd166"/>
    </g>
  </g>
  ${xSnowman(554, 416, 0.68, '#3a7bd5', D('snowmansquare') ? 15 : 27)}
  <g transform="translate(512 360) rotate(-24) scale(0.86)">
    <rect x="-8" y="-52" width="16" height="58" rx="7" fill="#c9853a" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="-11" y="-62" width="22" height="14" rx="5" fill="#8a5a33" stroke="${XSO}" stroke-width="2.2"/>
    <circle cx="0" cy="-55" r="5" fill="#bfe0f2"/>
  </g>
  <path d="M 492 386 l -12 34 M 518 386 l 12 34 M 505 386 v 34" stroke="#5d3820" stroke-width="6" stroke-linecap="round"/>
  <!-- gate back to the street -->
  <g>
    <rect x="30" y="318" width="12" height="64" fill="#2c3548" stroke="${XSO}" stroke-width="2.2"/>
    <rect x="82" y="318" width="12" height="64" fill="#2c3548" stroke="${XSO}" stroke-width="2.2"/>
    <path d="M 24 322 q 38 -26 76 0" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>
    ${bauble(62, 304, 6, '#d64545')}
  </g>
  ${xWeatherSnow(opts, 5)}
  ${lights ? '' : '<rect class="night-veil" width="600" height="450" fill="#0a1030" opacity="0.3" pointer-events="none"/>'}
  ${scatteredGifts(opts, 'square')}
  ${xSantaNpc(opts, 'square')}
  ${cats(opts)}
</svg>`;
}

// ================= shop interior =================
export function renderXmasShop(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `xh${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const weather = opts.weather || 'light';
  const jarN = D('shelfjars') ? 3 : 5;
  let jars = '';
  for (let i = 0; i < jarN; i++) {
    jars += `<g><rect x="${252 + i * 42}" y="128" width="30" height="40" rx="8" fill="#cfe8f2" opacity="0.6" stroke="${XSO}" stroke-width="2.4"/>
      <circle cx="${262 + i * 42}" cy="148" r="6" fill="${['#ff7a7a', '#7ae0a3', '#ffd166'][i % 3]}"/>
      <circle cx="${274 + i * 42}" cy="158" r="5" fill="${['#ffd166', '#ff9dd2', '#7ab8ff'][i % 3]}"/>
      <rect x="${250 + i * 42}" y="118" width="34" height="12" rx="5" fill="#d64545" stroke="${XSO}" stroke-width="2.2"/></g>`;
  }
  const bookN = D('bookshop') ? 3 : 6;
  let books = '';
  for (let i = 0; i < bookN; i++) {
    books += `<rect x="${84 + i * 17}" y="${292 - (i % 3) * 6}" width="14" height="${44 + (i % 3) * 6}" rx="3" fill="${['#d64545', '#2e7d4f', '#3a7bd5', '#e8b44a', '#b8568e', '#3ec6b8'][i]}" stroke="${XSO}" stroke-width="2"/>`;
  }
  const winSnow = weather === 'clear' ? '' : Array.from({ length: weather === 'heavy' ? 18 : 8 }, (_, i) =>
    `<circle class="snowflake" cx="${36 + ((i * 23) % 92)}" cy="${84 + ((i * 31) % 130)}" r="2" fill="#ffffff" opacity="0.85" style="animation-delay:${(i * 0.45).toFixed(1)}s;animation-duration:${(4 + (i % 4)).toFixed(1)}s"/>`).join('');
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Christmas shop">
  <defs>${xGlowDefs(uid)}
    <linearGradient id="xwall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a3550"/><stop offset="0.62" stop-color="#3d2c46"/><stop offset="1" stop-color="#33263c"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#xwall${uid})"/>
  <rect y="368" width="600" height="82" fill="#5a3d2b"/>
  <path d="M 0 368 h 600" stroke="${XSO}" stroke-width="3"/>
  <ellipse cx="290" cy="428" rx="200" ry="22" fill="#8a2f3a" stroke="${XSO}" stroke-width="2.6"/>
  ${garland(16, 584, 14, 11, lights, uid)}
  ${D('hangstar') ? '' : `<g class="sway"><line x1="210" y1="30" x2="210" y2="66" stroke="#8a7a5e" stroke-width="2.6"/>
    <path d="M 210 66 l 6 14 l 15 2 l -11 10 l 3 15 l -13 -8 l -13 8 l 3 -15 l -11 -10 l 15 -2 z" fill="#ffd166" stroke="#c9853a" stroke-width="2.2" stroke-linejoin="round"/></g>`}
  <g class="sway" style="animation-delay:1.1s"><line x1="392" y1="30" x2="392" y2="58" stroke="#8a7a5e" stroke-width="2.6"/>
    <circle cx="392" cy="76" r="17" fill="none" stroke="#2e7d4f" stroke-width="8"/>
    ${bauble(380, 64, 4.6, '#d64545')}${bauble(404, 64, 4.6, '#ffd166')}</g>

  <!-- snowy shop window -->
  <g>
    <rect x="28" y="72" width="112" height="152" rx="12" fill="#16263f" stroke="${XSO}" stroke-width="3.4"/>
    <circle cx="112" cy="104" r="15" fill="#ffe9a8"/>
    ${winSnow}
    <path d="M 28 196 q 28 -16 56 -7 q 28 -11 56 1 v 34 h -112 z" fill="#eef4ff"/>
    <path d="M 84 72 v 152 M 28 148 h 112" stroke="${XSO}" stroke-width="3"/>
    <rect x="20" y="222" width="128" height="12" rx="5" fill="#5d3820" stroke="${XSO}" stroke-width="2.6"/>
    ${giftBox(56, 222, 0.6, '#d64545', '#ffd166')}${giftBox(108, 222, 0.52, '#2e7d4f', '#ff9dd2')}
  </g>

  <!-- shelves of toys and jars -->
  <g>
    <rect x="168" y="170" width="300" height="12" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="168" y="262" width="300" height="12" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.6"/>
    <g transform="translate(208 146)">
      <rect x="-38" y="-14" width="52" height="28" rx="6" fill="${D('trainshop') ? '#2e7d4f' : '#d64545'}" stroke="${XSO}" stroke-width="2.6"/>
      <rect x="14" y="-30" width="28" height="44" rx="6" fill="#31556b" stroke="${XSO}" stroke-width="2.6"/>
      <rect x="-30" y="-32" width="13" height="20" fill="#3a2a2a" stroke="${XSO}" stroke-width="2.2"/>
      <circle cx="-24" cy="18" r="9" fill="#3a2a2a"/><circle cx="4" cy="18" r="9" fill="#3a2a2a"/><circle cx="28" cy="18" r="9" fill="#3a2a2a"/>
      <circle cx="-24" cy="18" r="3.6" fill="#ffd166"/><circle cx="4" cy="18" r="3.6" fill="#ffd166"/><circle cx="28" cy="18" r="3.6" fill="#ffd166"/>
    </g>
    ${jars}
    ${giftBox(206, 262, 0.78, '#b8568e', '#7ae0a3')}
    <g>
      <rect x="356" y="196" width="52" height="62" rx="10" fill="#cfe8f2" opacity="0.55" stroke="${XSO}" stroke-width="2.6"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${370 + (i % 3) * 15}" cy="${222 + Math.floor(i / 3) * 20}" r="7" fill="${['#ff7a7a', '#7ae0a3', '#ffd166'][i % 3]}" stroke="${XSO}" stroke-width="1.8"/>`).join('')}
      <rect x="350" y="184" width="64" height="15" rx="6" fill="${D('candyjarshop') ? '#2e7d4f' : '#d64545'}" stroke="${XSO}" stroke-width="2.4"/>
    </g>
    ${candyCane(440, 228, 0.95, -10)}${candyCane(466, 232, 0.82, 9)}
    <g transform="rotate(${D('pricetag') ? 16 : 0} 430 262)">
      <rect x="414" y="240" width="32" height="24" rx="4" fill="#fff6ec" stroke="${XSO}" stroke-width="2.2"/>
      <path d="M 421 250 h 18 M 424 258 h 12" stroke="#c9b896" stroke-width="2.8" stroke-linecap="round"/>
    </g>
  </g>

  <!-- books + teddy (left low) -->
  <g>
    <rect x="64" y="336" width="150" height="12" rx="5" fill="#7a4a2b" stroke="${XSO}" stroke-width="2.6"/>
    ${books}
    <g transform="translate(468 322) scale(${D('teddyshop') ? 0.8 : 1.08})">
      <circle cx="-16" cy="-26" r="10" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
      <circle cx="16" cy="-26" r="10" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
      <ellipse cx="0" cy="12" rx="22" ry="25" fill="#c98a4b" stroke="${XSO}" stroke-width="2.8"/>
      <circle cx="0" cy="-18" r="18" fill="#c98a4b" stroke="${XSO}" stroke-width="2.8"/>
      <ellipse cx="0" cy="-10" rx="9" ry="6.6" fill="#f4e3c1"/>
      <circle cx="-6" cy="-22" r="2.4" fill="#33222e"/><circle cx="6" cy="-22" r="2.4" fill="#33222e"/>
      <path d="M -13 -34 q 13 -11 26 0 l -3 -13 h -20 z" fill="#d64545" stroke="${XSO}" stroke-width="2.2"/>
      <rect x="-16" y="-38" width="32" height="8" rx="4" fill="#fff6ec" stroke="${XSO}" stroke-width="2"/>
    </g>
  </g>

  <!-- counter -->
  <g>
    <rect x="300" y="330" width="196" height="16" rx="6" fill="#8a5a33" stroke="${XSO}" stroke-width="2.8"/>
    <rect x="310" y="346" width="176" height="62" fill="#6e4525" stroke="${XSO}" stroke-width="2.8"/>
    <rect x="326" y="358" width="66" height="38" rx="6" fill="#7d5230" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="404" y="358" width="66" height="38" rx="6" fill="#7d5230" stroke="${XSO}" stroke-width="2.4"/>
    <g>
      <path d="M 446 330 v -22 h 30 v 22 z" fill="${D('mugshop') ? '#3a7bd5' : '#d64545'}" stroke="${XSO}" stroke-width="2.6"/>
      <ellipse cx="461" cy="308" rx="15" ry="4.6" fill="#7a4a2b"/>
      <circle cx="456" cy="306" r="4" fill="#fff6ec"/><circle cx="466" cy="307" r="3.4" fill="#fff6ec"/>
      <path class="steam" d="M 454 300 q -5 -10 0 -18 M 468 300 q 5 -10 0 -18" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.8"/>
    </g>
    ${candle(338, 330, 30)}${candle(362, 330, 40)}
    ${giftBox(408, 330, 0.62, '#2e7d4f', '#ffd166')}
  </g>

  <!-- door back to the street -->
  <g>
    <path d="M 508 368 V 244 a 34 34 0 0 1 68 0 V 368 Z" fill="#3a2718" stroke="${XSO}" stroke-width="3.2"/>
    <g class="door-leaf">
      <path d="M 514 368 V 246 a 28 28 0 0 1 56 0 V 368 Z" fill="#2e7d4f" stroke="${XSO}" stroke-width="2.6"/>
      <rect x="528" y="232" width="28" height="38" rx="6" fill="#ffd98a" stroke="${XSO}" stroke-width="2.4"/>
      <circle cx="542" cy="292" r="14" fill="none" stroke="#2e7d4f" stroke-width="7"/>
      ${bauble(532, 282, 4, '#d64545')}${bauble(552, 282, 4, '#ffd166')}
      <circle cx="562" cy="326" r="5" fill="#ffd166" stroke="${XSO}" stroke-width="2"/>
    </g>
  </g>
  ${lights ? glow(uid, 'xWarm', 300, 120, 230) : ''}
  ${lights ? '' : '<rect class="night-veil" width="600" height="450" fill="#0a1030" opacity="0.45" pointer-events="none"/>'}
  ${scatteredGifts(opts, 'shop')}
  ${cats(opts)}
</svg>`;
}

// ================= sky (look up from the square) =================
export function renderXmasSky(B, opts = {}) {
  const uid = `xk${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const starN = D('skystars') ? 12 : 20;
  let stars = '';
  for (let i = 0; i < starN; i++) {
    const x = 24 + ((i * 83) % 552);
    const y = 30 + ((i * 47) % 240);
    stars += `<circle class="twinkle" style="animation-delay:${(i * 0.37).toFixed(2)}s" cx="${x}" cy="${y}" r="${1.8 + (i % 3) * 0.7}" fill="#ffffff"/>`;
  }
  const smokeN = D('smoke') ? 2 : 4;
  let smoke = '';
  for (let i = 0; i < smokeN; i++) {
    smoke += `<circle class="smoke-puff" style="animation-delay:${(i * 0.9).toFixed(1)}s" cx="${140 + i * 7}" cy="${292 - i * 24}" r="${10 + i * 4}" fill="#dfe9f7" opacity="${0.5 - i * 0.09}"/>`;
  }
  return `<svg viewBox="0 0 600 450" role="img" aria-label="Christmas night sky">
  <defs>${xGlowDefs(uid)}
    <linearGradient id="xsky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#081230"/><stop offset="0.55" stop-color="#14264c"/><stop offset="1" stop-color="#24406e"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#xsky${uid})"/>
  ${stars}
  ${D('constellation') ? `<g stroke="#ffe9a8" stroke-width="1.8" opacity="0.9">
      <path d="M 268 150 L 302 122 L 336 146 L 366 112 L 398 140" fill="none"/>
      ${[[268, 150], [302, 122], [336, 146], [366, 112], [398, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#ffe9a8"/>`).join('')}
    </g>` : ''}
  ${xMeteor(150, 120)}
  ${xMeteor(330, 210)}
  ${glow(uid, 'xMoon', 460, 110, 92)}
  <circle cx="460" cy="110" r="${D('skymoon') ? 34 : 50}" fill="#ffe9a8"/>
  <circle cx="442" cy="94" r="8" fill="#e8d29a"/><circle cx="478" cy="128" r="6" fill="#e8d29a"/><circle cx="466" cy="86" r="5" fill="#e8d29a"/>
  <path d="M 60 210 q 40 -22 84 -6 q 30 -18 62 -2 q -70 20 -146 8z" fill="#1d3355" opacity="0.85"/>
  <path d="M 360 250 q 44 -20 88 -4 q 28 -14 54 0 q -72 18 -142 4z" fill="#1d3355" opacity="0.8"/>
  <!-- rooftops -->
  <path d="M 0 450 V 372 L 92 322 L 184 372 V 450 Z" fill="#1c2438"/>
  <path d="M 150 450 V 386 L 268 330 L 386 386 V 450 Z" fill="#232d47"/>
  <path d="M 356 450 V 378 L 470 324 L 584 378 V 450 Z" fill="#1c2438"/>
  <path d="M 0 372 L 92 322 L 184 372 M 150 386 L 268 330 L 386 386 M 356 378 L 470 324 L 584 378" fill="none" stroke="#eef4ff" stroke-width="8" stroke-linecap="round"/>
  <rect x="126" y="300" width="26" height="44" fill="#2c3548" stroke="${XSO}" stroke-width="2.4"/>
  <rect x="122" y="292" width="34" height="12" rx="4" fill="#eef4ff"/>
  ${smoke}
  <rect x="486" y="306" width="24" height="40" fill="#2c3548" stroke="${XSO}" stroke-width="2.4"/>
  <rect x="482" y="298" width="32" height="12" rx="4" fill="#eef4ff"/>
  ${[[52, 398], [112, 398], [228, 406], [300, 406], [430, 402], [512, 402]].map(([x, y]) => `<rect x="${x}" y="${y}" width="28" height="34" rx="5" fill="#ffd98a" stroke="${XSO}" stroke-width="2.2"/>`).join('')}
  <!-- church tower + big tree top -->
  <g>
    <rect x="540" y="250" width="44" height="150" fill="#232d47"/>
    <path d="M 532 252 L 562 186 L 592 252 Z" fill="#31556b" stroke="${XSO}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 562 168 v 22 M 552 178 h 20" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>
    <rect x="552" y="272" width="20" height="30" rx="9" fill="#ffd98a" stroke="${XSO}" stroke-width="2.2"/>
  </g>
  <g>
    <path d="M 300 452 L 356 356 Q 300 338 244 356 Z" fill="#1f5c3a"/>
    <path d="M 300 356 l 5 11 l 12 1.5 l -9 8 l 3 12 l -11 -6.5 l -11 6.5 l 3 -12 l -9 -8 l 12 -1.5 z" fill="#ffd166" stroke="#c9853a" stroke-width="1.8" stroke-linejoin="round"/>
    ${bauble(278, 404, 6, '#d64545')}${bauble(322, 404, 6, '#ffd166')}${bauble(300, 428, 6, '#3ec6b8')}
  </g>
  ${garland(30, 300, 330, 8, true, uid)}
  ${garland(300, 570, 330, 8, true, uid)}
  ${xWeatherSnow(opts, 7)}
  ${cats(opts)}
</svg>`;
}

// ================= popups =================
function popupShell(uid, title, inner, B, opts) {
  return `<svg viewBox="0 0 600 450" role="img" aria-label="${title}">
  <defs>${xGlowDefs(uid)}</defs>
  <rect width="600" height="450" fill="#22344c"/>
  <rect y="372" width="600" height="78" fill="#4a3226"/>
  ${garland(16, 584, 18, 11, opts.lights !== false, uid)}
  ${inner}
  ${cats(opts)}
</svg>`;
}

export function renderXmasWardrobe(B, opts = {}) {
  const uid = `xw${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let ornaments = '';
  const cols = ['#d64545', '#ffd166', '#3ec6b8', '#ff9dd2', '#7ab8ff', '#ff9a3d'];
  for (let i = 0; i < (D('ornaments') ? 4 : 6); i++) ornaments += bauble(120 + i * 44, 128, 13, cols[i]);
  return popupShell(uid, 'Wardrobe close-up', `
  <rect x="60" y="56" width="480" height="330" rx="14" fill="#5d3820" stroke="${XSO}" stroke-width="3.4"/>
  <rect x="78" y="74" width="444" height="294" rx="10" fill="#3a2718"/>
  <rect x="78" y="168" width="444" height="12" fill="#6e4525"/>
  <rect x="78" y="272" width="444" height="12" fill="#6e4525"/>
  ${ornaments}
  ${giftBox(150, 268, 1, D('giftribbon') ? '#2e7d4f' : '#d64545', D('giftribbon') ? '#ff9dd2' : '#ffd166')}
  ${D('giftgone') ? '' : giftBox(268, 268, 0.88, '#3a7bd5', '#fff6ec')}
  ${giftBox(380, 268, 0.95, '#e8b44a', '#d64545')}
  <g transform="translate(478 224)">
    <circle cx="-22" cy="-34" r="13" fill="#c98a4b" stroke="${XSO}" stroke-width="2.6"/>
    <circle cx="22" cy="-34" r="13" fill="#c98a4b" stroke="${XSO}" stroke-width="2.6"/>
    <ellipse cx="0" cy="8" rx="30" ry="34" fill="${D('teddy') ? '#8d9bb0' : '#c98a4b'}" stroke="${XSO}" stroke-width="2.8"/>
    <circle cx="0" cy="-30" r="24" fill="${D('teddy') ? '#8d9bb0' : '#c98a4b'}" stroke="${XSO}" stroke-width="2.8"/>
    <ellipse cx="0" cy="-20" rx="11" ry="8" fill="#f4e3c1"/>
    <circle cx="-8" cy="-34" r="3" fill="#33222e"/><circle cx="8" cy="-34" r="3" fill="#33222e"/>
    <path d="M -16 -52 q 16 -14 32 0 l -4 -16 h -24z" fill="#d64545" stroke="${XSO}" stroke-width="2.4"/>
    <rect x="-19" y="-56" width="38" height="9" rx="4.5" fill="#fff6ec" stroke="${XSO}" stroke-width="2.2"/>
  </g>
  ${giftBox(150, 366, 0.9, '#b8568e', '#7ae0a3')}
  <g transform="translate(272 322) rotate(${D('cardtilt') ? 14 : 0})">
    <rect x="-34" y="-26" width="68" height="52" rx="6" fill="#fff6ec" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M 0 8 l -14 -16 q 7 -8 14 0 q 7 -8 14 0 z" fill="#d64545"/>
    <path d="M -22 16 h 44" stroke="#c9b896" stroke-width="3.4" stroke-linecap="round"/>
  </g>
  <g transform="translate(392 330)">
    <path d="M 0 -30 q 22 4 20 30 l 8 16 h -56 l 8 -16 q -2 -26 20 -30z" fill="#ffd166" stroke="${XSO}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="0" cy="24" r="${D('bell') ? 7 : 11}" fill="#e8b44a" stroke="${XSO}" stroke-width="2.4"/>
    <path d="M -14 -30 q 14 -16 28 0" fill="none" stroke="#2e7d4f" stroke-width="5"/>
  </g>
  ${candyCane(478, 332, 1, 10)}${candyCane(508, 336, 0.85, -8)}`, B, opts);
}

export function renderXmasDrawer(B, opts = {}) {
  const uid = `xd${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  let candies = '';
  for (let i = 0; i < (D('candies2') ? 3 : 6); i++) {
    candies += `<circle cx="${428 + (i % 3) * 30}" cy="${150 + Math.floor(i / 3) * 34}" r="12" fill="${['#ff7a7a', '#7ae0a3', '#ffd166'][i % 3]}" stroke="${XSO}" stroke-width="2.2"/>`;
  }
  let cookies = '';
  for (let i = 0; i < (D('drawercookies') ? 3 : 5); i++) {
    cookies += `<circle cx="${128 + i * 46}" cy="330" r="17" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
      <circle cx="${122 + i * 46}" cy="324" r="2.6" fill="#5d3820"/><circle cx="${134 + i * 46}" cy="336" r="2.6" fill="#5d3820"/>`;
  }
  return popupShell(uid, 'Desk drawer close-up', `
  <rect x="60" y="56" width="480" height="330" rx="14" fill="#6e4525" stroke="${XSO}" stroke-width="3.4"/>
  <rect x="78" y="74" width="444" height="294" rx="10" fill="#7d5230"/>
  <path d="M 78 200 h 444 M 300 74 v 294" stroke="#5d3820" stroke-width="4"/>
  ${candyCane(140, 140, 1.15, -10)}${candyCane(190, 146, 1, 8)}${D('canegone') ? '' : candyCane(238, 140, 1.1, -4)}
  <g transform="translate(150 300)"><rect x="-52" y="-34" width="104" height="68" rx="8" fill="#fff6ec" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M -52 -34 L 0 6 L 52 -34" fill="none" stroke="#c9b896" stroke-width="3"/>
    <path d="M 0 26 l -13 -15 q 6.5 -7.5 13 0 q 6.5 -7.5 13 0 z" fill="${D('seal') ? '#ffd166' : '#d64545'}"/></g>
  ${cookies}
  <rect x="404" y="104" width="104" height="84" rx="12" fill="#cfe8f2" opacity="0.55" stroke="${XSO}" stroke-width="2.8"/>
  ${candies}
  <rect x="398" y="92" width="116" height="16" rx="7" fill="${D('jarlid') ? '#2e7d4f' : '#d64545'}" stroke="${XSO}" stroke-width="2.6"/>
  ${D('keygone') ? '' : `<g transform="translate(368 300) rotate(24)">
    <circle cx="0" cy="-26" r="15" fill="none" stroke="#ffd166" stroke-width="7"/>
    <path d="M 0 -11 v 52 M 0 24 h 16 M 0 40 h 13" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/>
  </g>`}
  ${stocking(452, 252, '#d64545', -6)}${stocking(508, 252, '#2e7d4f', 6)}
  <g transform="translate(368 140)">
    <circle cx="0" cy="0" r="30" fill="#bfe0f2" opacity="0.6" stroke="${XSO}" stroke-width="2.8"/>
    <path d="M -14 18 L 0 -18 L 14 18 Z" fill="#2e7d4f"/>
    <circle cx="0" cy="-20" r="4" fill="#ffd166"/>
    ${[[ -18, -6], [16, 4], [-8, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#ffffff"/>`).join('')}
    <rect x="-20" y="26" width="40" height="12" rx="4" fill="#8a2f3a" stroke="${XSO}" stroke-width="2.2"/>
  </g>`, B, opts);
}

export function renderXmasBed(B, opts = {}) {
  const uid = `xb${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  return popupShell(uid, 'Under the bed close-up', `
  <path d="M 300 30 L 470 300 Q 300 258 130 300 Z" fill="#2e7d4f" stroke="${XSO}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M 170 268 q 130 40 260 0" fill="none" stroke="#e8b44a" stroke-width="3.4" stroke-dasharray="2 9" stroke-linecap="round"/>
  ${[[210, 190], [300, 160], [390, 196], [258, 238], [348, 240]].map(([x, y], i) => bauble(x, y, 11, ['#d64545', '#ffd166', '#3ec6b8', '#ff9dd2', '#7ab8ff'][i])).join('')}
  ${giftBox(140, 392, 1.05, D('treegift') ? '#3a7bd5' : '#d64545', '#ffd166')}
  ${giftBox(262, 398, 0.92, '#2e7d4f', '#ff9dd2')}
  ${giftBox(376, 394, 1, '#e8b44a', '#d64545')}
  ${D('train') ? '' : `<g transform="translate(486 378)">
    <rect x="-44" y="-26" width="58" height="30" rx="6" fill="#d64545" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="14" y="-42" width="30" height="46" rx="6" fill="#2e7d4f" stroke="${XSO}" stroke-width="2.6"/>
    <rect x="-36" y="-44" width="14" height="20" fill="#3a2a2a" stroke="${XSO}" stroke-width="2.2"/>
    <circle cx="-28" cy="8" r="10" fill="#3a2a2a"/><circle cx="2" cy="8" r="10" fill="#3a2a2a"/><circle cx="30" cy="8" r="10" fill="#3a2a2a"/>
    <circle cx="-28" cy="8" r="4" fill="#ffd166"/><circle cx="2" cy="8" r="4" fill="#ffd166"/><circle cx="30" cy="8" r="4" fill="#ffd166"/>
  </g>`}
  <g transform="translate(486 300)">
    <circle cx="-18" cy="-28" r="11" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
    <circle cx="18" cy="-28" r="11" fill="#c98a4b" stroke="${XSO}" stroke-width="2.4"/>
    <ellipse cx="0" cy="10" rx="${D('teddysize') ? 20 : 28}" ry="${D('teddysize') ? 22 : 32}" fill="#c98a4b" stroke="${XSO}" stroke-width="2.8"/>
    <circle cx="0" cy="-24" r="21" fill="#c98a4b" stroke="${XSO}" stroke-width="2.8"/>
    <ellipse cx="0" cy="-15" rx="10" ry="7.4" fill="#f4e3c1"/>
    <circle cx="-7" cy="-28" r="2.8" fill="#33222e"/><circle cx="7" cy="-28" r="2.8" fill="#33222e"/>
    <path d="M -14 -42 q 14 -12 28 0 l -3 -14 h -22z" fill="#d64545" stroke="${XSO}" stroke-width="2.2"/>
  </g>
  ${candyCane(92, 330, 0.95, -12)}
  <g transform="translate(300 330)">
    <rect x="-30" y="-22" width="60" height="44" rx="6" fill="#fff6ec" stroke="${XSO}" stroke-width="2.6"/>
    <path d="M 0 6 l -12 -14 q 6 -7 12 0 q 6 -7 12 0 z" fill="${D('treecard') ? '#3ec6b8' : '#d64545'}"/>
  </g>`, B, opts);
}

export function renderXmasView(view, B, opts = {}) {
  if (view === 'yard') return renderXmasStreet(B, opts);
  if (view === 'square') return renderXmasSquare(B, opts);
  if (view === 'shop') return renderXmasShop(B, opts);
  if (view === 'sky') return renderXmasSky(B, opts);
  if (view === 'wardrobe') return renderXmasWardrobe(B, opts);
  if (view === 'drawer') return renderXmasDrawer(B, opts);
  if (view === 'bed') return renderXmasBed(B, opts);
  return renderXmasMain(B, opts);
}
