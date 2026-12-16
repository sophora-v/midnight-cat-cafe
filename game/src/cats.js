// The three hero cats of Midnight Cat Café, drawn as layered procedural
// SVG string functions (owner's character spec, 2026-12-16).
//
// One design language for all three:
//   - local origin at the centre of the feet, y up is negative
//   - outline #33222e, stroke width 3, light from the upper-left
//     (soft highlight upper-left of head/body), soft ellipse shadow
//   - each cat split into tail-g / body-g / head-g / ear / eyes /
//     leg-l / leg-r groups so every part animates on its own
//   - four poses each (sit / walk / groom / sleep); CSS [data-pose]
//     shows exactly one. Jump = walk + squash-stretch, reaching paw =
//     sit + paw overlay, watch = sit variant.
// Silhouettes are deliberately unmistakable: ginger is two stacked
// round balls, black is tall and upright with the longest ears, grey
// is a wide flattened beanbag. Never recolours of one another.
// No external images or fonts.

const O = '#33222e'; // shared outline
const SW = 3;        // shared outline weight

function shadow(rx) {
  return `<ellipse class="cat-shadow" cx="0" cy="3" rx="${rx}" ry="7" fill="#241a30" opacity="0.28"/>`;
}

// Soft upper-left light, shared by all three cats.
function lightSpot(x, y, rx, ry) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#ffffff" opacity="0.11" transform="rotate(-24 ${x} ${y})"/>`;
}

// Mouth variants: normal (omega / small curve), meow (small oval),
// hiss (cute inverted triangle + two tiny fangs, pink-red, never scary).
function mouths(x, y, s = 1) {
  return `
    <path class="mouth" d="M ${x - 10 * s} ${y} q ${5 * s} ${6.5 * s} ${10 * s} ${0.5 * s} q ${5 * s} ${6 * s} ${10 * s} ${-0.5 * s}" fill="none" stroke="${O}" stroke-width="${2.8 * s}" stroke-linecap="round"/>
    <ellipse class="mouth-meow" cx="${x}" cy="${y + 3 * s}" rx="${5.5 * s}" ry="${7 * s}" fill="#a84a5e" stroke="${O}" stroke-width="${2 * s}"/>
    <g class="mouth-hiss">
      <path d="M ${x - 9 * s} ${y - 2 * s} L ${x + 9 * s} ${y - 2 * s} L ${x} ${y + 10 * s} Z" fill="#e56b7f" stroke="${O}" stroke-width="${2.2 * s}" stroke-linejoin="round"/>
      <path d="M ${x - 6.5 * s} ${y - 1 * s} l ${2.6 * s} ${5 * s} l ${2.6 * s} ${-5 * s} M ${x + 1.3 * s} ${y - 1 * s} l ${2.6 * s} ${5 * s} l ${2.6 * s} ${-5 * s}" fill="#fff6ec"/>
      <ellipse cx="${x}" cy="${y + 6 * s}" rx="${3.6 * s}" ry="${2.4 * s}" fill="#ff9db0"/>
    </g>`;
}

// Happy ^ ^ arcs shown during .react-love while the eyes squash flat.
function happyArcs(x1, x2, y, r) {
  return `<g class="eyes-happy" fill="none" stroke="${O}" stroke-width="3.4" stroke-linecap="round">
    <path d="M ${x1 - r} ${y + 2} q ${r} ${-r * 1.5} ${r * 2} 0"/>
    <path d="M ${x2 - r} ${y + 2} q ${r} ${-r * 1.5} ${r * 2} 0"/>
  </g>`;
}

function blush(x1, x2, y, base = 0.4) {
  return `<ellipse class="blush" cx="${x1}" cy="${y}" rx="8" ry="5" fill="#ff9db0" opacity="${base}"/>
    <ellipse class="blush" cx="${x2}" cy="${y}" rx="8" ry="5" fill="#ff9db0" opacity="${base}"/>`;
}

