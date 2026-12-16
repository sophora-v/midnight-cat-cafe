// Midnight Cat Café — procedural SVG scenes.
// One shared renderScene(level, variant) draws both pictures; the DIFFS table
// below is the single source of truth for where the 7 differences per level
// live on the 600x450 logical canvas, so art and hit-testing cannot drift.

export const W = 600;
export const H = 450;

// Difficulty mix per level: 2 easy, 3 medium, 2 hard.
// Types cover colour, disappearance, addition, offset, size, count, detail.
const DIFF_TEMPLATE = [
  { id: 'cup',    x: 262, y: 304, radius: 37, difficulty: 'easy',   type: 'colour' },
  { id: 'lamp',   x: 360, y: 84,  radius: 41, difficulty: 'easy',   type: 'disappear' },
  { id: 'bird',   x: 194, y: 200, radius: 35, difficulty: 'medium', type: 'addition' },
  { id: 'frame',  x: 514, y: 132, radius: 43, difficulty: 'medium', type: 'offset' },
  { id: 'moon',   x: 150, y: 100, radius: 41, difficulty: 'medium', type: 'size' },
  { id: 'leaves', x: 72,  y: 180, radius: 35, difficulty: 'hard',   type: 'count' },
  { id: 'tail',   x: 200, y: 388, radius: 37, difficulty: 'hard',   type: 'detail' },
];

export const LEVELS = [
  {
    id: 'cafe',
    name: { en: 'Midnight Cat Café', zh: '深夜猫咪咖啡馆' },
    sign: 'CAT CAFÉ',
    extra: 'cafe',
    pal: {
      wall: '#232946', wall2: '#1a1f3a', floor: '#4a3226', floor2: '#3a271d',
      wood: '#7a4a2b', woodDark: '#5d3820', cream: '#f4e3c1', accent: '#ffb454',
      teal: '#3ec6b8', sky: '#101736', sky2: '#1d2a5e', moon: '#ffe9a8',
      curtain: '#8e3b5e', rug: '#5e2f4a',
    },
    diffs: DIFF_TEMPLATE.map((d) => ({ ...d, desc: {
      cup: 'The mug turns from red to blue', lamp: 'The middle pendant lamp is gone',
      bird: 'A little bird appears on the sill', frame: 'The picture frame tilts',
      moon: 'The moon shrinks', leaves: 'The plant gains a fourth leaf',
      tail: "The black cat's tail curls the other way",
    }[d.id] })),
  },
  {
    id: 'bakery',
    name: { en: 'Dawn Bakery Window', zh: '黎明面包房' },
    sign: 'BAKERY',
    extra: 'bakery',
    pal: {
      wall: '#4a2c33', wall2: '#38202a', floor: '#5a3a28', floor2: '#472c1e',
      wood: '#8a5a33', woodDark: '#6b4426', cream: '#ffe8c8', accent: '#ffcf6e',
      teal: '#7fd1c0', sky: '#3a2a5e', sky2: '#c96f4a', moon: '#ffd98a',
      curtain: '#b8563f', rug: '#6e3a3a',
    },
    diffs: DIFF_TEMPLATE.map((d) => ({ ...d, desc: {
      cup: 'The mug turns from red to blue', lamp: 'The middle pendant lamp is gone',
      bird: 'A robin appears on the sill', frame: 'The menu frame tilts',
      moon: 'The rising sun shrinks', leaves: 'The herb pot gains a fourth leaf',
      tail: "The black cat's tail curls the other way",
    }[d.id] })),
  },
  {
    id: 'garden',
    name: { en: 'Moonlit Tea Garden', zh: '月下茶庭' },
    sign: 'TEA GARDEN',
    extra: 'garden',
    pal: {
      wall: '#17352f', wall2: '#102722', floor: '#3d3325', floor2: '#2f281d',
      wood: '#6e4f2e', woodDark: '#523b22', cream: '#eef3d0', accent: '#ffd166',
      teal: '#5fd68a', sky: '#0d2438', sky2: '#175263', moon: '#fff3b0',
      curtain: '#2e7d6b', rug: '#274e3d',
    },
    diffs: DIFF_TEMPLATE.map((d) => ({ ...d, desc: {
      cup: 'The tea cup turns from red to blue', lamp: 'The middle lantern is gone',
      bird: 'A sparrow appears on the sill', frame: 'The hanging scroll tilts',
      moon: 'The moon shrinks', leaves: 'The bamboo shoot gains a fourth leaf',
      tail: "The black cat's tail curls the other way",
    }[d.id] })),
  },
];

