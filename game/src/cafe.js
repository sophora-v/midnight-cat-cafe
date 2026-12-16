// Level 1 — Midnight Cat Café, rebuilt as a living, explorable scene.
//
// The main room is dense and warm (deep teal-blue night against amber
// lamplight, dark outlines everywhere). Four places can be opened:
//   wardrobe / drawer / under the bed  -> a close-up popup in the centre
//   the arched door                    -> the starry yard outside
// Differences hide in the main room (3) and inside those places (4), so
// finding them all means exploring. The hero cats (cats.js) wander the
// main room on their own schedules; they never carry a difference.
//
// Every view is drawn in the same 600x450 logical space, so main.js can
// use one tap/marker system for the room, the yard and the popups.

import { W, H } from './scene-size.js';
import { gingerCat, greyCat, blackCat } from './cats.js';

const SO = '#2c1e2a'; // scene outline, kin to the cats' outline

// Clickable places (no penalty, ever). Coordinates per view.
// `box` is the gold-edge outline [cx, cy, w, h, corner] drawn around
// the item itself so players can see what is tappable; it is purely
// a hint, identical in A and B, never a difference.
export const CAFE_ZONES = {
  main: [
    { id: 'wardrobe', x: 64, y: 216, r: 74, box: [64, 222, 98, 252, 14] },
    { id: 'door', x: 354, y: 222, r: 66, box: [354, 228, 92, 216, 46] },
    { id: 'drawer', x: 445, y: 361, r: 52, box: [445, 362, 142, 60, 12] },
    { id: 'bed', x: 103, y: 404, r: 66, box: [104, 402, 190, 74, 16] },
    { id: 'switch', x: 402, y: 232, r: 30, box: [402, 232, 30, 40, 9] },
  ],
  yard: [
    { id: 'door', x: 76, y: 250, r: 66, box: [76, 254, 90, 212, 45] },
    { id: 'fire', x: 296, y: 356, r: 62, box: [296, 370, 154, 98, 24] },
    { id: 'pond', x: 502, y: 398, r: 58, box: [502, 406, 172, 78, 39] },
  ],
  wardrobe: [], drawer: [], bed: [],
};

function steamWisp(x, y, s = 1) {
  return `<g class="steam" fill="none" stroke="#ffffff" stroke-width="${3 * s}" stroke-linecap="round">
    <path d="M ${x - 8 * s} ${y} q ${-6 * s} ${-12 * s} 0 ${-22 * s}"/>
    <path d="M ${x + 8 * s} ${y} q ${6 * s} ${-12 * s} 0 ${-22 * s}"/>
  </g>`;
}