// Reaction overlays. The three reactions have deliberately different
// silhouettes so a still frame reads instantly: love = soft and round
// (hearts), meow = bouncing up (bubble), hiss = flat and spiky
// (cute pink-red 哈! + radiating lines, round eyes, tiny fangs).
function heroFx(y) {
  const heart = (cls, x, hy, s) =>
    `<path class="heart ${cls}" d="M ${x} ${hy + 8 * s} C ${x - 13 * s} ${hy - 4 * s} ${x - 5.5 * s} ${hy - 14 * s} ${x} ${hy - 5.5 * s} C ${x + 5.5 * s} ${hy - 14 * s} ${x + 13 * s} ${hy - 4 * s} ${x} ${hy + 8 * s} Z" fill="#ff7a9c" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
  let spikes = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    spikes += `M ${Math.cos(a) * 44} ${y + Math.sin(a) * 50} L ${Math.cos(a + 0.14) * 66} ${y + Math.sin(a + 0.14) * 74} L ${Math.cos(a + 0.28) * 44} ${y + Math.sin(a + 0.28) * 50} `;
  }
  return `
  <g class="fx fx-puff"><path d="${spikes}" fill="none" stroke="#ff9db0" stroke-width="3.4" stroke-linejoin="round"/></g>
  <g class="fx fx-hearts">${heart('h1', -34, y - 66, 1.15)}${heart('h2', 2, y - 84, 1.5)}${heart('h3', 36, y - 62, 0.95)}</g>
  <g class="fx fx-meow">
    <path d="M 30 ${y - 58} l -12 16 l 22 -10 z" fill="#fff6e0" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="26" y="${y - 96}" width="86" height="40" rx="19" fill="#fff6e0" stroke="${O}" stroke-width="2.6"/>
    <text x="69" y="${y - 70}" text-anchor="middle" font-size="20" font-weight="700" fill="#8a4a2b" font-family="Georgia,serif">meow~</text>
  </g>
  <g class="fx fx-hiss">
    <g stroke="#ff7a9c" stroke-width="3.4" stroke-linecap="round">
      <path d="M -58 ${y - 66} l -14 -10"/><path d="M -62 ${y - 44} l -17 -2"/><path d="M -56 ${y - 22} l -14 8"/>
      <path d="M 58 ${y - 66} l 14 -10"/><path d="M 62 ${y - 44} l 17 -2"/><path d="M 56 ${y - 22} l 14 8"/>
    </g>
    <text x="0" y="${y - 78}" text-anchor="middle" font-size="30" font-weight="800" fill="#e5484d" stroke="#fff0f2" stroke-width="1.2" font-family="Georgia,serif">哈!</text>
  </g>
  <g class="fx fx-question">
    <circle cx="46" cy="${y - 82}" r="17" fill="#fff6e0" stroke="#8a4a2b" stroke-width="2.4"/>
    <circle cx="34" cy="${y - 62}" r="5" fill="#fff6e0" stroke="#8a4a2b" stroke-width="2"/>
    <text x="46" y="${y - 74}" text-anchor="middle" font-size="24" font-weight="700" fill="#8a4a2b" font-family="Georgia,serif">?</text>
  </g>
  <g class="fx fx-anger">
    <path d="M 40 ${y - 96} q 7 -13 15 -13 q -1 10 -7 16 q 11 -3 17 3 q -7 8 -17 8 q 5 8 2 16 q -9 -3 -12 -13 q -6 8 -15 8 q 0 -10 7 -15 q -11 1 -17 -6 q 8 -7 18 -5 q -4 -9 1 -16 q 7 4 8 13z" fill="#ff5d5d" stroke="#c9404d" stroke-width="2" stroke-linejoin="round"/>
  </g>
  <g class="fx fx-smirk">
    <circle cx="48" cy="${y - 84}" r="19" fill="#fff6e0" stroke="#8a4a2b" stroke-width="2.4"/>
    <circle cx="35" cy="${y - 63}" r="5" fill="#fff6e0" stroke="#8a4a2b" stroke-width="2"/>
    <path d="M 37 ${y - 90} q 5 -4 10 0 M 50 ${y - 90} q 5 -4 10 0" fill="none" stroke="#33222e" stroke-width="3" stroke-linecap="round"/>
    <path d="M 38 ${y - 78} q 11 8 22 1" fill="none" stroke="#33222e" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 55 ${y - 79} l 5 4" stroke="#33222e" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="fx fx-glance">
    <circle cx="46" cy="${y - 82}" r="15" fill="#fff6e0" stroke="#8a4a2b" stroke-width="2.4"/>
    <circle cx="34" cy="${y - 62}" r="4.6" fill="#fff6e0" stroke="#8a4a2b" stroke-width="2"/>
    <text x="46" y="${y - 76}" text-anchor="middle" font-size="17" font-weight="700" fill="#8a4a2b" font-family="Georgia,serif">…</text>
  </g>`;
}


// Santa hat (level 2 only): a SMALL hat perched between the ears —
// brim near-horizontal above the eyes, ears poking out on both sides,
// cone flopping to one side with the pompom attached to its tip.
// Sized/placed per head at each call site (ginger round, grey wide,
// black narrow with tall ears); in sleep poses it slips sideways.
// Drawn last inside each pose so it sits on the head.
function santaHat(x, y, rot, s = 1) {
  return `<g class="santa-hat" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M -21 -3 Q -21 -23 -7 -31 Q 7 -38 19 -33 Q 30 -28 31 -18 Q 24 -23 17 -19 Q 23 -10 20 -3 Z" fill="#d64545" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M -21 -3 Q -21 -23 -7 -31 Q -10 -17 -9 -3 Z" fill="#e56b6b" opacity="0.65"/>
    <circle cx="31" cy="-17" r="7.5" fill="#fff6ec" stroke="${O}" stroke-width="2.4"/>
    <rect x="-24" y="-6" width="48" height="12" rx="6" fill="#fff6ec" stroke="${O}" stroke-width="${SW}"/>
  </g>`;
}

// Thin snow that settles on a cat outdoors (level 2 weather): a small
// wavy-edged cap hugging the top of the head between the ears (never
// over eyes, forehead stripes or the gold crescent), then — as it
// builds, in stages driven by main.js — a dab on each ear tip and a
// thin patch on each shoulder/back. Capped thin; melts indoors, shakes
// off when petted, never forms in clear weather. Wearing the Santa
// hat, the cap instead sits as a small patch on the hat's cone.
// One layer inside every pose so it follows sit/walk/groom/sleep and
// the reaction animations.
function snowBlob(cx, cy, w) {
  const h = w * 0.58;
  return `<path d="M ${cx - w} ${cy + 3} Q ${cx - w} ${cy - h * 0.5} ${cx - w * 0.55} ${cy - h * 0.72} Q ${cx - w * 0.3} ${cy - h} ${cx} ${cy - h * 0.82} Q ${cx + w * 0.35} ${cy - h * 1.05} ${cx + w * 0.62} ${cy - h * 0.7} Q ${cx + w} ${cy - h * 0.45} ${cx + w} ${cy + 2} Q ${cx + w * 0.7} ${cy + 6} ${cx + w * 0.45} ${cy + 2} Q ${cx + w * 0.2} ${cy + 7} ${cx} ${cy + 3} Q ${cx - w * 0.25} ${cy + 8} ${cx - w * 0.5} ${cy + 3} Q ${cx - w * 0.8} ${cy + 7} ${cx - w} ${cy + 3} Z" fill="#ffffff" stroke="#c7d7ee" stroke-width="1.6" stroke-linejoin="round"/>`;
}
function snowDab(x, y, rx, rot) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.38}" fill="#f4f8ff" stroke="#c7d7ee" stroke-width="1.2" transform="rotate(${rot} ${x} ${y})"/>`;
}
// [capX, capY, capHalfW, earDabs, shoulderDabs, hatSnowX, hatSnowY]
const SNOW_SPOTS = {
  'ginger-sit': [0, -119, 20, [[-37, -127, -18], [37, -127, 18]], [[-38, -46, -16], [38, -46, 16]], -4, -143],
  'ginger-sleep': [29, -69, 18, [[0, -79, -15], [58, -79, 15]], [[-40, -44, -10]], 13, -93],
  'grey-sit': [0, -90, 21, [[-48, -92, -8], [48, -92, 8]], [[-38, -40, -14], [38, -40, 14]], -4, -117],
  'grey-sleep': [32, -43, 17, [[-5, -45, -8], [69, -45, 8]], [[-40, -29, -8]], 21, -69],
  'black-sit': [-9, -141, 14, [[-26, -166, -12], [26, -166, 12]], [[-19, -84, -14], [19, -84, 14]], -11, -167],
  'black-sleep': [17, -47, 13, [[13, -67, -10], [51, -67, 10]], [[-42, -31, -8]], 19, -71],
};
function snowLayer(id, pose, hat) {
  const [cx, cy, w, ears, shoulders, hx, hy] = SNOW_SPOTS[`${id}-${pose === 'sleep' ? 'sleep' : 'sit'}`];
  const cap = hat ? snowBlob(hx, hy, 11) : snowBlob(cx, cy, w);
  const earDabs = ears.map(([x, y, r]) => snowDab(x, y, 5.8, r)).join('');
  const shoulderDabs = shoulders.map(([x, y, r]) => snowDab(x, y, 7.5, r)).join('');
  return `<g class="snow-cap" opacity="0" pointer-events="none">${cap}<g data-snow-stage="2" opacity="0">${earDabs}</g><g data-snow-stage="3" opacity="0">${shoulderDabs}</g></g>`;
}

// ================= Ginger · the troublemaker (dango) =================
// Two stacked round balls: head ~45% of height, almost no legs, just
// two small cream paw circles. Big round deep-amber eyes (one big +
// one small highlight), pink nose, omega mouth, blush, small round
// small pointed ears, at most two short whiskers a side, 3-4 thick deep-orange
// stripes, short round tail curled at his side. Round, soft, friendly.
function gingerBody(walking) {
  const fur = '#f39c3c', head = '#ffb45e', deep = '#dd7f26', cream = '#fff3dd';
  return `
  <g class="tail-g">
    <path d="M 36 -14 q 34 2 36 -24 q 1 -18 -13 -22" fill="none" stroke="${O}" stroke-width="21" stroke-linecap="round"/>
    <path d="M 36 -14 q 34 2 36 -24 q 1 -18 -13 -22" fill="none" stroke="${fur}" stroke-width="15" stroke-linecap="round"/>
    <circle cx="58" cy="-60" r="7.5" fill="${cream}"/>
  </g>
  <g class="body-g ${walking ? 'dango-walk' : 'breathe-soft'}">
    <ellipse cx="0" cy="-34" rx="46" ry="36" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-26, -52, 15, 9)}
    <ellipse cx="0" cy="-26" rx="23" ry="24" fill="${cream}"/>
    <path d="M -41 -44 q 8 7 10 17" fill="none" stroke="${deep}" stroke-width="7" stroke-linecap="round"/>
    <g class="leg leg-l"><circle cx="${walking ? -24 : -18}" cy="-8" r="11" fill="${cream}" stroke="${O}" stroke-width="${SW}"/><path d="M ${walking ? -24 : -18} -15 v 7" stroke="#e5c9a8" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="leg leg-r"><circle cx="${walking ? 24 : 18}" cy="-8" r="11" fill="${cream}" stroke="${O}" stroke-width="${SW}"/><path d="M ${walking ? 24 : 18} -15 v 7" stroke="#e5c9a8" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="reach-paw">
      <path d="M 33 -46 q 25 -13 29 -38" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round"/>
      <path d="M 33 -46 q 25 -13 29 -38" fill="none" stroke="${fur}" stroke-width="10.5" stroke-linecap="round"/>
      <circle cx="63" cy="-86" r="9" fill="${cream}" stroke="${O}" stroke-width="${SW}"/>
    </g>
  </g>
  <g class="head-g">
    <g class="ear ear-l"><path d="M -40 -94 L -39 -129 q 0 -6 5 -3 L -11 -107 q -13 11 -29 13z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M -34 -102 L -33.5 -120 L -19 -107 q -7 5 -15 5z" fill="#ff9d8a"/></g>
    <g class="ear ear-r"><path d="M 40 -94 L 39 -129 q 0 -6 -5 -3 L 11 -107 q 13 11 29 13z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 34 -102 L 33.5 -120 L 19 -107 q 7 5 15 5z" fill="#ff9d8a"/></g>
    <ellipse cx="0" cy="-86" rx="43" ry="35" fill="${head}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-24, -104, 16, 9)}
    <g stroke="${deep}" stroke-width="7" stroke-linecap="round">
      <path d="M 0 -120 v 12"/><path d="M -16 -117 l 3 11"/><path d="M 16 -117 l -3 11"/>
    </g>
    <ellipse cx="0" cy="-68" rx="25" ry="15.5" fill="${cream}"/>
    ${blush(-30, 30, -70, 0.45)}
    <g class="eyes">
      <g class="eye"><circle cx="-16" cy="-88" r="9" fill="#7a3f10"/><circle class="pupil" cx="-16" cy="-88" r="4.6" fill="#2b1608"/><circle cx="-19.5" cy="-91.5" r="3.1" fill="#ffffff"/><circle cx="-12.5" cy="-84.5" r="1.7" fill="#ffffff" opacity="0.9"/></g>
      <g class="eye"><circle cx="16" cy="-88" r="9" fill="#7a3f10"/><circle class="pupil" cx="16" cy="-88" r="4.6" fill="#2b1608"/><circle cx="12.5" cy="-91.5" r="3.1" fill="#ffffff"/><circle cx="19.5" cy="-84.5" r="1.7" fill="#ffffff" opacity="0.9"/></g>
    </g>
    ${happyArcs(-16, 16, -88, 8)}
    <path d="M -5 -74 q 5 -3 10 0 q -1 6 -5 7 q -4 -1 -5 -7z" fill="#ff8fa3" stroke="#c95f74" stroke-width="2" stroke-linejoin="round"/>
    ${mouths(0, -62)}
    <g stroke="#fff3dd" stroke-width="2.6" stroke-linecap="round" opacity="0.9">
      <path d="M -33 -72 l -13 -3"/><path d="M -34 -65 l -13 2"/>
      <path d="M 33 -72 l 13 -3"/><path d="M 34 -65 l 13 2"/>
    </g>
  </g>`;
}