const stars = [
  [58, 66], [86, 128], [118, 58], [196, 70], [208, 132], [66, 168],
  [128, 160], [176, 176], [96, 96], [214, 100],
];

function catSitting(x, y, s, body, belly, tailDir, eye) {
  // Sitting cat facing the viewer; tailDir +1 curls right-up, -1 curls left-down.
  const tail = tailDir > 0
    ? `M ${x + 34 * s} ${y + 38 * s} q ${44 * s} ${2 * s} ${40 * s} ${-34 * s} q ${-2 * s} ${-18 * s} ${-16 * s} ${-20 * s}`
    : `M ${x + 34 * s} ${y + 38 * s} q ${46 * s} ${14 * s} ${52 * s} ${34 * s} q ${3 * s} ${14 * s} ${-10 * s} ${16 * s}`;
  return `<g>
    <path d="${tail}" fill="none" stroke="${body}" stroke-width="${13 * s}" stroke-linecap="round"/>
    <ellipse cx="${x}" cy="${y + 26 * s}" rx="${38 * s}" ry="${34 * s}" fill="${body}"/>
    <ellipse cx="${x}" cy="${y + 36 * s}" rx="${20 * s}" ry="${22 * s}" fill="${belly}"/>
    <circle cx="${x}" cy="${y - 18 * s}" r="${27 * s}" fill="${body}"/>
    <path d="M ${x - 24 * s} ${y - 34 * s} l ${4 * s} ${-20 * s} l ${16 * s} ${12 * s} z" fill="${body}"/>
    <path d="M ${x + 24 * s} ${y - 34 * s} l ${-4 * s} ${-20 * s} l ${-16 * s} ${12 * s} z" fill="${body}"/>
    <path d="M ${x - 19 * s} ${y - 36 * s} l ${2 * s} ${-11 * s} l ${9 * s} ${7 * s} z" fill="#f2a7b8"/>
    <path d="M ${x + 19 * s} ${y - 36 * s} l ${-2 * s} ${-11 * s} l ${-9 * s} ${7 * s} z" fill="#f2a7b8"/>
    <circle cx="${x - 10 * s}" cy="${y - 20 * s}" r="${3.4 * s}" fill="${eye}"/>
    <circle cx="${x + 10 * s}" cy="${y - 20 * s}" r="${3.4 * s}" fill="${eye}"/>
    <path d="M ${x - 3 * s} ${y - 11 * s} q ${3 * s} ${3 * s} ${6 * s} 0" fill="none" stroke="${eye}" stroke-width="${1.8 * s}" stroke-linecap="round"/>
    <g stroke="${belly}" stroke-width="${1.4 * s}" stroke-linecap="round" opacity="0.8">
      <path d="M ${x - 26 * s} ${y - 12 * s} l ${-13 * s} ${-3 * s}"/><path d="M ${x - 26 * s} ${y - 7 * s} l ${-13 * s} ${2 * s}"/>
      <path d="M ${x + 26 * s} ${y - 12 * s} l ${13 * s} ${-3 * s}"/><path d="M ${x + 26 * s} ${y - 7 * s} l ${13 * s} ${2 * s}"/>
    </g>
    <ellipse cx="${x - 18 * s}" cy="${y + 58 * s}" rx="${11 * s}" ry="${6 * s}" fill="${body}"/>
    <ellipse cx="${x + 18 * s}" cy="${y + 58 * s}" rx="${11 * s}" ry="${6 * s}" fill="${body}"/>
  </g>`;
}