function jar(x, y, w, h, col, label = true) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" stroke="${SO}" stroke-width="2.4"/>
    <rect x="${x + 3}" y="${y - 8}" width="${w - 6}" height="9" rx="3" fill="#5d3820" stroke="${SO}" stroke-width="2"/>
    ${label ? `<rect x="${x + 5}" y="${y + h * 0.34}" width="${w - 10}" height="${h * 0.34}" rx="2" fill="#f7ead0" opacity="0.92"/>` : ''}
    <rect x="${x + 4}" y="${y + 4}" width="5" height="${h - 12}" rx="2.5" fill="#ffffff" opacity="0.28"/>
  </g>`;
}

function bookRow(x, y, cols) {
  let s = '', cx = x;
  for (const [w, h, col] of cols) {
    s += `<rect x="${cx}" y="${y - h}" width="${w}" height="${h}" rx="2.5" fill="${col}" stroke="${SO}" stroke-width="2.2"/>
      <line x1="${cx + 3}" y1="${y - h + 7}" x2="${cx + w - 3}" y2="${y - h + 7}" stroke="#f7ead0" stroke-width="2.4" opacity="0.8"/>`;
    cx += w + 3;
  }
  return s;
}

function plant(x, y, s = 1, pot = '#c96f4a') {
  return `<g class="plant-sway">
    <path d="M ${x} ${y} q ${-26 * s} ${-26 * s} ${-38 * s} ${-30 * s} q ${4 * s} ${24 * s} ${38 * s} ${30 * s}
             M ${x} ${y} q ${-4 * s} ${-36 * s} ${6 * s} ${-50 * s} q ${12 * s} ${22 * s} ${-6 * s} ${50 * s}
             M ${x} ${y} q ${24 * s} ${-24 * s} ${38 * s} ${-26 * s} q ${-2 * s} ${22 * s} ${-38 * s} ${26 * s}" fill="#3f9e63" stroke="${SO}" stroke-width="2"/>
    <path d="M ${x - 17 * s} ${y} h ${34 * s} l ${-4 * s} ${24 * s} h ${-26 * s} z" fill="${pot}" stroke="${SO}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="${x - 19 * s}" y="${y - 6 * s}" width="${38 * s}" height="${8 * s}" rx="3" fill="#a9552f" stroke="${SO}" stroke-width="2"/>
  </g>`;
}

// Soft radial glows (bright centre fading to transparent) replace the old
// hard-edged translucent discs. Each view defines its own gradient ids.
function glowDefs(uid) {
  const g = (name, col, a) => `<radialGradient id="${name}${uid}">
      <stop offset="0" stop-color="${col}" stop-opacity="${a}"/>
      <stop offset="0.45" stop-color="${col}" stop-opacity="${a * 0.45}"/>
      <stop offset="1" stop-color="${col}" stop-opacity="0"/>
    </radialGradient>`;
  return g('glowWarm', '#ffb454', 0.5) + g('glowMoon', '#ffe9a8', 0.42)
    + g('glowFire', '#ff9a3d', 0.55) + g('glowStar', '#ffd166', 0.85)
    + g('glowBulb', '#ffcf6e', 0.6) + g('glowFly', '#ffe98a', 0.8)
    + g('glowSwitch', '#ffd98a', 0.75);
}

function pendant(x, lights, shade = '#2e7d6b', uid = '') {
  return `<g>
    <line x1="${x}" y1="0" x2="${x}" y2="46" stroke="#141824" stroke-width="3.5"/>
    ${lights ? `<circle class="soft-glow lamp-glow" cx="${x}" cy="86" r="64" fill="url(#glowWarm${uid})"/>` : ''}
    <path d="M ${x - 31} 86 L ${x - 13} 46 h 26 L ${x + 31} 86 z" fill="${shade}" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="${x}" cy="86" rx="31" ry="6.5" fill="${lights ? '#ffd98a' : '#8a7a5e'}" stroke="${SO}" stroke-width="2.2"/>
    <circle cx="${x}" cy="92" r="8" fill="${lights ? '#fff0c0' : '#6e6250'}"/>
  </g>`;
}

function stringLights(x1, x2, y, n, lights, uid = '') {
  let bulbs = '';
  for (let i = 0; i < n; i++) {
    const bx = x1 + (x2 - x1) * (i / (n - 1));
    const by = y + Math.sin(i * 1.15) * 6 + 8;
    bulbs += `<g class="twinkle" style="animation-delay:${(i * 0.33).toFixed(2)}s">
      ${lights ? `<circle class="soft-glow" cx="${bx}" cy="${by}" r="15" fill="url(#glowBulb${uid})"/>` : ''}
      <circle cx="${bx}" cy="${by}" r="4.2" fill="${lights ? '#ffe3a0' : '#7a6e58'}" stroke="${SO}" stroke-width="1.4"/></g>`;
  }
  return `<path d="M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 26} ${x2} ${y}" fill="none" stroke="#141824" stroke-width="2.4"/>${bulbs}`;
}

// ================= main room =================
export function renderCafeMain(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `cm${B ? 'B' : 'A'}`;
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const cupCol = D('cup') ? '#3a7bd5' : '#d64545';
  const frameRot = D('frame') ? 9 : 0;
  const saturnR = D('saturn') ? 11 : 17;

  const stars = [[150, 66], [176, 104], [146, 140], [196, 60], [232, 96], [282, 150], [160, 182], [246, 178]];
  let shelfJars = '';
  const jarCols = ['#c96f4a', '#3ec6b8', '#e8b44a', '#b8568e', '#7fb069', '#e07a5f'];
  for (let i = 0; i < 5; i++) { if (D('shelfjar') && i === 3) continue; shelfJars += jar(414 + i * 34, 104, 24, 32, jarCols[i]); }

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Midnight Cat Café picture ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d3a4a"/><stop offset="0.7" stop-color="#17303f"/><stop offset="1" stop-color="#12242f"/>
    </linearGradient>
    <linearGradient id="sky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#101736"/><stop offset="1" stop-color="#24356e"/>
    </linearGradient>
    <clipPath id="win${uid}"><rect x="136" y="50" width="158" height="158" rx="10"/></clipPath>
    ${glowDefs(uid)}
    <radialGradient id="warm${uid}" cx="0.5" cy="0.32" r="0.85">
      <stop offset="0" stop-color="#ffb454" stop-opacity="${lights ? 0.20 : 0}"/>
      <stop offset="1" stop-color="#ffb454" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="600" height="450" fill="url(#wall${uid})"/>
  ${[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="356" stroke="#0f2230" stroke-width="3" opacity="0.55"/>`).join('')}
  <rect y="356" width="600" height="94" fill="#4a3226"/>
  ${[374, 396, 418, 440].map((y) => `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="#38261b" stroke-width="3"/>`).join('')}
  <ellipse cx="292" cy="424" rx="128" ry="24" fill="#6e3550" stroke="${SO}" stroke-width="2.4"/>
  <ellipse cx="292" cy="424" rx="102" ry="17" fill="none" stroke="#f4e3c1" stroke-width="2.4" opacity="0.4"/>
  <ellipse cx="292" cy="424" rx="70" ry="11" fill="none" stroke="#ffb454" stroke-width="2" opacity="0.35"/>

  <!-- wardrobe (open me) -->
  <g>
    <rect x="16" y="64" width="96" height="304" rx="10" fill="#6b4226" stroke="${SO}" stroke-width="3"/>
    <rect x="22" y="88" width="84" height="274" rx="7" fill="#2e1c12"/>
    <path d="M 34 120 h 60 M 34 150 h 60" stroke="#4a2e1c" stroke-width="7"/>
    <path d="M 44 124 l -8 44 h 18 z M 66 124 l -8 44 h 18 z M 88 124 l -8 44 h 18 z" fill="#5a3d5e" opacity="0.85"/>
    <rect x="16" y="64" width="96" height="20" rx="10" fill="#7d4f2e" stroke="${SO}" stroke-width="2.6"/>
    <g class="wardrobe-door wardrobe-door-l">
      <rect x="18" y="86" width="45" height="280" rx="7" fill="#75502e" stroke="${SO}" stroke-width="2.6"/>
      <rect x="26" y="96" width="30" height="120" rx="6" fill="none" stroke="#8a5f36" stroke-width="3.4"/>
      <rect x="26" y="232" width="30" height="118" rx="6" fill="none" stroke="#8a5f36" stroke-width="3.4"/>
      <circle cx="56" cy="222" r="5.5" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    </g>
    <g class="wardrobe-door wardrobe-door-r">
      <rect x="65" y="86" width="45" height="280" rx="7" fill="#75502e" stroke="${SO}" stroke-width="2.6"/>
      <rect x="72" y="96" width="30" height="120" rx="6" fill="none" stroke="#8a5f36" stroke-width="3.4"/>
      <rect x="72" y="232" width="30" height="118" rx="6" fill="none" stroke="#8a5f36" stroke-width="3.4"/>
      <circle cx="72" cy="222" r="5.5" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    </g>
    <path d="M 40 150 q 5 -6 10 0 q 5 -6 10 0" fill="none" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
    <g fill="#ffd166" opacity="0.9"><ellipse cx="87" cy="142" rx="6" ry="5"/><circle cx="79" cy="134" r="2.6"/><circle cx="85" cy="131.5" r="2.6"/><circle cx="91" cy="132" r="2.6"/><circle cx="96" cy="135" r="2.6"/></g>
  </g>

  <!-- night window: crescent moon, saturn ornament, stars -->
  <rect x="128" y="42" width="174" height="176" rx="14" fill="#5d3820" stroke="${SO}" stroke-width="3"/>
  <g clip-path="url(#win${uid})">
    <rect x="136" y="50" width="158" height="158" fill="url(#sky${uid})"/>
    ${stars.map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${(i * 0.4).toFixed(1)}s" cx="${x}" cy="${y}" r="2.1" fill="#e8ecff"/>`).join('')}
    <path d="M 196 74 a 30 30 0 1 0 14 52 a 24 24 0 1 1 -14 -52z" fill="#ffe9a8" ${D('moon') ? 'transform="translate(52 26) scale(0.72)"' : ''}/>
    <circle class="soft-glow" cx="182" cy="102" r="56" fill="url(#glowMoon${uid})"/>
    <path d="M 136 208 Q 180 172 222 194 Q 262 176 294 196 L 294 208 Z" fill="#16224a"/>
    <g fill="#0e1836"><rect x="150" y="176" width="16" height="32"/><rect x="238" y="168" width="18" height="40"/><rect x="264" y="182" width="13" height="26"/></g>
    <g fill="#ffd98a"><rect x="155" y="184" width="4" height="5"/><rect x="244" y="178" width="4" height="5"/><rect x="268" y="190" width="4" height="5"/></g>
    <path d="M 136 50 h 30 l -7 158 h -23 z" fill="#8e3b5e" stroke="${SO}" stroke-width="2"/>
    <path d="M 294 50 h -27 l 6 158 h 21 z" fill="#8e3b5e" stroke="${SO}" stroke-width="2"/>
  </g>
  <line x1="215" y1="50" x2="215" y2="208" stroke="#5d3820" stroke-width="7"/>
  <line x1="136" y1="129" x2="294" y2="129" stroke="#5d3820" stroke-width="6"/>
  <!-- hanging saturn ornament -->
  <g class="ornament-sway">
    <line x1="262" y1="50" x2="262" y2="66" stroke="#cfd8ff" stroke-width="1.8"/>
    <ellipse cx="262" cy="84" rx="${saturnR * 1.75}" ry="${saturnR * 0.5}" fill="none" stroke="#e8b44a" stroke-width="3.4" transform="rotate(-16 262 84)"/>
    <circle cx="262" cy="84" r="${saturnR}" fill="#e8a75c" stroke="${SO}" stroke-width="2.4"/>
    <path d="M ${262 - saturnR} 80 q ${saturnR} 6 ${saturnR * 2} 0" fill="none" stroke="#c47b35" stroke-width="3"/>
  </g>
  <rect x="120" y="216" width="190" height="12" rx="4" fill="#7a4a2b" stroke="${SO}" stroke-width="2.4"/>
  ${plant(152, 214, 0.62, D('plantpot') ? '#3a7bd5' : '#c96f4a')}
  <g>${jar(262, 188, 24, 28, '#3ec6b8')}</g>

  <!-- arched door to the yard (open me) -->
  <g>
    <path d="M 318 336 V 150 a 36 42 0 0 1 72 0 V 336 Z" fill="#141c38" stroke="${SO}" stroke-width="3"/>
    <g class="door-leaf">
    <path d="M 328 336 V 152 a 26 32 0 0 1 52 0 V 336 Z" fill="#7a4a2b" stroke="${SO}" stroke-width="2.4"/>
    <circle cx="354" cy="168" r="19" fill="#1d2a5e" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="347" cy="162" r="2" fill="#e8ecff"/><circle cx="360" cy="158" r="1.7" fill="#e8ecff"/><circle cx="356" cy="174" r="1.8" fill="#e8ecff"/>
    <path d="M 362 158 a 9 9 0 1 0 4 15 a 7 7 0 1 1 -4 -15z" fill="#ffe9a8"/>
    <rect x="338" y="204" width="32" height="52" rx="6" fill="none" stroke="#5d3820" stroke-width="3.4"/>
    <rect x="338" y="268" width="32" height="52" rx="6" fill="none" stroke="#5d3820" stroke-width="3.4"/>
    <circle cx="374" cy="240" r="6" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    ${D('wreath') ? '' : `<g class="wreath">
      <circle cx="354" cy="222" r="15" fill="none" stroke="#3f9e63" stroke-width="7"/>
      <circle cx="343" cy="212" r="3.4" fill="#ff7d9c"/><circle cx="365" cy="212" r="3.4" fill="#ffd166"/><circle cx="354" cy="235" r="3.4" fill="#ff7d9c"/>
    </g>`}
    </g>
    <rect x="310" y="334" width="88" height="10" rx="4" fill="#96683d" stroke="${SO}" stroke-width="2.2"/>
  </g>

  <!-- shelves, menu, frame (right wall) -->
  <rect x="404" y="136" width="182" height="9" rx="3" fill="#5d3820" stroke="${SO}" stroke-width="2.2"/>
  ${shelfJars}
  <rect x="404" y="196" width="86" height="9" rx="3" fill="#5d3820" stroke="${SO}" stroke-width="2.2"/>
  ${bookRow(410, 196, [[13, 34, '#b8568e'], [11, 28, '#7fb069'], [14, 38, '#3ec6b8'], [11, 30, D('book') ? '#e8b44a' : '#3a7bd5'], [13, 35, '#ff9ec4']])}
  <g transform="rotate(${D('menu') ? -8 : 0} 542 172)">
    <rect x="500" y="148" width="84" height="48" rx="7" fill="#20302a" stroke="#7a4a2b" stroke-width="4"/>
    <text x="542" y="168" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#f4e3c1">MENU</text>
    ${[178, 188].map((y, i) => `<line x1="514" y1="${y}" x2="${562 - i * 14}" y2="${y}" stroke="#cfe3d8" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`).join('')}
  </g>
  <!-- picture frame (difference: tilt) -->
  <g transform="rotate(${frameRot} 536 228)">
    <rect x="502" y="202" width="68" height="52" rx="6" fill="#2b1d16" stroke="${SO}" stroke-width="2.6"/>
    <rect x="509" y="209" width="54" height="38" rx="4" fill="#f4e3c1"/>
    <circle cx="524" cy="222" r="8" fill="#ffb454"/>
    <path d="M 509 247 L 528 228 L 542 238 L 552 230 L 563 247 Z" fill="#3e7d5b"/>
  </g>

  ${pendant(474, lights, D('pendant') ? '#b8568e' : '#2e7d6b', uid)}
  ${stringLights(120, 312, 18, 7, lights, uid)}
  ${stringLights(396, 592, 22, 7, lights, uid)}

  <!-- counter with drawer (open me), coffee machine, cake, mug -->
  <g>
    <rect x="392" y="316" width="200" height="118" rx="8" fill="#5d3820" stroke="${SO}" stroke-width="3"/>
    <rect x="406" y="332" width="78" height="58" rx="7" fill="#2e1c12"/>
    <g class="drawer-front">
      <rect x="404" y="330" width="82" height="62" rx="7" fill="#6b4226" stroke="${SO}" stroke-width="2.6"/>
      <rect x="413" y="339" width="64" height="44" rx="5" fill="none" stroke="#8a5f36" stroke-width="3.2"/>
      <rect x="428" y="356" width="34" height="9" rx="4.5" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    </g>
    <rect x="498" y="330" width="82" height="62" rx="7" fill="none" stroke="#7a4a2b" stroke-width="3.4"/>
    <circle cx="508" cy="361" r="4.5" fill="#ffd166" stroke="${SO}" stroke-width="1.8"/>
    <rect x="404" y="402" width="176" height="22" rx="6" fill="none" stroke="#7a4a2b" stroke-width="3"/>
    <rect x="384" y="302" width="212" height="18" rx="7" fill="#7a4a2b" stroke="${SO}" stroke-width="2.6"/>
    <rect x="384" y="302" width="212" height="7" rx="3" fill="#96683d"/>
  </g>
  <g>
    <rect x="398" y="248" width="76" height="54" rx="9" fill="#9aa3b2" stroke="${SO}" stroke-width="2.6"/>
    <rect x="398" y="248" width="76" height="15" rx="7" fill="#6e7787" stroke="${SO}" stroke-width="2.2"/>
    <circle cx="412" cy="255" r="3.6" fill="#d64545"/><circle cx="426" cy="255" r="3.6" fill="${D('machine') ? '#e8b44a' : '#57c47e'}"/>
    <rect x="424" y="270" width="28" height="11" rx="4" fill="#4a5160"/>
    <path d="M 438 281 v 10" stroke="#4a5160" stroke-width="6" stroke-linecap="round"/>
    ${steamWisp(438, 300, 0.7)}
  </g>
  <g>
    <line x1="492" y1="302" x2="492" y2="290" stroke="#c9ccd6" stroke-width="5"/>
    <ellipse cx="492" cy="290" rx="30" ry="6" fill="#e8ecf4" stroke="${SO}" stroke-width="2"/>
    <path d="M 470 290 a 22 17 0 0 1 44 0 z" fill="#f2a7b8" stroke="${SO}" stroke-width="2.4"/>
    <circle cx="492" cy="269" r="5.5" fill="#d64545" stroke="${SO}" stroke-width="1.8"/>
    ${D('cake') ? `<circle cx="476" cy="278" r="5" fill="#d64545" stroke="${SO}" stroke-width="1.8"/><circle cx="508" cy="278" r="5" fill="#d64545" stroke="${SO}" stroke-width="1.8"/>` : ''}
  </g>
  <!-- mug (difference: colour) -->
  <g>
    ${steamWisp(540, 268, 0.9)}
    <path d="M 523 276 h 36 l -3.5 24 h -29 z" fill="${cupCol}" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 559 280 q 15 3 11.5 11.5 q -2.6 8 -14 6" fill="none" stroke="${cupCol}" stroke-width="6"/>
    <ellipse cx="541" cy="276" rx="18" ry="4.6" fill="#6b4226"/>
    <path d="M 533 287 q 4 -4.5 8 0 q 4 -4.5 8 0" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  <!-- stools -->
  ${(D('stools') ? [438] : [438, 512]).map((x) => `<g>
    <ellipse cx="${x}" cy="404" rx="27" ry="8" fill="#8a5a33" stroke="${SO}" stroke-width="2.4"/>
    <line x1="${x - 16}" y1="408" x2="${x - 21}" y2="438" stroke="#5d3820" stroke-width="7" stroke-linecap="round"/>
    <line x1="${x + 16}" y1="408" x2="${x + 21}" y2="438" stroke="#5d3820" stroke-width="7" stroke-linecap="round"/>
  </g>`).join('')}

  <!-- cat bed / daybed (look underneath) -->
  <g>
    <rect x="20" y="392" width="166" height="30" rx="12" fill="#8e3b5e" stroke="${SO}" stroke-width="2.8"/>
    <rect x="20" y="378" width="166" height="24" rx="12" fill="#a84a6e" stroke="${SO}" stroke-width="2.8"/>
    <rect x="28" y="362" width="52" height="26" rx="11" fill="#f4e3c1" stroke="${SO}" stroke-width="2.6"/>
    ${D('cushion') ? `<rect x="128" y="356" width="46" height="26" rx="12" fill="#ffd166" stroke="${SO}" stroke-width="2.6" transform="rotate(-8 151 369)"/><path d="M 140 362 q 11 8 22 2" fill="none" stroke="#c9853a" stroke-width="2.6"/>` : ''}
    <g class="bed-blanket">
      <path d="M 96 378 q 44 -10 84 2 l -2 20 q -42 8 -82 -2 z" fill="#3ec6b8" stroke="${SO}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 104 386 q 36 -8 68 0" fill="none" stroke="#2e9e8f" stroke-width="3.4" stroke-dasharray="7 6"/>
    </g>
    <rect x="26" y="420" width="154" height="16" rx="5" fill="#241722"/>
    <circle cx="52" cy="428" r="3" fill="#ffd166" opacity="0.85"/><circle cx="150" cy="428" r="3" fill="#ffd166" opacity="0.85"/>
  </g>
  ${plant(230, 428, 0.6)}
  <g fill="#ffffff" opacity="0.13">
    <ellipse cx="238" cy="440" rx="7" ry="5"/><ellipse cx="264" cy="446" rx="7" ry="5"/><ellipse cx="330" cy="442" rx="7" ry="5"/>
  </g>

  <rect width="600" height="450" fill="url(#warm${uid})" pointer-events="none"/>
  ${lights ? '' : '<rect class="night-veil" width="600" height="450" fill="#0a1030" opacity="0.55" pointer-events="none"/>'}

  <!-- light switch (click me), drawn over the furniture it sits
       beside: faint breathing glow hints it is tappable; identical
       on both sides, never a difference -->
  <g>
    <circle class="switch-glow${lights ? '' : ' switch-glow-dark'}" cx="402" cy="233" r="35" fill="url(#glowSwitch${uid})"/>
    <rect x="390" y="216" width="24" height="34" rx="6" fill="#f4e3c1" stroke="${SO}" stroke-width="2.6"/>
    <rect x="397" y="${lights ? 222 : 232}" width="10" height="13" rx="3" fill="${lights ? '#ffb454' : '#8a7a5e'}" stroke="${SO}" stroke-width="2"/>
  </g>

  <!-- star night-light: identical while the lights are on; switch them
       off and one side keeps glowing (difference: needs the dark) -->
  <g class="night-lamp">
    ${lights ? '' : (D('nightlamp') ? '' : `<circle class="soft-glow lamp-glow" cx="258" cy="296" r="58" fill="url(#glowStar${uid})"/>`)}
    <rect x="248" y="318" width="20" height="12" rx="4" fill="#f4e3c1" stroke="${SO}" stroke-width="2.2"/>
    <path d="M 258 268 l 8.6 18.4 20.2 2.4 -14.9 13.8 4 19.9 -17.9 -10 -17.9 10 4 -19.9 -14.9 -13.8 20.2 -2.4z"
      fill="${lights ? '#e8dcc0' : (D('nightlamp') ? '#4a4a5e' : '#ffe9a8')}" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="252" cy="294" r="2.2" fill="#8a6a3a"/><circle cx="264" cy="294" r="2.2" fill="#8a6a3a"/>
    <path d="M 252 302 q 6 4 12 0" fill="none" stroke="#8a6a3a" stroke-width="2.2" stroke-linecap="round"/>
  </g>
  ${lights ? '' : `<g fill="#a8f0d8" opacity="0.75">
    ${[[238, 428], [252, 404], [240, 380], [254, 356], [246, 334]].map(([x, y]) =>
      `<g><ellipse cx="${x}" cy="${y}" rx="6" ry="4.6"/><circle cx="${x - 6}" cy="${y - 5}" r="2.2"/><circle cx="${x}" cy="${y - 7}" r="2.2"/><circle cx="${x + 6}" cy="${y - 5}" r="2.2"/></g>`).join('')}
  </g>`}

  <!-- the residents: positioned every frame by main.js -->
  ${gingerCat()}${greyCat()}${blackCat()}
  ${lights ? '' : '<polygon points="150,60 294,60 420,450 190,450" fill="#bcd2ff" opacity="0.10" pointer-events="none"/>'}
</svg>`;
}

// ================= the yard (through the door) =================
export function renderCafeYard(B, opts = {}) {
  const lights = opts.lights !== false;
  const uid = `cy${B ? 'B' : 'A'}`;
  const stars = [[150, 50], [220, 84], [300, 44], [380, 70], [470, 40], [540, 84], [180, 130], [420, 120], [560, 150], [330, 110]];
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const bird = D('bird') ? `<g class="bird">
      <ellipse cx="452" cy="240" rx="16" ry="12" fill="#5aa9e6" stroke="${SO}" stroke-width="2.4"/>
      <circle cx="465" cy="230" r="9.5" fill="#5aa9e6" stroke="${SO}" stroke-width="2.4"/>
      <path d="M 474 230 l 11 3 l -11 5 z" fill="#ffb454" stroke="${SO}" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="467" cy="228" r="2.1" fill="#14202e"/>
      <ellipse cx="448" cy="241" rx="9.5" ry="6.5" fill="#3a7bd5"/>
      <path d="M 438 236 l -15 -7 l 4 13 z" fill="#3a7bd5" stroke="${SO}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M 448 252 v 8 M 458 252 v 8" stroke="#8a5a2b" stroke-width="2.4" stroke-linecap="round"/>
    </g>` : '';

  let fence = '';
  for (let x = 150; x < 592; x += 42) {
    fence += `<rect x="${x}" y="252" width="30" height="104" rx="7" fill="#6b4a30" stroke="${SO}" stroke-width="2.4"/>
      <path d="M ${x} 262 l 15 -14 l 15 14" fill="#7d5838" stroke="${SO}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  let grass = '';
  for (let i = 0; i < 15; i++) {
    const x = 18 + (i * 53) % 570, y = 392 + (i * 29) % 48;
    grass += `<path d="M ${x} ${y} q 3 -13 8 -17 M ${x + 7} ${y} q 0 -12 -4 -18" fill="none" stroke="#2e7d52" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  const flowers = [[210, 420, '#ff9ec4'], [252, 438, '#ffd166'], [392, 428, '#ff9ec4'], [150, 436, '#c4a8ff'], [430, 444, '#ffd166']]
    .filter((_, i) => !(D('flowers') && i === 2))
    .map(([x, y, c]) => `<g><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 12}" stroke="#2e7d52" stroke-width="2.6"/><circle cx="${x}" cy="${y - 16}" r="5.5" fill="${c}" stroke="${SO}" stroke-width="1.8"/><circle cx="${x}" cy="${y - 16}" r="2" fill="#fff3b0"/></g>`).join('');

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Café yard picture ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="night${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1533"/><stop offset="0.65" stop-color="#1a2a52"/><stop offset="1" stop-color="#23404a"/>
    </linearGradient>
    <linearGradient id="pond${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d5a66"/><stop offset="1" stop-color="#123a4d"/>
    </linearGradient>
    ${glowDefs(uid)}
  </defs>
  <rect width="600" height="450" fill="url(#night${uid})"/>
  ${stars.map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${(i * 0.42).toFixed(1)}s" cx="${x}" cy="${y}" r="2.2" fill="#e8ecff"/>`).join('')}
  <circle class="soft-glow" cx="478" cy="86" r="74" fill="url(#glowMoon${uid})"/>
  <path d="M 500 52 a 38 38 0 1 0 18 66 a 30 30 0 1 1 -18 -66z" fill="#ffe9a8"/>
  <g class="ornament-sway">
    <ellipse cx="196" cy="92" rx="34" ry="10" fill="none" stroke="#e8b44a" stroke-width="4" transform="rotate(-16 196 92)"/>
    <circle cx="196" cy="92" r="19" fill="#e8a75c" stroke="${SO}" stroke-width="2.6"/>
    <path d="M 178 87 q 18 7 36 0" fill="none" stroke="#c47b35" stroke-width="3.4"/>
  </g>
  <path d="M 120 240 Q 260 180 400 224 Q 510 188 600 230 V 300 H 120 Z" fill="#12283a"/>

  <!-- café wall + door back inside -->
  <g>
    <rect x="0" y="96" width="148" height="354" fill="#2a3f4a" stroke="${SO}" stroke-width="3"/>
    ${[140, 196, 252, 308, 364].map((y) => `<line x1="0" y1="${y}" x2="148" y2="${y}" stroke="#1d3038" stroke-width="3"/>`).join('')}
    <path d="M -8 104 L 76 58 L 160 104 L 146 120 L 76 82 L 6 120 Z" fill="#7a3b3b" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 40 372 V 196 a 36 42 0 0 1 72 0 V 372 Z" fill="#2a1c10" stroke="${SO}" stroke-width="3"/>
    <g class="door-leaf">
    <path d="M 50 372 V 198 a 26 32 0 0 1 52 0 V 372 Z" fill="#8a5a33" stroke="${SO}" stroke-width="2.4"/>
    <circle cx="76" cy="214" r="18" fill="#ffd98a" stroke="${SO}" stroke-width="2.6"/>
    <path d="M 62 228 q 14 -18 28 0" fill="none" stroke="#c9853a" stroke-width="3"/>
    <rect x="60" y="250" width="32" height="48" rx="6" fill="none" stroke="#5d3820" stroke-width="3.4"/>
    <rect x="60" y="308" width="32" height="48" rx="6" fill="none" stroke="#5d3820" stroke-width="3.4"/>
    <circle cx="96" cy="282" r="6" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    </g>
    <rect x="26" y="370" width="100" height="11" rx="4" fill="#96683d" stroke="${SO}" stroke-width="2.2"/>
  </g>

  ${fence}
  <rect x="142" y="292" width="458" height="11" fill="#5d3f28" stroke="${SO}" stroke-width="2.2"/>
  ${bird}
  ${stringLights(150, 592, 196, 10, lights, uid)}

  <!-- tree -->
  <g>
    <path d="M 548 356 q -4 -70 8 -118 l 16 0 q 10 52 6 118 z" fill="#4a3226" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="562" cy="196" r="52" fill="#1d4a3a" stroke="${SO}" stroke-width="2.8"/>
    <circle cx="524" cy="226" r="36" fill="#256049" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="596" cy="232" r="34" fill="#1d4a3a" stroke="${SO}" stroke-width="2.6"/>
    <g fill="${D('treefruit') ? '#ff5d5d' : '#ffd166'}"><circle cx="540" cy="182" r="3.4"/><circle cx="578" cy="210" r="3.4"/><circle cx="552" cy="238" r="3.4"/></g>
  </g>

  <rect y="356" width="600" height="94" fill="#1d4034"/>
  <path d="M 0 356 Q 200 342 400 354 Q 520 346 600 356 V 450 H 0 Z" fill="#24503f"/>
  ${grass}${flowers}

  <!-- campfire: dies down and rekindles on its own; click to stoke -->
  <g>
    <ellipse cx="296" cy="402" rx="86" ry="17" fill="#173528"/>
    ${[228, 252, 340, 364].map((x, i) => `<ellipse cx="${x}" cy="${396 + (i % 2) * 9}" rx="17" ry="11" fill="#7d8a96" stroke="${SO}" stroke-width="2.4"/>`).join('')}
    <ellipse cx="296" cy="410" rx="24" ry="10" fill="#93a2ae" stroke="${SO}" stroke-width="2.4"/>
    <g stroke="#5d3820" stroke-width="11" stroke-linecap="round">
      <line x1="258" y1="396" x2="330" y2="380"/><line x1="332" y1="396" x2="262" y2="379"/>
    </g>
    <circle class="soft-glow fire-glow" cx="296" cy="356" r="92" fill="url(#glowFire${uid})"/>
    <g class="camp-flame">
      <path d="M 262 392 q 0 -52 24 -74 q 4 26 17 38 q 12 -22 9 -48 q 26 26 22 84 q -36 14 -72 0z" fill="#ff9a3d" stroke="${SO}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 280 392 q 2 -34 17 -48 q 14 15 15 48 q -16 8 -32 0z" fill="#ffd166"/>
      <path d="M 291 392 q 1 -20 8 -28 q 7 9 7 28 q -8 5 -15 0z" fill="#fff3b0"/>
    </g>
    <g class="embers" fill="#ffb454"><circle cx="282" cy="330" r="3"/><circle cx="306" cy="316" r="2.4"/><circle cx="296" cy="300" r="2"/></g>
    <g stroke="#8a5a33" stroke-width="4" stroke-linecap="round"><line x1="356" y1="402" x2="322" y2="356"/><line x1="238" y1="404" x2="270" y2="360"/></g>
    <rect x="322" y="332" width="17" height="15" rx="6" fill="${D('mallow') ? '#c9853a' : '#fff6e0'}" stroke="${SO}" stroke-width="2.2" transform="rotate(24 330 339)"/>
    <rect x="252" y="336" width="17" height="15" rx="6" fill="#fff6e0" stroke="${SO}" stroke-width="2.2" transform="rotate(-24 260 343)"/>
    <g><rect x="196" y="392" width="58" height="15" rx="7" fill="#7a5230" stroke="${SO}" stroke-width="2.4"/>${D('log') ? '' : `<rect x="338" y="392" width="58" height="15" rx="7" fill="#7a5230" stroke="${SO}" stroke-width="2.4"/>`}</g>
  </g>

  <!-- pond with a fish that leaps -->
  <g>
    <path d="M 424 398 Q 500 378 584 394 Q 600 420 576 438 Q 492 452 438 436 Q 414 418 424 398Z" fill="url(#pond${uid})" stroke="${SO}" stroke-width="2.6"/>
    <g class="ripple" fill="none" stroke="#bfe8ec" stroke-width="2.4" opacity="0.55">
      <ellipse cx="502" cy="414" rx="36" ry="8"/><ellipse cx="502" cy="414" rx="18" ry="4.5"/>
    </g>
    <ellipse cx="452" cy="424" rx="24" ry="8" fill="#2e7d52" stroke="${SO}" stroke-width="2"/>
    <circle cx="446" cy="417" r="6" fill="${D('lily') ? '#ffffff' : '#ff9ec4'}" stroke="${SO}" stroke-width="1.8"/>
    <ellipse cx="556" cy="406" rx="19" ry="7" fill="#2e7d52" stroke="${SO}" stroke-width="2"/>
    <g class="fish-jump">
      <path d="M -26 0 Q 0 -15 28 0 Q 0 13 -26 0Z" fill="#ff9a3d" stroke="${SO}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M -24 0 l -16 -11 v 22 z" fill="#f07f2e" stroke="${SO}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="16" cy="-3" r="3" fill="#22303c"/>
      <path d="M -2 -11 q 6 11 0 22" fill="none" stroke="#d96a1e" stroke-width="3"/>
      <ellipse cx="4" cy="3" rx="8" ry="4" fill="#ffd9a8" opacity="0.8"/>
    </g>
    <g class="splash" fill="#bfe8ec"><circle cx="486" cy="406" r="3.4"/><circle cx="502" cy="400" r="4"/><circle cx="518" cy="406" r="3.4"/></g>
  </g>

  ${D('mushroom') ? `<g><rect x="512" y="356" width="13" height="22" rx="6" fill="#f7ead0" stroke="${SO}" stroke-width="2.4"/>
    <path d="M 492 360 a 27 20 0 0 1 54 0 z" fill="#d64545" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="510" cy="348" r="4.4" fill="#fff6e0"/><circle cx="528" cy="354" r="3.4" fill="#fff6e0"/></g>` : ''}
  ${gingerCat()}${greyCat()}${blackCat()}
  <g class="fireflies" fill="#ffe98a">
    ${[[210, 300], [386, 282], [452, 322], [180, 340]].filter((_, i) => !(D('fireflies') && i === 0)).map(([x, y], i) =>
      `<g class="firefly" style="animation-delay:${(i * 0.8).toFixed(1)}s"><circle class="soft-glow" cx="${x}" cy="${y}" r="13" fill="url(#glowFly${uid})"/><circle cx="${x}" cy="${y}" r="2.8"/></g>`).join('')}
  </g>
</svg>`;
}

// ================= popups: wardrobe / drawer / under the bed =================
function popupFrame(uid, inner, title) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pop${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a2a3a"/><stop offset="1" stop-color="#2a1f2e"/>
    </linearGradient>
    ${glowDefs(uid)}
  </defs>
  <rect width="600" height="450" fill="url(#pop${uid})"/>
  ${inner}
</svg>`;
}

export function renderWardrobe(B, opts = {}) {
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const uid = `w${B ? 'B' : 'A'}`;
  const clothes = [
    [238, D('dress') ? '#3a7bd5' : '#b8568e', 'dress'], [282, '#3ec6b8', 'shirt'], [326, '#e8b44a', 'dress'],
    [370, '#7fb069', 'shirt'], [414, '#5aa9e6', 'dress'],
  ].filter((_, i) => !(D('shirts') && i === 3)).map(([x, col, kind]) => kind === 'dress'
    ? `<g><path d="M ${x} 128 l -15 15 l 9 11 l -20 74 h 52 l -20 -74 l 9 -11 z" fill="${col}" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
       <path d="M ${x - 22} 196 h 44" stroke="#ffffff" stroke-width="3.4" opacity="0.55"/></g>`
    : `<g><path d="M ${x - 20} 140 l 20 -12 l 20 12 l 10 26 l -16 6 v 56 h -28 v -56 l -16 -6 z" fill="${col}" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/></g>`).join('');
  const scarf = D('scarf') ? '' : `<g>
    <circle cx="196" cy="150" r="6" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    <path d="M 184 154 q 12 10 24 0 l 4 84 q -16 10 -32 0 z" fill="#d64545" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 182 196 h 28 M 183 220 h 26" stroke="#f4e3c1" stroke-width="4" opacity="0.8"/>
    <path d="M 186 240 v 12 M 196 243 v 12 M 206 240 v 12" stroke="#f4e3c1" stroke-width="3.4" stroke-linecap="round"/>
  </g>`;
  const inner = `
  <rect x="70" y="36" width="460" height="378" rx="16" fill="#6b4226" stroke="${SO}" stroke-width="3.4"/>
  <rect x="92" y="58" width="416" height="334" rx="10" fill="#4a2e1c" stroke="${SO}" stroke-width="2.6"/>
  <!-- open doors -->
  <g>
    <path d="M 92 58 L 34 84 V 392 L 92 392 Z" fill="#7d4f2e" stroke="${SO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 508 58 L 566 84 V 392 L 508 392 Z" fill="#7d4f2e" stroke="${SO}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="522" y="110" width="30" height="150" rx="14" fill="#bcd2e8" stroke="${SO}" stroke-width="2.6" transform="skewY(4)${D('mirror') ? ' rotate(7 537 185)' : ''}"/>
    <circle cx="86" cy="238" r="6" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
    <circle cx="514" cy="238" r="6" fill="#ffd166" stroke="${SO}" stroke-width="2"/>
  </g>
  <!-- top shelf: hats and boxes -->
  <rect x="100" y="122" width="400" height="10" rx="4" fill="#8a5f36" stroke="${SO}" stroke-width="2.2"/>
  <g>
    ${D('hatgone') ? '' : `<ellipse cx="152" cy="112" rx="34" ry="9" fill="${D('hat') ? '#ff9ec4' : '#e8b44a'}" stroke="${SO}" stroke-width="2.4"/>
    <path d="M 132 112 a 20 16 0 0 1 40 0 z" fill="${D('hat') ? '#ffb3c4' : '#f2c86e'}" stroke="${SO}" stroke-width="2.4"/>`}
    <rect x="206" y="82" width="62" height="40" rx="6" fill="${D('box') ? '#3ec6b8' : '#b8568e'}" stroke="${SO}" stroke-width="2.6"/>
    <rect x="206" y="96" width="62" height="8" fill="#f4e3c1" opacity="0.75"/>
    <rect x="284" y="90" width="52" height="32" rx="6" fill="#3ec6b8" stroke="${SO}" stroke-width="2.6"/>
    <ellipse cx="392" cy="112" rx="30" ry="8" fill="#8e3b5e" stroke="${SO}" stroke-width="2.4"/>
    <path d="M 376 112 a 16 20 0 0 1 32 0 z" fill="#a84a6e" stroke="${SO}" stroke-width="2.4"/>
    <circle cx="392" cy="94" r="6" fill="#ff7d9c" stroke="${SO}" stroke-width="2"/>
    ${jar(446, 84, 30, 38, '#e07a5f')}
  </g>
  <!-- hanging rail -->
  <line x1="112" y1="146" x2="492" y2="146" stroke="#c9ccd6" stroke-width="5" stroke-linecap="round"/>
  ${[238, 282, 326, 370, 414].map((x) => `<path d="M ${x} 146 v -8 q 0 -7 7 -7" fill="none" stroke="#c9ccd6" stroke-width="3"/>`).join('')}
  ${clothes}
  ${scarf}
  <!-- folded stack + shoes -->
  <g>
    <rect x="116" y="300" width="76" height="20" rx="7" fill="#5aa9e6" stroke="${SO}" stroke-width="2.6"/>
    <rect x="122" y="280" width="64" height="20" rx="7" fill="#ff9ec4" stroke="${SO}" stroke-width="2.6"/>
    <rect x="128" y="260" width="52" height="20" rx="7" fill="#ffe3a0" stroke="${SO}" stroke-width="2.6"/>
  </g>
  <g>
    ${[250, 306, 362, 418].map((x, i) => `<g>
      <path d="M ${x} 378 q 2 -22 20 -24 l 8 14 q 16 2 16 10 z" fill="${[D('shoes') ? '#3ec6b8' : '#d64545', '#3a7bd5', '#7fb069', '#e8b44a'][i]}" stroke="${SO}" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="${x - 2}" y="376" width="48" height="8" rx="4" fill="#f4e3c1" stroke="${SO}" stroke-width="2"/></g>`).join('')}
  </g>
  ${stringLights(110, 490, 58, 9, true, uid)}
  ${gingerCat()}${greyCat()}${blackCat()}`;
  return popupFrame(uid, inner, `Inside the wardrobe ${B ? 'B' : 'A'}`);
}

export function renderDrawer(B, opts = {}) {
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const uid = `d${B ? 'B' : 'A'}`;
  const spoonCount = D('spoons') ? 3 : 4;
  let spoons = '';
  for (let i = 0; i < spoonCount; i++) {
    const x = 196 + i * 38;
    spoons += `<g>
      <ellipse cx="${x}" cy="158" rx="13" ry="19" fill="#dfe6ee" stroke="${SO}" stroke-width="2.4"/>
      <ellipse cx="${x}" cy="158" rx="7.5" ry="13" fill="#b9c4d2"/>
      <rect x="${x - 3.4}" y="174" width="6.8" height="62" rx="3.4" fill="#c9d4e0" stroke="${SO}" stroke-width="2"/>
    </g>`;
  }
  const forks = (D('forks') ? [0, 1] : [0, 1, 2]).map((i) => {
    const x = 196 + i * 38;
    return `<g>
      <path d="M ${x - 10} 268 v 26 M ${x - 3.4} 268 v 26 M ${x + 3.4} 268 v 26 M ${x + 10} 268 v 26" stroke="#c9d4e0" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M ${x - 10} 294 q 10 12 20 0 l -6 14 h -8 z" fill="#c9d4e0" stroke="${SO}" stroke-width="2"/>
      <rect x="${x - 3.4}" y="306" width="6.8" height="44" rx="3.4" fill="#b9c4d2" stroke="${SO}" stroke-width="2"/>
    </g>`;
  }).join('');
  const candies = [[452, 168, '#ff7d9c'], [478, 156, '#ffd166'], [470, 186, '#7fe0a8'], [442, 192, '#5aa9e6'], [492, 180, '#c4a8ff'], [458, 142, '#ff9a3d']]
    .filter((_, i) => !(D('candies') && i >= 4))
    .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="${SO}" stroke-width="2.2"/><path d="M ${x - 6} ${y - 4} q 6 -5 12 0" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.75"/>`).join('');
  const inner = `
  <rect x="56" y="44" width="488" height="362" rx="18" fill="#7a4a2b" stroke="${SO}" stroke-width="3.4"/>
  <rect x="80" y="68" width="440" height="314" rx="12" fill="#96683d" stroke="${SO}" stroke-width="2.6"/>
  <rect x="96" y="84" width="408" height="282" rx="9" fill="#a97648" stroke="#7a4a2b" stroke-width="3"/>
  ${[130, 200, 270, 340].map((y) => `<line x1="96" y1="${y}" x2="504" y2="${y}" stroke="#96683d" stroke-width="3"/>`).join('')}
  <!-- cutlery tray -->
  <rect x="160" y="116" width="196" height="252" rx="12" fill="#6b4226" stroke="${SO}" stroke-width="2.8"/>
  <rect x="172" y="128" width="172" height="228" rx="9" fill="#7d4f2e" stroke="${SO}" stroke-width="2.2"/>
  <line x1="172" y1="252" x2="344" y2="252" stroke="#6b4226" stroke-width="6"/>
  ${spoons}${forks}
  <!-- candy jar -->
  <g>
    <rect x="420" y="122" width="76" height="104" rx="14" fill="#cfe8ec" opacity="0.5" stroke="${SO}" stroke-width="2.6"/>
    ${candies}
    <rect x="414" y="106" width="88" height="18" rx="8" fill="${D('candy') ? '#3ec6b8' : '#b8568e'}" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="458" cy="102" r="8" fill="${D('candy') ? '#7fe0d4' : '#ff7d9c'}" stroke="${SO}" stroke-width="2.2"/>
  </g>
  <!-- letters, keys, napkins, ribbon -->
  <g transform="rotate(-6 452 282)">
    <rect x="402" y="250" width="100" height="64" rx="7" fill="#f7ead0" stroke="${SO}" stroke-width="2.6"/>
    <path d="M 402 258 L 452 292 L 502 258" fill="none" stroke="#c9b48a" stroke-width="3"/>
    <path d="M 452 306 c -10 -8 -20 2 -12 10 l 12 9 l 12 -9 c 8 -8 -2 -18 -12 -10z" fill="${D('letter') ? '#e8b44a' : '#ff7d9c'}"/>
  </g>
  ${D('lettergone') ? '' : `<g transform="rotate(5 448 348)">
    <rect x="404" y="324" width="88" height="48" rx="7" fill="#e8f0f6" stroke="${SO}" stroke-width="2.4"/>
    <path d="M 404 330 L 448 356 L 492 330" fill="none" stroke="#a9b7c9" stroke-width="3"/>
  </g>`}
  <g>
    <circle cx="132" cy="142" r="16" fill="none" stroke="${D('keys') ? '#c9d4e0' : '#ffd166'}" stroke-width="6"/>
    <g stroke="#e8b44a" stroke-width="6" stroke-linecap="round">
      <line x1="143" y1="154" x2="158" y2="186"/><line x1="152" y1="176" x2="165" y2="170"/><line x1="148" y1="185" x2="161" y2="182"/>
    </g>
    <circle cx="122" cy="196" r="12" fill="none" stroke="#c9d4e0" stroke-width="5.4"/>
    <line x1="131" y1="206" x2="146" y2="230" stroke="#c9d4e0" stroke-width="5.4" stroke-linecap="round"/>
  </g>
  <g>
    <rect x="108" y="262" width="44" height="92" rx="8" fill="#f4e3c1" stroke="${SO}" stroke-width="2.6"/>
    <path d="M 108 284 h 44 M 108 306 h 44 M 108 328 h 44" stroke="#d9c49a" stroke-width="3.4"/>
    <path d="M 130 262 q -18 -22 -30 -12 q 2 16 30 12 M 130 262 q 18 -22 30 -12 q -2 16 -30 12" fill="${D('ribbon') ? '#3ec6b8' : '#ff7d9c'}" stroke="${SO}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="130" cy="262" r="6" fill="${D('ribbon') ? '#2e9e8f' : '#ff5d84'}" stroke="${SO}" stroke-width="2"/>
  </g>
  ${gingerCat()}${greyCat()}${blackCat()}
  <g fill="#ffd166"><path d="M 372 130 l 3 8 8 1 -6 6 2 8 -7 -4 -7 4 2 -8 -6 -6 8 -1z"/><path d="M 388 196 l 2.4 6.4 6.4 0.8 -4.8 4.8 1.6 6.4 -5.6 -3.2 -5.6 3.2 1.6 -6.4 -4.8 -4.8 6.4 -0.8z"/></g>`;
  return popupFrame(uid, inner, `Inside the drawer ${B ? 'B' : 'A'}`);
}

export function renderUnderBed(B, opts = {}) {
  const D = (id) => B && opts.diffs && opts.diffs.has(id);
  const uid = `b${B ? 'B' : 'A'}`;
  const yarnCol = D('yarn') ? '#3ec6b8' : '#ff7d9c';
  const yarn = (x, y, r, col) => `<g>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${SO}" stroke-width="2.6"/>
    <path d="M ${x - r} ${y - r * 0.3} q ${r} ${r * 0.7} ${r * 2} 0 M ${x - r * 0.8} ${y + r * 0.45} q ${r * 0.8} ${-r * 0.6} ${r * 1.6} 0 M ${x - r * 0.3} ${y - r} q ${r * 0.5} ${r} ${r * 0.2} ${r * 2}" fill="none" stroke="${SO}" stroke-width="2" opacity="0.35"/>
  </g>`;
  const inner = `
  <rect width="600" height="450" fill="#1c1626"/>
  <rect y="330" width="600" height="120" fill="#33241f"/>
  ${[356, 384, 412, 440].map((y) => `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="#261a16" stroke-width="3"/>`).join('')}
  <!-- bed above, blanket hanging down -->
  <rect x="0" y="0" width="600" height="96" fill="#8e3b5e" stroke="${SO}" stroke-width="3"/>
  <path d="M 0 96 q 40 34 84 8 q 44 30 92 6 q 48 28 96 4 q 48 26 96 2 q 48 24 96 0 q 44 22 84 2 q 30 14 52 0 V 0 H 0 Z" fill="#a84a6e" stroke="${SO}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M 30 40 h 540 M 30 66 h 540" stroke="#8e3b5e" stroke-width="5" stroke-dasharray="16 12" opacity="0.8"/>
  <rect x="36" y="96" width="26" height="250" rx="8" fill="#5d3820" stroke="${SO}" stroke-width="2.8"/>
  <rect x="538" y="96" width="26" height="250" rx="8" fill="#5d3820" stroke="${SO}" stroke-width="2.8"/>
  <!-- warm string light so it stays cosy, not scary -->
  ${stringLights(70, 530, 128, 9, true, uid)}
  <!-- shoebox -->
  <g>
    <rect x="84" y="268" width="150" height="76" rx="9" fill="${D('shoebox') ? '#3a7bd5' : '#b8568e'}" stroke="${SO}" stroke-width="3"/>
    <rect x="76" y="248" width="166" height="26" rx="9" fill="${D('shoebox') ? '#5aa9e6' : '#c96aa0'}" stroke="${SO}" stroke-width="3"/>
    <ellipse cx="159" cy="306" rx="34" ry="17" fill="#f7ead0" opacity="0.92"/>
    <g fill="#b8568e"><ellipse cx="159" cy="310" rx="9" ry="7"/><circle cx="146" cy="300" r="3.6"/><circle cx="154" cy="296.5" r="3.6"/><circle cx="164" cy="296.5" r="3.6"/><circle cx="172" cy="300" r="3.6"/></g>
  </g>
  <!-- story book -->
  <g transform="rotate(-7 300 330)">
    <rect x="252" y="300" width="96" height="62" rx="7" fill="${D('storybook') ? '#b8568e' : '#3a7bd5'}" stroke="${SO}" stroke-width="2.8"/>
    <rect x="262" y="310" width="76" height="42" rx="5" fill="#f7ead0"/>
    <path d="M 282 338 a 13 13 0 1 0 6 22 a 10 10 0 1 1 -6 -22z" fill="#e8b44a"/>
    <circle cx="322" cy="322" r="3" fill="#e8b44a"/><circle cx="312" cy="338" r="2.4" fill="#e8b44a"/>
  </g>
  <!-- yarn balls (difference: the big one's colour) -->
  ${yarn(392, 300, 34, yarnCol)}
  ${yarn(452, D('yarnsize') ? 312 : 322, D('yarnsize') ? 35 : 24, '#e8b44a')}
  ${yarn(340, 330, 19, '#7fb069')}
  <path d="M 392 334 q 30 30 84 22 q 40 -6 62 14" fill="none" stroke="${yarnCol}" stroke-width="4" stroke-linecap="round"/>
  <!-- toy mouse -->
  <g>
    <ellipse cx="508" cy="352" rx="30" ry="17" fill="${D('mouse') ? '#c4a8ff' : '#a9b7c9'}" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="532" cy="342" r="13" fill="${D('mouse') ? '#c4a8ff' : '#a9b7c9'}" stroke="${SO}" stroke-width="2.6"/>
    <circle cx="526" cy="330" r="7" fill="${D('mouse') ? '#c4a8ff' : '#a9b7c9'}" stroke="${SO}" stroke-width="2.2"/>
    <circle cx="526" cy="330" r="3.4" fill="#ff9ec4"/>
    <circle cx="537" cy="340" r="2.4" fill="#22303c"/>
    <circle cx="545" cy="346" r="3" fill="#ff8fa3"/>
    <path d="M 480 356 q -30 8 -44 -8" fill="none" stroke="#ff9ec4" stroke-width="4.4" stroke-linecap="round"/>
  </g>
  <!-- slippers -->
  <g>
    <path d="M 96 396 q 4 -26 34 -28 l 10 16 q 22 2 22 14 q 0 10 -14 10 h -40 q -12 0 -12 -12z" fill="${D('slippers') ? '#7fe0a8' : '#ff9ec4'}" stroke="${SO}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 176 402 q 4 -26 34 -28 l 10 16 q 22 2 22 14 q 0 10 -14 10 h -40 q -12 0 -12 -12z" fill="${D('slippers') ? '#a8ecc4' : '#ffb3c4'}" stroke="${SO}" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="128" cy="374" r="8" fill="#fff6e0" stroke="${SO}" stroke-width="2.2"/>
    <circle cx="208" cy="380" r="8" fill="#fff6e0" stroke="${SO}" stroke-width="2.2"/>
  </g>
  <!-- dust bunny, friendly -->
  ${D('dust') ? '' : `<g class="dust-bunny">
    <circle cx="282" cy="404" r="17" fill="#cfd4ee" opacity="0.9"/>
    <circle cx="266" cy="396" r="11" fill="#cfd4ee" opacity="0.9"/>
    <circle cx="298" cy="396" r="11" fill="#cfd4ee" opacity="0.9"/>
    <circle cx="276" cy="402" r="2.2" fill="#33222e"/><circle cx="288" cy="402" r="2.2" fill="#33222e"/>
    <path d="M 278 410 q 4 3 8 0" fill="none" stroke="#33222e" stroke-width="2" stroke-linecap="round"/>
  </g>`}
  ${gingerCat()}${greyCat()}${blackCat()}
  <g fill="#ffe98a">${[[150, 196], [330, 180], [470, 204]].map(([x, y], i) =>
    `<g class="firefly" style="animation-delay:${(i * 0.9).toFixed(1)}s"><circle class="soft-glow" cx="${x}" cy="${y}" r="12" fill="url(#glowFly${uid})"/><circle cx="${x}" cy="${y}" r="2.6"/></g>`).join('')}</g>`;
  return popupFrame(uid, inner, `Under the bed ${B ? 'B' : 'A'}`);
}

export function renderCafeView(view, B, opts = {}) {
  if (view === 'yard') return renderCafeYard(B, opts);
  if (view === 'wardrobe') return renderWardrobe(B, opts);
  if (view === 'drawer') return renderDrawer(B, opts);
  if (view === 'bed') return renderUnderBed(B, opts);
  return renderCafeMain(B, opts);
}