function gingerSleep() {
  const fur = '#f39c3c', head = '#ffb45e', deep = '#dd7f26', cream = '#fff3dd';
  return `
  <g class="tail-g">
    <path d="M -52 -10 q 30 12 66 7" fill="none" stroke="${O}" stroke-width="19" stroke-linecap="round"/>
    <path d="M -52 -10 q 30 12 66 7" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/>
    <circle cx="16" cy="-3" r="6.5" fill="${cream}"/>
  </g>
  <g class="body-g breathe">
    <ellipse cx="-10" cy="-24" rx="54" ry="27" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-36, -38, 16, 8)}
    <path d="M -46 -40 q 4 13 -1 24" fill="none" stroke="${deep}" stroke-width="7" stroke-linecap="round"/>
    <g class="leg leg-l"><circle cx="8" cy="-7" r="9.5" fill="${cream}" stroke="${O}" stroke-width="${SW}"/></g>
    <g class="leg leg-r"><circle cx="27" cy="-7" r="9.5" fill="${cream}" stroke="${O}" stroke-width="${SW}"/></g>
  </g>
  <g class="head-g">
    <g class="ear ear-l"><path d="M -1 -48 L -2 -81 q 0 -5 5 -2 L 23 -61 q -11 11 -24 13z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 5 -55 L 4.5 -72 L 16 -60 q -5 5 -11 5z" fill="#ff9d8a"/></g>
    <g class="ear ear-r"><path d="M 59 -48 L 60 -81 q 0 -5 -5 -2 L 35 -61 q 11 11 24 13z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 53 -55 L 53.5 -72 L 42 -60 q 5 5 11 5z" fill="#ff9d8a"/></g>
    <ellipse cx="29" cy="-42" rx="37" ry="30" fill="${head}" stroke="${O}" stroke-width="${SW}"/>
    <g stroke="${deep}" stroke-width="6" stroke-linecap="round">
      <path d="M 29 -71 v 10"/><path d="M 16 -68 l 2.5 9"/><path d="M 42 -68 l -2.5 9"/>
    </g>
    <ellipse cx="29" cy="-26" rx="19" ry="11.5" fill="${cream}"/>
    ${blush(3, 55, -28, 0.4)}
    <g class="eyes">
      <path d="M 8 -44 q 6 5 12 0 M 38 -44 q 6 5 12 0" fill="none" stroke="${O}" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    ${happyArcs(14, 44, -44, 7)}
    <path d="M 24.5 -31 q 4.5 -2.6 9 0 q -1 5 -4.5 6 q -3.5 -1 -4.5 -6z" fill="#ff8fa3"/>
    ${mouths(29, -19, 0.85)}
  </g>
  <g class="zzz"><text x="64" y="-66" font-size="17" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text><text x="77" y="-86" font-size="24" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text></g>`;
}

export function gingerCat(hat = false) {
  return `<g class="hero-cat" data-cat="ginger" data-pose="sit">
    ${shadow(50)}
    <g class="cat-flip">
      <g class="pose pose-sit">${gingerBody(false)}${hat ? santaHat(0, -112, -4, 0.92) : ''}${snowLayer('ginger', 'sit', hat)}</g>
      <g class="pose pose-walk">${gingerBody(true)}${hat ? santaHat(0, -112, -4, 0.92) : ''}${snowLayer('ginger', 'sit', hat)}</g>
      <g class="pose pose-groom">${gingerBody(false)}${hat ? santaHat(0, -112, -4, 0.92) : ''}${snowLayer('ginger', 'sit', hat)}
        <g class="groom-paw"><path d="M 29 -40 q 21 -8 23 -29" fill="none" stroke="${O}" stroke-width="15" stroke-linecap="round"/><path d="M 29 -40 q 21 -8 23 -29" fill="none" stroke="#f39c3c" stroke-width="10" stroke-linecap="round"/><circle cx="53" cy="-71" r="9" fill="#fff3dd" stroke="${O}" stroke-width="${SW}"/></g>
        <ellipse class="tongue" cx="8" cy="-55" rx="5" ry="7.5" fill="#ff9db0"/>
      </g>
      <g class="pose pose-sleep">${gingerSleep()}${hat ? santaHat(18, -68, 14, 0.85) : ''}${snowLayer('ginger', 'sleep', hat)}</g>
    </g>
    <g transform="translate(4 14) scale(1.12)">${heroFx(-66)}</g>
  </g>`;
}

// ================= Grey · the sleepyhead =================
// Wide and low like a squashed beanbag, head sunk into the shoulders,
// wide cheeks, pointed ears half-drooped sideways, half-lidded grey-violet eyes
// (lower semicircle + thick lid line), three deep-grey forehead
// stripes, two soft back stripes, loose blue knitted scarf with a
// white paw print on its tail, tail flopped flat on the ground with
// two stripes at the tip, periodic yawn. Sleep = fully spread flat,
// head pillowed on the front paws.
function greyScarf() {
  return `<g class="scarf-g">
    <path d="M -34 -44 q 34 18 68 0 l -5 17 q -29 13 -58 0 z" fill="#4a7fb5" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M -29 -35 q 29 13 58 0" fill="none" stroke="#6ea3d4" stroke-width="3.4" stroke-dasharray="6 5"/>
    <g class="scarf-tail">
      <path d="M 18 -32 l 16 38 l -22 7 l -12 -36 z" fill="#4a7fb5" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
      <g fill="#ffffff">
        <ellipse cx="18" cy="-13" rx="5.4" ry="4.4"/>
        <circle cx="11" cy="-20" r="2.4"/><circle cx="16" cy="-22.5" r="2.4"/><circle cx="21.5" cy="-22" r="2.4"/><circle cx="26" cy="-19" r="2.4"/>
      </g>
      <path d="M 13 12 v 8 M 19 10.5 v 8 M 25 9 v 8" stroke="#dbe9f6" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>`;
}