function catSleeping(x, y, s, body, stripe) {
  return `<g>
    <ellipse cx="${x}" cy="${y}" rx="${46 * s}" ry="${20 * s}" fill="${body}"/>
    <path d="M ${x - 30 * s} ${y - 12 * s} q ${6 * s} ${10 * s} 0 ${20 * s}" fill="none" stroke="${stripe}" stroke-width="${4 * s}" stroke-linecap="round"/>
    <path d="M ${x - 12 * s} ${y - 16 * s} q ${6 * s} ${12 * s} 0 ${24 * s}" fill="none" stroke="${stripe}" stroke-width="${4 * s}" stroke-linecap="round"/>
    <circle cx="${x + 38 * s}" cy="${y - 4 * s}" r="${17 * s}" fill="${body}"/>
    <path d="M ${x + 26 * s} ${y - 16 * s} l ${2 * s} ${-12 * s} l ${10 * s} ${8 * s} z" fill="${body}"/>
    <path d="M ${x + 48 * s} ${y - 16 * s} l ${-2 * s} ${-12 * s} l ${-10 * s} ${8 * s} z" fill="${body}"/>
    <path d="M ${x + 30 * s} ${y - 4 * s} q ${4 * s} ${3 * s} ${8 * s} 0 M ${x + 42 * s} ${y - 4 * s} q ${4 * s} ${3 * s} ${8 * s} 0" fill="none" stroke="#4a3a30" stroke-width="${1.8 * s}" stroke-linecap="round"/>
    <path d="M ${x - 44 * s} ${y + 8 * s} q ${-16 * s} ${8 * s} ${-6 * s} ${16 * s}" fill="none" stroke="${body}" stroke-width="${9 * s}" stroke-linecap="round"/>
    <text x="${x + 58 * s}" y="${y - 26 * s}" font-size="${15 * s}" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text>
    <text x="${x + 68 * s}" y="${y - 40 * s}" font-size="${20 * s}" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text>
  </g>`;
}

function lamp(x, pal, lantern) {
  if (lantern) {
    return `<g>
      <line x1="${x}" y1="0" x2="${x}" y2="46" stroke="#2c2118" stroke-width="3"/>
      <circle cx="${x}" cy="84" r="46" fill="${pal.accent}" opacity="0.16"/>
      <ellipse cx="${x}" cy="84" rx="25" ry="31" fill="#ffdf9e"/>
      <ellipse cx="${x}" cy="84" rx="25" ry="31" fill="none" stroke="#c9853a" stroke-width="2.5"/>
      <path d="M ${x - 25} 84 h 50 M ${x - 21} 66 q 21 9 42 0 M ${x - 21} 102 q 21 -9 42 0" fill="none" stroke="#c9853a" stroke-width="2"/>
      <rect x="${x - 9}" y="48" width="18" height="7" rx="2" fill="#8a5a2b"/>
      <line x1="${x}" y1="115" x2="${x}" y2="132" stroke="#c94f4f" stroke-width="3"/>
      <circle cx="${x}" cy="136" r="4" fill="#c94f4f"/>
    </g>`;
  }
  return `<g>
    <line x1="${x}" y1="0" x2="${x}" y2="52" stroke="#141824" stroke-width="3.5"/>
    <circle cx="${x}" cy="92" r="48" fill="${pal.accent}" opacity="0.15"/>
    <path d="M ${x - 30} 92 L ${x - 13} 52 h 26 L ${x + 30} 92 z" fill="#2e7d6b"/>
    <path d="M ${x - 30} 92 L ${x - 13} 52 h 26 L ${x + 30} 92 z" fill="none" stroke="#1d5247" stroke-width="2.5"/>
    <ellipse cx="${x}" cy="92" rx="30" ry="6" fill="#ffd98a"/>
    <circle cx="${x}" cy="97" r="8" fill="#fff0c0"/>
  </g>`;
}