function greyBody(walking) {
  const fur = '#8d9bb0', deep = '#5f6f86', pale = '#e8ecf2';
  const halfEye = (x) => `<g class="eye">
      <path d="M ${x - 8} -66 a 8 8 0 0 0 16 0 z" fill="#7a7396" stroke="${O}" stroke-width="2.2"/>
      <circle class="pupil" cx="${x}" cy="-62" r="2.8" fill="#2b2438"/>
      <circle cx="${x - 2.6}" cy="-65" r="1.5" fill="#ffffff"/>
      <path d="M ${x - 10} -69.5 q 10 -2.5 20 1.5" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  return `
  <g class="tail-g">
    <path d="M 38 -8 q 34 6 52 -3" fill="none" stroke="${O}" stroke-width="17" stroke-linecap="round"/>
    <path d="M 38 -8 q 34 6 52 -3" fill="none" stroke="${fur}" stroke-width="11.5" stroke-linecap="round"/>
    <path d="M 76 -13 l 3 9 M 85 -14 l 3 9" stroke="${deep}" stroke-width="4.4" stroke-linecap="round"/>
  </g>
  <g class="body-g breathe-soft">
    <ellipse cx="0" cy="-26" rx="49" ry="29" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-30, -40, 17, 8)}
    <path d="M -44 -38 q 6 12 4 24 M 44 -38 q -6 12 -4 24" fill="none" stroke="${deep}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <ellipse cx="-6" cy="-17" rx="20" ry="17" fill="${pale}"/>
    <g class="leg leg-l"><ellipse cx="${walking ? -22 : -16}" cy="-5" rx="12" ry="7" fill="${pale}" stroke="${O}" stroke-width="${SW}"/><path d="M ${walking ? -28 : -22} -9 v 6 M ${walking ? -20 : -14} -10 v 7" stroke="${deep}" stroke-width="2.2" stroke-linecap="round"/></g>
    <g class="leg leg-r"><ellipse cx="${walking ? 16 : 8}" cy="-5" rx="12" ry="7" fill="${fur}" stroke="${O}" stroke-width="${SW}"/><path d="M ${walking ? 13 : 5} -9 v 6 M ${walking ? 21 : 13} -10 v 7" stroke="${deep}" stroke-width="2.2" stroke-linecap="round"/></g>
  </g>
  <g class="head-g">
    <g class="ear ear-l"><path d="M -18 -84 Q -36 -92 -50 -94 Q -55 -94 -51 -87 Q -44 -74 -33 -68 Q -24 -74 -18 -84z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M -27 -81 Q -38 -86 -45 -88 Q -41 -79 -34 -74 Q -29 -77 -27 -81z" fill="#d9b8c4"/></g>
    <g class="ear ear-r"><path d="M 18 -84 Q 36 -92 50 -94 Q 55 -94 51 -87 Q 44 -74 33 -68 Q 24 -74 18 -84z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 27 -81 Q 38 -86 45 -88 Q 41 -79 34 -74 Q 29 -77 27 -81z" fill="#d9b8c4"/></g>
    <ellipse cx="0" cy="-62" rx="41" ry="31" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-26, -78, 15, 8)}
    <path d="M -42 -52 q -8 11 1 20 l 8 -8 z M 42 -52 q 8 11 -1 20 l -8 -8 z" fill="${fur}" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
    <g stroke="${deep}" stroke-width="4.6" stroke-linecap="round">
      <path d="M -13 -91 v 10"/><path d="M 0 -93 v 11"/><path d="M 13 -91 v 10"/>
    </g>
    <ellipse cx="0" cy="-45" rx="19" ry="13" fill="${pale}"/>
    ${blush(-27, 27, -49, 0.4)}
    <g class="eyes eyes-slow">${halfEye(-15)}${halfEye(15)}</g>
    ${happyArcs(-15, 15, -64, 8)}
    <path d="M -4.5 -51 h 9 l -4.5 5.5 z" fill="#c98a96" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/>
    ${mouths(0, -41, 0.85)}
    <ellipse class="yawn-mouth" cx="0" cy="-38" rx="6.5" ry="8" fill="#8a4a5a" stroke="${O}" stroke-width="2"/>
    <g stroke="#e8ecf2" stroke-width="2.2" stroke-linecap="round" opacity="0.8">
      <path d="M -30 -47 l -13 -2"/><path d="M -31 -41 l -13 2"/>
      <path d="M 30 -47 l 13 -2"/><path d="M 31 -41 l 13 2"/>
    </g>
  </g>
  ${greyScarf()}`;
}

function greySleep() {
  const fur = '#8d9bb0', deep = '#5f6f86', pale = '#e8ecf2';
  return `
  <g class="tail-g">
    <path d="M -56 -6 q 40 10 84 4" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round"/>
    <path d="M -56 -6 q 40 10 84 4" fill="none" stroke="${fur}" stroke-width="11" stroke-linecap="round"/>
    <path d="M 12 -4 l 2 8 M 22 -3 l 2 8" stroke="${deep}" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="body-g breathe">
    <ellipse cx="-6" cy="-15" rx="58" ry="20" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-38, -26, 18, 7)}
    <path d="M -44 -28 q 5 11 0 22 M -24 -33 q 5 13 0 26" fill="none" stroke="${deep}" stroke-width="4.6" stroke-linecap="round"/>
    <g class="leg leg-l"><ellipse cx="22" cy="-5" rx="14" ry="6.5" fill="${pale}" stroke="${O}" stroke-width="${SW}"/></g>
    <g class="leg leg-r"><ellipse cx="42" cy="-5" rx="14" ry="6.5" fill="${pale}" stroke="${O}" stroke-width="${SW}"/></g>
  </g>
  <g class="head-g">
    <g class="ear ear-l"><path d="M 15 -38 Q 4 -45 -7 -47 Q -11 -47 -8 -42 Q -3 -31 6 -26 Q 12 -31 15 -38z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 8 -37 Q 1 -41 -4 -42 Q -1 -35 5 -32z" fill="#d9b8c4"/></g>
    <g class="ear ear-r"><path d="M 49 -38 Q 60 -45 71 -47 Q 75 -47 72 -42 Q 67 -31 58 -26 Q 52 -31 49 -38z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 56 -37 Q 63 -41 68 -42 Q 65 -35 59 -32z" fill="#d9b8c4"/></g>
    <ellipse cx="32" cy="-24" rx="31" ry="22" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    <g stroke="${deep}" stroke-width="4" stroke-linecap="round">
      <path d="M 20 -44 v 8"/><path d="M 32 -46 v 9"/><path d="M 44 -44 v 8"/>
    </g>
    <ellipse cx="32" cy="-13" rx="16" ry="10" fill="${pale}"/>
    ${blush(9, 55, -16, 0.35)}
    <g class="eyes">
      <path d="M 13 -26 q 6.5 4.5 13 0 M 38 -26 q 6.5 4.5 13 0" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${happyArcs(19.5, 44.5, -26, 7)}
    <path d="M 28 -17 h 8 l -4 5 z" fill="#c98a96"/>
    ${mouths(32, -8, 0.8)}
  </g>
  <path d="M -2 -14 q 30 13 62 4 l -3 12 q -30 8 -56 -3 z" fill="#4a7fb5" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
  <g class="zzz"><text x="84" y="-56" font-size="16" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text><text x="96" y="-74" font-size="22" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text></g>`;
}

export function greyCat(hat = false) {
  return `<g class="hero-cat" data-cat="grey" data-pose="sleep">
    ${shadow(52)}
    <g class="cat-flip">
      <g class="pose pose-sit">${greyBody(false)}${hat ? santaHat(0, -86, 5, 1) : ''}${snowLayer('grey', 'sit', hat)}</g>
      <g class="pose pose-walk">${greyBody(true)}${hat ? santaHat(0, -86, 5, 1) : ''}${snowLayer('grey', 'sit', hat)}</g>
      <g class="pose pose-groom">${greyBody(false)}${hat ? santaHat(0, -86, 5, 1) : ''}${snowLayer('grey', 'sit', hat)}
        <g class="groom-paw"><rect x="18" y="-46" width="13" height="26" rx="6.5" fill="#8d9bb0" stroke="${O}" stroke-width="${SW}" transform="rotate(-40 24 -34)"/><ellipse cx="37" cy="-52" rx="9" ry="6.5" fill="#e8ecf2" stroke="${O}" stroke-width="${SW}"/></g>
        <ellipse class="tongue" cx="8" cy="-38" rx="5" ry="7" fill="#ff9db0"/>
      </g>
      <g class="pose pose-sleep">${greySleep()}${hat ? santaHat(26, -42, 10, 0.9) : ''}${snowLayer('grey', 'sleep', hat)}</g>
    </g>
    ${heroFx(-52)}
  </g>`;
}

// ================= Black · the night watch =================
// Noble, elegant, reserved: upright slim body, small head on a long
// neck, chest slightly out, two front legs straight and together,
// the tallest sharpest ears of the three, round gold eyes (a touch
// smaller and calmer than ginger's big round eyes, pupils slightly
// widened) with a fine upper-lid line keeping a hint of reserve, gold
// crescent on the forehead, thin violet ribbon with a gold crescent
// pendant, tail wrapped neatly in front of the paws. Ink-black with
// a blue-violet cast #2b2739 and a cool blue rim light on the right
// so the silhouette stays clear at night. Sleep = proper side-lying,
// never curled into a ball.
function blackBody(walking) {
  const fur = '#2b2739', shade = '#211d30', rim = '#8fb6e8';
  const roundEye = (x) => `<g class="eye">
      <circle cx="${x}" cy="-116" r="7.5" fill="#e8a83c" stroke="${O}" stroke-width="2.2"/>
      <ellipse class="pupil" cx="${x}" cy="-116" rx="2.7" ry="4.3" fill="#17131f"/>
      <circle cx="${x - 2.6}" cy="-118.8" r="2" fill="#ffffff"/>
      <circle cx="${x + 2.8}" cy="-113.2" r="1.1" fill="#ffffff" opacity="0.9"/>
      <path d="M ${x - 8.5} -120.5 q 8.5 -5.5 17 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  return `
  <g class="tail-g">
    <path d="M 24 -16 q 26 2 24 10 q -2 9 -26 10 q -24 1 -34 -4" fill="none" stroke="${O}" stroke-width="14" stroke-linecap="round"/>
    <path d="M 24 -16 q 26 2 24 10 q -2 9 -26 10 q -24 1 -34 -4" fill="none" stroke="${fur}" stroke-width="9" stroke-linecap="round"/>
    <path d="M 30 -13 q 15 1 16 6" fill="none" stroke="${rim}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
  </g>
  <g class="body-g breathe-soft">
    <path d="M -27 -3 q -7 -46 4 -72 q 6 -16 23 -16 q 17 0 23 16 q 11 26 4 72 q -27 7 -54 0z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
    ${lightSpot(-15, -72, 9, 16)}
    <path d="M 23 -78 q 9 30 4 68" fill="none" stroke="${rim}" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
    <ellipse cx="0" cy="-52" rx="13" ry="26" fill="#3a3352"/>
    <g class="leg leg-l"><rect x="${walking ? -19 : -15}" y="-38" width="11" height="34" rx="5.5" fill="${shade}" stroke="${O}" stroke-width="2.4"/><ellipse cx="${walking ? -13.5 : -9.5}" cy="-3.5" rx="8.5" ry="5" fill="${shade}" stroke="${O}" stroke-width="2.2"/></g>
    <g class="leg leg-r"><rect x="${walking ? 8 : 4}" y="-38" width="11" height="34" rx="5.5" fill="${shade}" stroke="${O}" stroke-width="2.4"/><ellipse cx="${walking ? 13.5 : 9.5}" cy="-3.5" rx="8.5" ry="5" fill="${shade}" stroke="${O}" stroke-width="2.2"/></g>
    <g class="collar-g">
      <path d="M -17 -88 q 17 11 34 0 l -2.5 9 q -14.5 8 -29 0 z" fill="#6a4a9e" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M 3.5 -80 a 6.5 6.5 0 1 0 2.4 11.4 a 5.2 5.2 0 1 1 -2.4 -11.4z" fill="#ffd166" stroke="#c9853a" stroke-width="1.6"/>
    </g>
  </g>
  <g class="head-g head-turn">
    <g class="ear ear-l"><path d="M -24 -132 l -3 -38 q 0 -6 5 -3 l 24 24 q -12 13 -26 17z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M -19 -132 l -1.5 -26 l 15 16 q -7 7 -13.5 10z" fill="#8a5a72"/></g>
    <g class="ear ear-r"><path d="M 24 -132 l 3 -38 q 0 -6 -5 -3 l -24 24 q 12 13 26 17z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 19 -132 l 1.5 -26 l -15 16 q 7 7 13.5 10z" fill="#8a5a72"/></g>
    <ellipse cx="0" cy="-114" rx="28" ry="30" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-16, -130, 10, 13)}
    <path d="M 25 -134 q 6 18 1 34" fill="none" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
    <path d="M 4.5 -142 a 7.5 7.5 0 1 0 2.8 13 a 6 6 0 1 1 -2.8 -13z" fill="#ffd166"/>
    ${blush(-19, 19, -102, 0)}
    <g class="eyes">${roundEye(-12)}${roundEye(12)}</g>
    ${happyArcs(-12, 12, -116, 7.5)}
    <path d="M -3.4 -102 h 6.8 l -3.4 4.4 z" fill="#17131f" stroke="#5a4a72" stroke-width="1.4" stroke-linejoin="round"/>
    ${mouths(0, -94, 0.8)}
    <g stroke="#cfd4ee" stroke-width="2" stroke-linecap="round" opacity="0.85">
      <path d="M -22 -100 l -14 -3"/><path d="M -23 -94 l -14 2"/>
      <path d="M 22 -100 l 14 -3"/><path d="M 23 -94 l 14 2"/>
    </g>
  </g>`;
}

function blackSleep() {
  const fur = '#2b2739', shade = '#211d30', rim = '#8fb6e8';
  return `
  <g class="tail-g">
    <path d="M -54 -8 q 44 12 92 5" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/>
    <path d="M -54 -8 q 44 12 92 5" fill="none" stroke="${fur}" stroke-width="8.5" stroke-linecap="round"/>
  </g>
  <g class="body-g breathe">
    <ellipse cx="-8" cy="-17" rx="54" ry="20" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    ${lightSpot(-36, -28, 17, 7)}
    <path d="M 34 -32 q 11 9 9 20" fill="none" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
    <g class="leg leg-l"><rect x="18" y="-13" width="30" height="9" rx="4.5" fill="${shade}" stroke="${O}" stroke-width="2.2"/></g>
    <g class="leg leg-r"><rect x="14" y="-5" width="32" height="9" rx="4.5" fill="${shade}" stroke="${O}" stroke-width="2.2"/></g>
  </g>
  <g class="head-g">
    <g class="ear ear-l"><path d="M 14 -44 l -2 -26 q 0 -5 4 -2.5 l 17 17 q -9 9 -19 11.5z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 17 -44 l -1 -17 l 11 11 q -5 5 -10 6z" fill="#8a5a72"/></g>
    <g class="ear ear-r"><path d="M 50 -44 l 2 -26 q 0 -5 -4 -2.5 l -17 17 q 9 9 19 11.5z" fill="${fur}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M 47 -44 l 1 -17 l -11 11 q 5 5 10 6z" fill="#8a5a72"/></g>
    <ellipse cx="32" cy="-27" rx="25" ry="23" fill="${fur}" stroke="${O}" stroke-width="${SW}"/>
    <path d="M 53 -42 q 5 13 1 25" fill="none" stroke="${rim}" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/>
    <path d="M 36 -47 a 6 6 0 1 0 2.2 10.4 a 4.8 4.8 0 1 1 -2.2 -10.4z" fill="#ffd166"/>
    ${blush(14, 50, -18, 0)}
    <g class="eyes">
      <path d="M 14 -29 q 6 4.5 12 0 M 38 -29 q 6 4.5 12 0" fill="none" stroke="#a89cc4" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    ${happyArcs(20, 44, -29, 6.5)}
    <path d="M 28.5 -19 h 7 l -3.5 4.5 z" fill="#17131f"/>
    ${mouths(32, -11, 0.75)}
  </g>
  <g class="zzz"><text x="60" y="-54" font-size="16" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text><text x="72" y="-72" font-size="22" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text></g>`;
}

export function blackCat(hat = false) {
  return `<g class="hero-cat" data-cat="black" data-pose="sit">
    ${shadow(42)}
    <g class="cat-flip">
      <g class="pose pose-sit">${blackBody(false)}${hat ? santaHat(-6, -142, -4, 0.82) : ''}${snowLayer('black', 'sit', hat)}</g>
      <g class="pose pose-walk">${blackBody(true)}${hat ? santaHat(-6, -142, -4, 0.82) : ''}${snowLayer('black', 'sit', hat)}</g>
      <g class="pose pose-groom">${blackBody(false)}${hat ? santaHat(-6, -142, -4, 0.82) : ''}${snowLayer('black', 'sit', hat)}
        <g class="groom-paw"><rect x="10" y="-88" width="11" height="30" rx="5.5" fill="#2b2739" stroke="${O}" stroke-width="2.4" transform="rotate(-36 15 -74)"/><ellipse cx="28" cy="-97" rx="8" ry="5.5" fill="#211d30" stroke="${O}" stroke-width="2.2"/></g>
        <ellipse class="tongue" cx="6" cy="-85" rx="4.6" ry="6.6" fill="#ff9db0"/>
      </g>
      <g class="pose pose-sleep">${blackSleep()}${hat ? santaHat(24, -48, 12, 0.78) : ''}${snowLayer('black', 'sleep', hat)}</g>
    </g>
    ${heroFx(-84)}
  </g>`;
}

export const HERO_CATS = [
  { id: 'ginger', pitch: 760, r: 58, draw: gingerCat },
  { id: 'grey', pitch: 500, r: 60, draw: greyCat },
  { id: 'black', pitch: 620, r: 56, draw: blackCat },
];

// ---------- autonomous behaviour: three different little brains ----------
// Segments: [state, seconds, where, x1, y1, x2, y2]. `where` is the view
// the cat is in ('main' room, 'yard', or inside 'wardrobe' / 'drawer' /
// 'bed' close-ups) — the cats start split up (ginger in the room, black
// on yard duty, grey asleep in the wardrobe) and cross between places on
// their own: 'door' segments open the arched door and walk through it,
// 'fadeout'/'fadein' slip into and out of furniture. Position is a pure
// function of each cat's own clock, so A and B always agree; main.js may
// freeze a cat's clock while it is being petted.
//
// The three AIs are deliberately different machines, not one machine with
// different weights:
//   ginger — curious explorer: short stops, investigates the light
//     switch (question bubble, sometimes paws it), chases the pond fish,
//     dives under the bed and into the drawer, crosses the door often.
//   grey — lazy sleeper: very long sleeps in warm spots (wardrobe, rug,
//     by the campfire), slow ambles between naps, yawns and grooms.
//   black — night-watch patrol: a fixed route (fence post, pond, door,
//     window sill, counter), long watchful sits, elegant pace.
const TIMELINES = {
  ginger: [
    ['sit', 3, 'main', 262, 430, 262, 430],
    ['walk', 4, 'main', 262, 430, 360, 434],
    ['jump', 1, 'main', 360, 434, 452, 308],
    ['walk', 3, 'main', 452, 308, 428, 308],
    ['curious', 3.5, 'main', 428, 308, 428, 308],
    ['switchpaw', 1.2, 'main', 428, 308, 428, 308],
    ['sit', 2.5, 'main', 428, 308, 428, 308],
    ['walk', 3.5, 'main', 428, 308, 540, 308],
    ['groom', 4, 'main', 540, 308, 540, 308],
    ['jump', 1, 'main', 540, 308, 500, 434],
    ['walk', 4, 'main', 500, 434, 354, 424],
    ['door', 1.8, 'main', 354, 424, 354, 384],
    ['door', 1.8, 'yard', 76, 404, 122, 432],
    ['walk', 4, 'yard', 122, 432, 462, 422],
    ['curious', 3, 'yard', 462, 422, 462, 422],
    ['jump', 1, 'yard', 462, 422, 502, 420],
    ['sit', 3, 'yard', 502, 420, 502, 420],
    ['walk', 5, 'yard', 502, 420, 362, 430],
    ['sit', 3.5, 'yard', 362, 430, 362, 430],
    ['walk', 5, 'yard', 362, 430, 112, 432],
    ['door', 1.8, 'yard', 112, 432, 76, 404],
    ['door', 1.8, 'main', 354, 384, 354, 424],
    ['walk', 4, 'main', 354, 424, 152, 434],
    ['fadeout', 1.4, 'main', 152, 434, 118, 430],
    ['walk', 3, 'bed', 180, 406, 298, 406],
    ['groom', 3, 'bed', 298, 406, 298, 406],
    ['sleep', 6, 'bed', 298, 406, 298, 406],
    ['fadeout', 1.4, 'bed', 298, 406, 190, 406],
    ['fadein', 1.4, 'main', 118, 430, 152, 434],
    ['walk', 4.5, 'main', 152, 434, 445, 434],
    ['jump', 1, 'main', 445, 434, 470, 308],
    ['fadeout', 1.4, 'main', 470, 308, 445, 342],
    ['sleep', 6, 'drawer', 140, 380, 140, 380],
    ['groom', 3, 'drawer', 140, 380, 140, 380],
    ['fadeout', 1.4, 'drawer', 140, 380, 140, 380],
    ['fadein', 1.4, 'main', 445, 342, 470, 308],
    ['jump', 1, 'main', 470, 308, 420, 434],
    ['walk', 5, 'main', 420, 434, 262, 430],
    ['sleep', 8, 'main', 262, 430, 262, 430],
    ['sit', 3, 'main', 262, 430, 262, 430],
  ],
  grey: [
    ['sleep', 18, 'wardrobe', 428, 390, 428, 390],
    ['yawn', 5, 'wardrobe', 428, 390, 428, 390],
    ['groom', 6, 'wardrobe', 428, 390, 428, 390],
    ['fadeout', 1.4, 'wardrobe', 428, 390, 398, 390],
    ['fadein', 1.4, 'main', 64, 424, 112, 434],
    ['walk', 9, 'main', 112, 434, 292, 430],
    ['sleep', 16, 'main', 292, 430, 292, 430],
    ['sit', 4, 'main', 292, 430, 292, 430],
    ['walk', 8, 'main', 292, 430, 354, 426],
    ['door', 2, 'main', 354, 426, 354, 386],
    ['door', 2, 'yard', 76, 406, 130, 432],
    ['walk', 7, 'yard', 130, 432, 226, 430],
    ['sleep', 18, 'yard', 226, 430, 226, 430],
    ['sit', 5, 'yard', 226, 430, 226, 430],
    ['walk', 7, 'yard', 226, 430, 112, 432],
    ['door', 2, 'yard', 112, 432, 76, 406],
    ['door', 2, 'main', 354, 386, 354, 426],
    ['walk', 8, 'main', 354, 426, 98, 434],
    ['fadeout', 1.4, 'main', 98, 434, 68, 424],
    ['fadein', 1.4, 'wardrobe', 398, 390, 428, 390],
    ['sleep', 8, 'wardrobe', 428, 390, 428, 390],
    ['fadeout', 1.4, 'wardrobe', 428, 390, 398, 390],
    ['fadein', 1.4, 'main', 64, 424, 112, 434],
    ['walk', 9, 'main', 112, 434, 445, 434],
    ['jump', 1.1, 'main', 445, 434, 470, 308],
    ['fadeout', 1.4, 'main', 470, 308, 445, 342],
    ['sleep', 12, 'drawer', 300, 380, 300, 380],
    ['fadeout', 1.4, 'drawer', 300, 380, 300, 380],
    ['fadein', 1.4, 'main', 445, 342, 470, 308],
    ['jump', 1.1, 'main', 470, 308, 420, 434],
    ['walk', 7, 'main', 420, 434, 152, 434],
    ['fadeout', 1.4, 'main', 152, 434, 118, 430],
    ['sleep', 12, 'bed', 300, 406, 300, 406],
    ['fadeout', 1.4, 'bed', 300, 406, 190, 406],
    ['fadein', 1.4, 'main', 118, 430, 152, 434],
    ['walk', 4, 'main', 152, 434, 98, 434],
    ['fadeout', 1.4, 'main', 98, 434, 68, 424],
    ['fadein', 1.4, 'wardrobe', 398, 390, 428, 390],
  ],
  black: [
    ['watch', 10, 'yard', 330, 262, 330, 262],
    ['jump', 1.1, 'yard', 330, 262, 362, 434],
    ['walk', 6, 'yard', 362, 434, 518, 434],
    ['watch', 5, 'yard', 518, 434, 518, 434],
    ['walk', 7, 'yard', 518, 434, 300, 434],
    ['watch', 6, 'yard', 300, 434, 300, 434],
    ['walk', 5, 'yard', 300, 434, 112, 432],
    ['door', 1.8, 'yard', 112, 432, 76, 404],
    ['door', 1.8, 'main', 354, 384, 354, 424],
    ['walk', 4, 'main', 354, 424, 262, 434],
    ['jump', 1.1, 'main', 262, 434, 216, 228],
    ['watch', 11, 'main', 216, 228, 216, 228],
    ['jump', 1.1, 'main', 216, 228, 300, 434],
    ['walk', 5, 'main', 300, 434, 470, 434],
    ['jump', 1, 'main', 470, 434, 510, 308],
    ['watch', 8, 'main', 510, 308, 510, 308],
    ['jump', 1, 'main', 510, 308, 458, 434],
    ['walk', 6, 'main', 458, 434, 152, 434],
    ['fadeout', 1.4, 'main', 152, 434, 118, 430],
    ['sleep', 9, 'bed', 298, 406, 298, 406],
    ['fadeout', 1.4, 'bed', 298, 406, 190, 406],
    ['fadein', 1.4, 'main', 118, 430, 152, 434],
    ['walk', 4, 'main', 152, 434, 354, 424],
    ['door', 1.8, 'main', 354, 424, 354, 384],
    ['door', 1.8, 'yard', 76, 404, 122, 432],
    ['walk', 5, 'yard', 122, 432, 330, 434],
    ['jump', 1.1, 'yard', 330, 434, 330, 262],
    ['sit', 5, 'yard', 330, 262, 330, 262],
  ],
};

// Level 2 (Christmas town) routes: bedroom -> street -> square / shop /
// sky. Same three personalities, different map: ginger explores every
// place, grey naps (wardrobe, rug, street bench, square bench), black
// patrols square, rooftops and street. They start split up: ginger in
// the bedroom, grey asleep in the wardrobe, black on square duty.
const TIMELINES_XMAS = {
  ginger: [
    ['sit', 3, 'main', 300, 434, 300, 434],
    ['walk', 4, 'main', 300, 434, 420, 434],
    ['jump', 1, 'main', 420, 434, 430, 306],
    ['curious', 3, 'main', 430, 306, 430, 306],
    ['jump', 1, 'main', 430, 306, 380, 434],
    ['walk', 5, 'main', 380, 434, 110, 434],
    ['door', 1.8, 'main', 110, 434, 60, 404, 60],
    ['door', 1.8, 'yard', 75, 404, 140, 434, 75],
    ['walk', 5, 'yard', 140, 434, 310, 434],
    ['curious', 3, 'yard', 310, 434, 310, 434],
    ['fadeout', 1.3, 'yard', 310, 434, 310, 410],
    ['fadein', 1.3, 'shop', 300, 434, 260, 434],
    ['walk', 4, 'shop', 260, 434, 420, 434],
    ['groom', 4, 'shop', 420, 434, 420, 434],
    ['fadeout', 1.3, 'shop', 420, 434, 500, 434],
    ['fadein', 1.3, 'yard', 340, 434, 420, 434],
    ['walk', 4, 'yard', 420, 434, 505, 434],
    ['fadeout', 1.3, 'yard', 505, 434, 530, 434],
    ['fadein', 1.3, 'square', 90, 436, 190, 436],
    ['walk', 5, 'square', 190, 436, 400, 436],
    ['curious', 3.5, 'square', 400, 436, 400, 436],
    ['sleep', 7, 'square', 400, 436, 400, 436],
    ['walk', 5, 'square', 400, 436, 90, 436],
    ['fadeout', 1.3, 'square', 90, 436, 60, 436],
    ['fadein', 1.3, 'yard', 480, 434, 380, 434],
    ['walk', 6, 'yard', 380, 434, 140, 434],
    ['door', 1.8, 'yard', 140, 434, 75, 404, 75],
    ['door', 1.8, 'main', 60, 404, 110, 434, 60],
    ['walk', 4, 'main', 110, 434, 235, 434],
    ['fadeout', 1.4, 'main', 235, 434, 200, 430],
    ['sleep', 7, 'bed', 280, 406, 280, 406],
    ['fadeout', 1.4, 'bed', 280, 406, 190, 406],
    ['fadein', 1.4, 'main', 200, 430, 260, 434],
    ['sleep', 6, 'main', 260, 434, 260, 434],
    ['sit', 3, 'main', 300, 434, 300, 434],
  ],
  grey: [
    ['sleep', 20, 'wardrobe', 428, 390, 428, 390],
    ['yawn', 5, 'wardrobe', 428, 390, 428, 390],
    ['fadeout', 1.4, 'wardrobe', 428, 390, 398, 390],
    ['fadein', 1.4, 'main', 500, 434, 440, 434],
    ['walk', 8, 'main', 440, 434, 300, 434],
    ['sleep', 16, 'main', 300, 434, 300, 434],
    ['walk', 7, 'main', 300, 434, 110, 434],
    ['door', 2, 'main', 110, 434, 60, 406, 60],
    ['door', 2, 'yard', 75, 406, 140, 434, 75],
    ['walk', 6, 'yard', 140, 434, 190, 434],
    ['sleep', 18, 'yard', 190, 434, 190, 434],
    ['sit', 4, 'yard', 190, 434, 190, 434],
    ['walk', 7, 'yard', 190, 434, 505, 434],
    ['fadeout', 1.3, 'yard', 505, 434, 530, 434],
    ['fadein', 1.3, 'square', 90, 436, 170, 436],
    ['sleep', 16, 'square', 170, 436, 170, 436],
    ['walk', 6, 'square', 170, 436, 90, 436],
    ['fadeout', 1.3, 'square', 90, 436, 60, 436],
    ['fadein', 1.3, 'yard', 480, 434, 360, 434],
    ['walk', 7, 'yard', 360, 434, 140, 434],
    ['door', 2, 'yard', 140, 434, 75, 406, 75],
    ['door', 2, 'main', 60, 406, 110, 434, 60],
    ['walk', 8, 'main', 110, 434, 445, 434],
    ['jump', 1.1, 'main', 445, 434, 430, 306],
    ['fadeout', 1.4, 'main', 430, 306, 420, 340],
    ['sleep', 12, 'drawer', 300, 380, 300, 380],
    ['fadeout', 1.4, 'drawer', 300, 380, 300, 380],
    ['fadein', 1.4, 'main', 420, 340, 430, 306],
    ['jump', 1.1, 'main', 430, 306, 400, 434],
    ['walk', 5, 'main', 400, 434, 500, 434],
    ['fadeout', 1.4, 'main', 500, 434, 530, 424],
    ['fadein', 1.4, 'wardrobe', 398, 390, 428, 390],
  ],
  black: [
    ['watch', 10, 'square', 410, 436, 410, 436],
    ['walk', 5, 'square', 410, 436, 505, 436],
    ['fadeout', 1.3, 'square', 505, 436, 530, 420],
    ['fadein', 1.3, 'sky', 430, 404, 400, 404],
    ['watch', 12, 'sky', 400, 404, 400, 404],
    ['fadeout', 1.3, 'sky', 400, 404, 430, 404],
    ['fadein', 1.3, 'square', 505, 436, 430, 436],
    ['walk', 6, 'square', 430, 436, 190, 436],
    ['watch', 6, 'square', 190, 436, 190, 436],
    ['walk', 4, 'square', 190, 436, 90, 436],
    ['fadeout', 1.3, 'square', 90, 436, 60, 436],
    ['fadein', 1.3, 'yard', 480, 434, 430, 434],
    ['walk', 6, 'yard', 430, 434, 310, 434],
    ['fadeout', 1.3, 'yard', 310, 434, 310, 410],
    ['fadein', 1.3, 'shop', 300, 434, 360, 434],
    ['watch', 8, 'shop', 360, 434, 360, 434],
    ['fadeout', 1.3, 'shop', 360, 434, 500, 434],
    ['fadein', 1.3, 'yard', 340, 434, 240, 434],
    ['walk', 5, 'yard', 240, 434, 140, 434],
    ['door', 1.8, 'yard', 140, 434, 75, 404, 75],
    ['door', 1.8, 'main', 60, 404, 110, 434, 60],
    ['walk', 5, 'main', 110, 434, 300, 434],
    ['jump', 1.1, 'main', 300, 434, 200, 300],
    ['watch', 10, 'main', 200, 300, 200, 300],
    ['jump', 1.1, 'main', 200, 300, 280, 434],
    ['walk', 5, 'main', 280, 434, 110, 434],
    ['door', 1.8, 'main', 110, 434, 60, 404, 60],
    ['door', 1.8, 'yard', 75, 404, 140, 434, 75],
    ['walk', 7, 'yard', 140, 434, 505, 434],
    ['fadeout', 1.3, 'yard', 505, 434, 530, 434],
    ['fadein', 1.3, 'square', 90, 436, 300, 436],
    ['watch', 6, 'square', 300, 436, 410, 436],
  ],
};


// Level 3 (Spring Festival) routes: living room -> street -> stage / bedroom.
// Same three personalities: ginger explores everywhere (and the sofa
// underside), grey naps (goods cabinet, rug, street bench, stage
// corner), black patrols stage, street and the round window. They
// start split up: ginger in the living room, grey asleep in the
// cabinet, black on stage duty.
const TIMELINES_NY = {
  ginger: [
    ['sit', 3, 'main', 300, 436, 300, 436],
    ['walk', 4, 'main', 300, 436, 430, 436],
    ['curious', 3, 'main', 430, 436, 430, 436],
    ['walk', 5, 'main', 430, 436, 110, 436],
    ['door', 1.8, 'main', 110, 436, 60, 406, 60],
    ['door', 1.8, 'yard', 70, 406, 150, 436, 70],
    ['walk', 5, 'yard', 150, 436, 360, 436],
    ['curious', 3, 'yard', 360, 436, 360, 436],
    ['walk', 4, 'yard', 360, 436, 505, 436],
    ['fadeout', 1.3, 'yard', 505, 436, 532, 436],
    ['fadein', 1.3, 'square', 100, 438, 200, 438],
    ['walk', 5, 'square', 200, 438, 420, 438],
    ['groom', 4, 'square', 420, 438, 420, 438],
    ['walk', 5, 'square', 420, 438, 100, 438],
    ['fadeout', 1.3, 'square', 100, 438, 60, 438],
    ['fadein', 1.3, 'yard', 480, 436, 380, 436],
    ['walk', 6, 'yard', 380, 436, 150, 436],
    ['door', 1.8, 'yard', 150, 436, 70, 406, 70],
    ['door', 1.8, 'main', 60, 406, 120, 436, 60],
    ['walk', 4, 'main', 120, 436, 392, 436],
    ['fadeout', 1.3, 'main', 392, 436, 392, 410],
    ['fadein', 1.3, 'shop', 300, 436, 380, 436],
    ['walk', 4, 'shop', 380, 436, 250, 436],
    ['sleep', 7, 'shop', 250, 436, 250, 436],
    ['fadeout', 1.3, 'shop', 250, 436, 500, 436],
    ['fadein', 1.3, 'main', 392, 436, 300, 436],
    ['walk', 4, 'main', 300, 436, 205, 436],
    ['fadeout', 1.4, 'main', 205, 436, 180, 432],
    ['sleep', 7, 'bed', 280, 408, 280, 408],
    ['fadeout', 1.4, 'bed', 280, 408, 190, 408],
    ['fadein', 1.4, 'main', 180, 432, 260, 436],
    ['sit', 3, 'main', 300, 436, 300, 436],
  ],
  grey: [
    ['sleep', 20, 'wardrobe', 300, 392, 300, 392],
    ['yawn', 5, 'wardrobe', 300, 392, 300, 392],
    ['fadeout', 1.4, 'wardrobe', 300, 392, 270, 392],
    ['fadein', 1.4, 'main', 500, 436, 440, 436],
    ['walk', 8, 'main', 440, 436, 300, 436],
    ['sleep', 16, 'main', 300, 436, 300, 436],
    ['walk', 7, 'main', 300, 436, 110, 436],
    ['door', 2, 'main', 110, 436, 60, 408, 60],
    ['door', 2, 'yard', 70, 408, 150, 436, 70],
    ['walk', 6, 'yard', 150, 436, 230, 436],
    ['sleep', 18, 'yard', 230, 436, 230, 436],
    ['sit', 4, 'yard', 230, 436, 230, 436],
    ['walk', 7, 'yard', 230, 436, 505, 436],
    ['fadeout', 1.3, 'yard', 505, 436, 532, 436],
    ['fadein', 1.3, 'square', 100, 438, 180, 438],
    ['sleep', 16, 'square', 180, 438, 180, 438],
    ['walk', 6, 'square', 180, 438, 100, 438],
    ['fadeout', 1.3, 'square', 100, 438, 60, 438],
    ['fadein', 1.3, 'yard', 480, 436, 360, 436],
    ['walk', 7, 'yard', 360, 436, 150, 436],
    ['door', 2, 'yard', 150, 436, 70, 408, 70],
    ['door', 2, 'main', 60, 408, 120, 436, 60],
    ['walk', 8, 'main', 120, 436, 430, 436],
    ['fadeout', 1.4, 'main', 430, 436, 430, 410],
    ['sleep', 12, 'drawer', 300, 382, 300, 382],
    ['fadeout', 1.4, 'drawer', 300, 382, 300, 382],
    ['fadein', 1.4, 'main', 430, 410, 430, 436],
    ['walk', 5, 'main', 430, 436, 500, 436],
    ['fadeout', 1.4, 'main', 500, 436, 530, 426],
    ['fadein', 1.4, 'wardrobe', 270, 392, 300, 392],
  ],
  black: [
    ['watch', 10, 'square', 430, 438, 430, 438],
    ['walk', 5, 'square', 430, 438, 200, 438],
    ['watch', 6, 'square', 200, 438, 200, 438],
    ['walk', 4, 'square', 200, 438, 100, 438],
    ['fadeout', 1.3, 'square', 100, 438, 60, 438],
    ['fadein', 1.3, 'yard', 480, 436, 430, 436],
    ['walk', 6, 'yard', 430, 436, 300, 436],
    ['watch', 6, 'yard', 300, 436, 300, 436],
    ['walk', 6, 'yard', 300, 436, 150, 436],
    ['door', 1.8, 'yard', 150, 436, 70, 406, 70],
    ['door', 1.8, 'main', 60, 406, 120, 436, 60],
    ['walk', 5, 'main', 120, 436, 360, 436],
    ['jump', 1.1, 'main', 360, 436, 455, 178],
    ['watch', 10, 'main', 455, 178, 455, 178],
    ['jump', 1.1, 'main', 455, 178, 400, 436],
    ['walk', 4, 'main', 400, 436, 392, 436],
    ['fadeout', 1.3, 'main', 392, 436, 392, 410],
    ['fadein', 1.3, 'shop', 300, 436, 360, 436],
    ['watch', 8, 'shop', 360, 436, 360, 436],
    ['fadeout', 1.3, 'shop', 360, 436, 520, 436],
    ['fadein', 1.3, 'main', 392, 436, 300, 436],
    ['walk', 5, 'main', 300, 436, 110, 436],
    ['door', 1.8, 'main', 110, 436, 60, 406, 60],
    ['door', 1.8, 'yard', 70, 406, 150, 436, 70],
    ['walk', 7, 'yard', 150, 436, 505, 436],
    ['fadeout', 1.3, 'yard', 505, 436, 532, 436],
    ['fadein', 1.3, 'square', 100, 438, 300, 438],
    ['watch', 6, 'square', 300, 438, 430, 438],
  ],
};

const POSE_OF = {
  sit: 'sit', watch: 'sit', curious: 'sit', switchpaw: 'sit', yawn: 'sit',
  walk: 'walk', jump: 'walk', door: 'walk', fadeout: 'walk', fadein: 'walk',
  groom: 'groom', sleep: 'sleep',
};

function scaleFor(where, y) {
  if (where === 'wardrobe') return 0.78;
  if (where === 'drawer') return 0.72;
  if (where === 'bed') return 0.8;
  if (where === 'sky') return 0.82;
  return y > 400 ? 0.92 : y > 340 ? 0.84 : 0.78;
}

export function catStateAt(id, tSec, theme = null) {
  const segs = (theme === 'xmas' ? TIMELINES_XMAS : theme === 'ny' ? TIMELINES_NY : TIMELINES)[id];
  const total = segs.reduce((a, s) => a + s[1], 0);
  let t = ((tSec % total) + total) % total;
  for (const [state, dur, where, x1, y1, x2, y2, doorXOpt] of segs) {
    if (t < dur) {
      const k = dur === 0 ? 0 : t / dur;
      let x = x1 + (x2 - x1) * k;
      let y = y1 + (y2 - y1) * k;
      let opacity = 1;
      if (state === 'jump') {
        const e = k * k * (3 - 2 * k);
        x = x1 + (x2 - x1) * e;
        y = y1 + (y2 - y1) * e - Math.sin(k * Math.PI) * 64;
      } else if (state === 'walk') {
        y -= Math.abs(Math.sin(k * dur * 5.2)) * 3.2;
      } else if (state === 'fadeout') {
        opacity = k < 0.45 ? 1 : Math.max(0, 1 - (k - 0.45) / 0.55);
      } else if (state === 'door') {
        // Walking into the doorway fades out; walking out of it fades in.
        const doorX = doorXOpt ?? (where === 'yard' ? 76 : 354);
        opacity = Math.abs(x2 - doorX) > Math.abs(x1 - doorX)
          ? Math.min(1, k / 0.55)
          : (k < 0.45 ? 1 : Math.max(0, 1 - (k - 0.45) / 0.55));
      } else if (state === 'fadein') {
        opacity = Math.min(1, k / 0.55);
      }
      return {
        id, state, where, pose: POSE_OF[state], x, y, opacity,
        // Moving cats may pass over a difference; only a cat that
        // stops (sit / groom / sleep / watch...) must rest clear of it.
        moving: Math.hypot(x2 - x1, y2 - y1) > 1,
        flip: x2 < x1 - 1 ? -1 : 1,
        scale: scaleFor(where, y) * (id === 'ginger' ? 1.09 : 1),
        bubble: state === 'curious' ? 'question' : null,
      };
    }
    t -= dur;
  }
  const last = segs[segs.length - 1];
  return { id, state: last[0], where: last[2], pose: POSE_OF[last[0]], x: last[5], y: last[6], opacity: 1, flip: 1, scale: id === 'ginger' ? 0.98 : 0.9, bubble: null, moving: Math.hypot(last[5] - last[3], last[6] - last[4]) > 1 };
}

// tById: each cat runs on its own clock (main.js freezes one while petted).
export function heroCatStates(tById, theme = null) {
  return HERO_CATS.map((c) => ({ ...catStateAt(c.id, tById[c.id] || 0, theme), pitch: c.pitch, r: c.r }));
}

// Clock value at the start of the cat's next main-room segment after
// `fromWhere` (used when a woken cat's popup closes: she walks out
// instead of vanishing back inside the furniture).
export function catSeekToMain(id, fromWhere, theme = null) {
  const segs = (theme === 'xmas' ? TIMELINES_XMAS : theme === 'ny' ? TIMELINES_NY : TIMELINES)[id];
  let t = 0; let seen = false;
  for (const [state, dur, where] of segs) {
    if (where === fromWhere) seen = true;
    else if (seen && where === 'main') return t;
    t += dur;
  }
  return 0;
}