function extras(level, pal) {
  if (level.extra === 'bakery') {
    let loaves = '';
    for (let i = 0; i < 4; i++) {
      const x = 262 + i * 44;
      loaves += `<ellipse cx="${x}" cy="206" rx="19" ry="11" fill="#d99a55"/>
        <path d="M ${x - 10} 200 q 5 -5 10 0 M ${x + 1} 199 q 5 -5 10 0" fill="none" stroke="#a96f35" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    let awning = '';
    for (let i = 0; i < 8; i++) {
      awning += `<path d="M ${236 + i * 46} 0 h 46 l -6 15 h -34 z" fill="${i % 2 ? '#f4e3c1' : '#b8563f'}"/>`;
    }
    return `${awning}<rect x="238" y="216" width="196" height="9" rx="3" fill="${pal.woodDark}"/>${loaves}`;
  }
  if (level.extra === 'garden') {
    let bamboo = '';
    for (const [x, h] of [[252, 150], [272, 190], [292, 132]]) {
      bamboo += `<rect x="${x}" y="${330 - h}" width="9" height="${h}" rx="4" fill="#3f9e63"/>
        <path d="M ${x} ${330 - h * 0.66} h 9 M ${x} ${330 - h * 0.33} h 9" stroke="#2c7a49" stroke-width="3"/>
        <path d="M ${x + 4} ${330 - h} q -22 -12 -34 -4 q 16 12 34 4 M ${x + 5} ${336 - h} q 20 -16 34 -10 q -13 15 -34 10" fill="#57c47e"/>`;
    }
    let flies = '';
    for (const [x, y] of [[330, 150], [452, 120], [398, 196], [540, 226], [312, 238]]) {
      flies += `<circle cx="${x}" cy="${y}" r="7" fill="#ffe98a" opacity="0.25"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff3a0"/>`;
    }
    return `${bamboo}${flies}
      <g><rect x="548" y="300" width="34" height="52" rx="5" fill="#8d99a6"/>
      <path d="M 540 300 h 50 l -8 -18 h -34 z" fill="#6e7b88"/>
      <rect x="556" y="312" width="18" height="20" rx="3" fill="#ffe9a8"/></g>`;
  }
  // cafe: shelf jars + string lights
  let jars = '';
  const jarCols = ['#c96f4a', '#3ec6b8', '#e8b44a', '#b8568e'];
  for (let i = 0; i < 4; i++) {
    const x = 258 + i * 46;
    jars += `<rect x="${x}" y="186" width="30" height="34" rx="6" fill="${jarCols[i]}" opacity="0.92"/>
      <rect x="${x + 3}" y="178" width="24" height="9" rx="3" fill="#5d3820"/>
      <rect x="${x + 5}" y="194" width="20" height="14" rx="2" fill="#f4e3c1" opacity="0.85"/>`;
  }
  let bulbs = '';
  for (let i = 0; i < 7; i++) {
    const x = 248 + i * 54;
    const y = 128 + Math.sin(i * 1.1) * 7;
    bulbs += `<circle cx="${x}" cy="${y}" r="10" fill="#ffcf6e" opacity="0.22"/><circle cx="${x}" cy="${y}" r="4" fill="#ffe3a0"/>`;
  }
  return `<path d="M 238 122 Q 410 148 580 118" fill="none" stroke="#141824" stroke-width="2.5"/>${bulbs}
    <rect x="244" y="220" width="196" height="9" rx="3" fill="${pal.woodDark}"/>${jars}`;
}

export function renderScene(level, variant) {
  const p = level.pal;
  const B = variant === 'B';
  const moonR = B ? 19 : 28;
  const cupCol = B ? '#3a7bd5' : '#d64545';
  const frameRot = B ? 9 : 0;
  const leafCount = B ? 4 : 3;
  const tailDir = B ? -1 : 1;
  const uid = `${level.id}${variant}`;

  let leafSvg = '';
  const leafAngles = [-52, -18, 18, 52];
  for (let i = 0; i < leafCount; i++) {
    leafSvg += `<path d="M 72 196 q ${leafAngles[i] * 0.55} -34 ${leafAngles[i] * 0.8} -44 q 4 26 ${-leafAngles[i] * 0.35} 44 z" fill="${i % 2 ? '#4caf6d' : '#3d9e5f'}"/>`;
  }

  const bird = B ? `<g>
      <ellipse cx="194" cy="202" rx="17" ry="13" fill="#5aa9e6"/>
      <circle cx="207" cy="192" r="10" fill="#5aa9e6"/>
      <path d="M 216 192 l 11 3 l -11 5 z" fill="#ffb454"/>
      <circle cx="209" cy="190" r="2.2" fill="#14202e"/>
      <ellipse cx="190" cy="203" rx="10" ry="7" fill="#3a7bd5"/>
      <path d="M 179 198 l -15 -7 l 4 13 z" fill="#3a7bd5"/>
      <path d="M 190 215 v 7 M 200 215 v 7" stroke="#8a5a2b" stroke-width="2.4" stroke-linecap="round"/>
    </g>` : '';

  const lampMid = B ? '' : lamp(360, p, level.extra === 'garden');

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${level.name.en} picture ${variant}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.wall}"/><stop offset="1" stop-color="${p.wall2}"/>
    </linearGradient>
    <linearGradient id="sky${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.sky}"/><stop offset="1" stop-color="${p.sky2}"/>
    </linearGradient>
    <clipPath id="win${uid}"><rect x="44" y="52" width="174" height="160" rx="10"/></clipPath>
  </defs>

  <rect width="600" height="450" fill="url(#wall${uid})"/>
  <rect y="356" width="600" height="94" fill="${p.floor}"/>
  ${[372, 394, 416, 438].map((y) => `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="${p.floor2}" stroke-width="3"/>`).join('')}
  <ellipse cx="310" cy="416" rx="215" ry="27" fill="${p.rug}"/>
  <ellipse cx="310" cy="416" rx="178" ry="19" fill="none" stroke="${p.cream}" stroke-width="2.5" opacity="0.35"/>

  <!-- window with moon -->
  <rect x="36" y="44" width="190" height="176" rx="14" fill="${p.woodDark}"/>
  <g clip-path="url(#win${uid})">
    <rect x="44" y="52" width="174" height="160" fill="url(#sky${uid})"/>
    ${stars.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#e8ecff" opacity="0.85"/>`).join('')}
    <circle cx="150" cy="100" r="${moonR + 12}" fill="${p.moon}" opacity="0.18"/>
    <circle cx="150" cy="100" r="${moonR}" fill="${p.moon}"/>
    <circle cx="${150 - moonR * 0.35}" cy="${100 - moonR * 0.2}" r="${moonR * 0.18}" fill="#e8cf8a"/>
    <circle cx="${150 + moonR * 0.3}" cy="${100 + moonR * 0.35}" r="${moonR * 0.13}" fill="#e8cf8a"/>
    <path d="M 44 212 Q 100 168 150 196 Q 196 172 218 196 L 218 212 Z" fill="#16224a"/>
    <path d="M 44 52 h 34 l -8 160 h -26 z" fill="${p.curtain}" opacity="0.95"/>
    <path d="M 218 52 h -30 l 7 160 h 23 z" fill="${p.curtain}" opacity="0.95"/>
  </g>
  <line x1="131" y1="52" x2="131" y2="212" stroke="${p.woodDark}" stroke-width="7"/>
  <rect x="28" y="218" width="206" height="13" rx="4" fill="${p.wood}"/>

  <!-- plant on the sill (leaf count differs) -->
  ${leafSvg}
  <path d="M 52 196 h 40 l -5 26 h -30 z" fill="#c96f4a"/>
  <rect x="49" y="190" width="46" height="9" rx="3" fill="#a9552f"/>
  ${bird}

  <!-- hanging sign -->
  <g>
    <line x1="300" y1="0" x2="312" y2="14" stroke="#141824" stroke-width="2.5"/>
    <line x1="452" y1="0" x2="440" y2="14" stroke="#141824" stroke-width="2.5"/>
    <rect x="292" y="14" width="168" height="38" rx="10" fill="#2b1d16"/>
    <rect x="292" y="14" width="168" height="38" rx="10" fill="none" stroke="${p.accent}" stroke-width="2.5"/>
    <text x="376" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="20" letter-spacing="3" fill="${p.cream}">${level.sign}</text>
  </g>

  ${lamp(268, p, level.extra === 'garden')}
  ${lampMid}
  ${lamp(452, p, level.extra === 'garden')}

  ${extras(level, p)}

  <!-- picture frame (tilts in B) -->
  <g transform="rotate(${frameRot} 514 132)">
    <rect x="468" y="94" width="92" height="76" rx="6" fill="#2b1d16"/>
    <rect x="476" y="102" width="76" height="60" rx="4" fill="#f4e3c1"/>
    <circle cx="496" cy="122" r="11" fill="#ffb454"/>
    <path d="M 476 162 L 502 132 L 522 148 L 536 136 L 552 162 Z" fill="#3e7d5b"/>
    <path d="M 524 118 q 6 -7 12 0 q 6 -7 12 0" fill="none" stroke="#4a3a30" stroke-width="2.4" stroke-linecap="round"/>
  </g>

  <!-- menu board -->
  <g>
    <rect x="478" y="196" width="96" height="86" rx="7" fill="#20302a"/>
    <rect x="478" y="196" width="96" height="86" rx="7" fill="none" stroke="${p.wood}" stroke-width="4"/>
    <text x="526" y="220" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="${p.cream}">MENU</text>
    ${[234, 248, 262].map((y, i) => `<line x1="492" y1="${y}" x2="${548 - i * 12}" y2="${y}" stroke="#cfe3d8" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`).join('')}
  </g>

  <!-- counter -->
  <rect x="214" y="330" width="366" height="104" rx="8" fill="${p.woodDark}"/>
  ${[248, 330, 412, 494].map((x) => `<rect x="${x}" y="348" width="62" height="66" rx="6" fill="none" stroke="${p.wood}" stroke-width="4"/>`).join('')}
  <rect x="202" y="316" width="390" height="19" rx="7" fill="${p.wood}"/>
  <rect x="202" y="316" width="390" height="7" rx="3" fill="#96683d"/>

  <!-- cake stand -->
  <g>
    <line x1="338" y1="316" x2="338" y2="292" stroke="#c9ccd6" stroke-width="5"/>
    <ellipse cx="338" cy="292" rx="34" ry="7" fill="#e8ecf4"/>
    <path d="M 312 292 a 26 20 0 0 1 52 0 z" fill="#f2a7b8"/>
    <circle cx="338" cy="268" r="6" fill="#d64545"/>
    <path d="M 338 262 q 3 -7 9 -8" fill="none" stroke="#3d9e5f" stroke-width="2.5"/>
  </g>

  <!-- espresso machine -->
  <g>
    <rect x="468" y="252" width="94" height="64" rx="9" fill="#9aa3b2"/>
    <rect x="468" y="252" width="94" height="16" rx="8" fill="#6e7787"/>
    <circle cx="486" cy="260" r="4" fill="#d64545"/><circle cx="502" cy="260" r="4" fill="#57c47e"/>
    <rect x="498" y="276" width="34" height="12" rx="4" fill="#4a5160"/>
    <path d="M 515 288 v 12" stroke="#4a5160" stroke-width="6" stroke-linecap="round"/>
    <path d="M 508 306 q -4 -8 0 -14 M 522 306 q 4 -8 0 -14" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
    <rect x="478" y="304" width="74" height="9" rx="3" fill="#4a5160"/>
  </g>

  <!-- the mug (colour differs) -->
  <g>
    <path d="M 252 282 q -5 -10 0 -18 M 268 282 q 5 -10 0 -18" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
    <path d="M 242 290 h 42 l -4 27 h -34 z" fill="${cupCol}"/>
    <path d="M 284 295 q 17 3 13 13 q -3 9 -16 7" fill="none" stroke="${cupCol}" stroke-width="6"/>
    <ellipse cx="263" cy="290" rx="21" ry="5" fill="#6b4226"/>
    <path d="M 254 302 q 4 -5 8 0 q 4 -5 8 0" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="262" cy="320" rx="27" ry="4.5" fill="#e8ecf4"/>
  </g>

  <!-- books + sugar jar on the counter -->
  <g>
    <rect x="384" y="300" width="52" height="11" rx="3" fill="#3a7bd5"/>
    <rect x="388" y="289" width="46" height="11" rx="3" fill="#b8568e"/>
    <rect x="392" y="278" width="38" height="11" rx="3" fill="#3ec6b8"/>
  </g>

  <!-- cats: black sitter (tail differs), sleeping white, grey on a stool -->
  ${catSitting(148, 366, 1.05, '#2c2c38', '#e8e4da', tailDir, '#ffd166')}
  ${catSleeping(404, 300, 0.82, '#f0e6d8', '#d9a05b')}
  <g>
    <rect x="516" y="392" width="56" height="10" rx="4" fill="${p.wood}"/>
    <line x1="526" y1="402" x2="520" y2="434" stroke="${p.woodDark}" stroke-width="7" stroke-linecap="round"/>
    <line x1="562" y1="402" x2="568" y2="434" stroke="${p.woodDark}" stroke-width="7" stroke-linecap="round"/>
  </g>
  ${catSitting(544, 352, 0.72, '#8d99a6', '#eef1f4', 1, '#22303c')}

  <!-- floor plant + scattered paw prints -->
  <g>
    <path d="M 24 418 h 42 l -6 26 h -30 z" fill="#8e5a3b"/>
    <path d="M 45 418 q -26 -30 -40 -34 q 6 28 40 34 M 45 418 q -4 -38 6 -52 q 12 24 -6 52 M 45 418 q 24 -28 40 -30 q -4 26 -40 30" fill="#3d9e5f"/>
  </g>
  <g fill="#ffffff" opacity="0.14">
    <ellipse cx="300" cy="428" rx="8" ry="6"/><ellipse cx="330" cy="438" rx="8" ry="6"/>
    <ellipse cx="362" cy="428" rx="8" ry="6"/>
  </g>
</svg>`;
}
