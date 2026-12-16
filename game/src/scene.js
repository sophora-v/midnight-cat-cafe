// Midnight Cat Café — procedural SVG scenes.
// Three genuinely different compositions (explorable café / Christmas
// town / moonlit tea garden), each drawn by its own renderer from one
// DIFFS table per level, so artwork and click tolerance circles can
// never drift apart. Level 1 lives in cafe.js, level 2 in xmas.js,
// hero cats in cats.js.
// Cats are living props: every cat group carries reaction overlays
// (hearts / hiss / puffed fur / meow bubble) that main.js triggers on tap,
// plus idle animation hooks (tail sway, blinking) styled in style.css.

import { W, H } from './scene-size.js';
import { renderCafeView, CAFE_ZONES } from './cafe.js';
import { renderXmasView, XMAS_ZONES } from './xmas.js';
import { renderNyView, NY_ZONES } from './newyear.js';
import { HERO_CATS } from './cats.js';

export { W, H, CAFE_ZONES, XMAS_ZONES, NY_ZONES };
export const zonesForLevel = (level) => (level.theme === 'xmas' ? XMAS_ZONES : level.theme === 'ny' ? NY_ZONES : CAFE_ZONES);

// Difficulty mix: level 1 is 2/3/2, level 2 is 3/4/3. Difference positions
// are unique to each scene — no shared template coordinates.
export const LEVELS = [
  {
    id: 'cafe',
    name: { en: 'Midnight Cat Café', zh: '深夜猫咪咖啡馆' },
    explorable: true,
    tutorial: true,
    fixedDiff: 'nightlamp',
    diffCount: 7,
    cats: HERO_CATS.map((c) => ({ id: c.id, x: 0, y: 0, r: c.r, pitch: c.pitch })),
    // Candidate pool of 46 — nearly every prop can be drawn; each game
    // randomly draws 7 (see main.js drawDiffs): the night-lamp always
    // plays (tutorial anchor, counts as the hard 'dark' type), every
    // place contributes at least one, the mix is exactly 2 easy /
    // 3 medium / 2 hard with at least 4 different types, so a game is
    // never seven recolours.
    diffs: [
      { id: 'cup', where: 'main', x: 541, y: 288, radius: 38, difficulty: 'easy', type: 'colour', desc: 'The mug turns from red to blue' },
      { id: 'book', where: 'main', x: 459, y: 180, radius: 34, difficulty: 'easy', type: 'colour', desc: 'A counter book changes colour' },
      { id: 'frame', where: 'main', x: 536, y: 228, radius: 42, difficulty: 'medium', type: 'offset', desc: 'The picture frame tilts' },
      { id: 'cake', where: 'main', x: 492, y: 272, radius: 36, difficulty: 'medium', type: 'count', desc: 'Two extra cherries appear on the cake' },
      { id: 'saturn', where: 'main', x: 262, y: 84, radius: 34, difficulty: 'hard', type: 'size', desc: 'The hanging Saturn shrinks' },
      { id: 'nightlamp', where: 'main', x: 258, y: 296, radius: 42, difficulty: 'hard', type: 'dark', needsDark: true, desc: 'Switch the lights off: one star night-light keeps glowing, the other stays dark' },
      { id: 'hat', where: 'wardrobe', x: 152, y: 104, radius: 40, difficulty: 'easy', type: 'colour', desc: 'The straw hat turns pink' },
      { id: 'scarf', where: 'wardrobe', x: 196, y: 200, radius: 46, difficulty: 'medium', type: 'disappear', desc: 'The red scarf is gone from the wardrobe' },
      { id: 'shoes', where: 'wardrobe', x: 272, y: 366, radius: 40, difficulty: 'medium', type: 'colour', desc: 'The red shoes turn teal' },
      { id: 'candy', where: 'drawer', x: 458, y: 112, radius: 40, difficulty: 'easy', type: 'colour', desc: 'The candy jar lid changes colour' },
      { id: 'letter', where: 'drawer', x: 452, y: 300, radius: 40, difficulty: 'medium', type: 'colour', desc: 'The heart seal on the letter turns gold' },
      { id: 'spoons', where: 'drawer', x: 254, y: 196, radius: 50, difficulty: 'hard', type: 'count', desc: 'One spoon vanishes from the drawer' },
      { id: 'yarn', where: 'bed', x: 392, y: 300, radius: 46, difficulty: 'easy', type: 'colour', desc: 'The big yarn ball turns from pink to teal' },
      { id: 'slippers', where: 'bed', x: 128, y: 388, radius: 42, difficulty: 'easy', type: 'colour', desc: 'The slippers turn mint green' },
      { id: 'mouse', where: 'bed', x: 512, y: 346, radius: 40, difficulty: 'medium', type: 'colour', desc: 'The toy mouse turns lavender' },
      { id: 'lily', where: 'yard', x: 446, y: 417, radius: 36, difficulty: 'easy', type: 'colour', desc: 'The pond lotus turns white' },
      { id: 'bird', where: 'yard', x: 452, y: 240, radius: 42, difficulty: 'medium', type: 'addition', desc: 'A little bird appears on the yard fence' },
      { id: 'fireflies', where: 'yard', x: 210, y: 300, radius: 38, difficulty: 'hard', type: 'count', desc: 'A firefly drifts away' },
      { id: 'pendant', where: 'main', x: 474, y: 66, radius: 38, difficulty: 'easy', type: 'colour', desc: 'A pendant lamp shade turns pink' },
      { id: 'machine', where: 'main', x: 426, y: 255, radius: 30, difficulty: 'easy', type: 'colour', desc: 'The coffee machine light turns amber' },
      { id: 'plantpot', where: 'main', x: 152, y: 222, radius: 34, difficulty: 'medium', type: 'colour', desc: 'The windowsill plant pot turns blue' },
      { id: 'moon', where: 'main', x: 196, y: 100, radius: 40, difficulty: 'hard', type: 'size', desc: 'The window moon shrinks' },
      { id: 'box', where: 'wardrobe', x: 237, y: 102, radius: 40, difficulty: 'easy', type: 'colour', desc: 'The storage box turns teal' },
      { id: 'dress', where: 'wardrobe', x: 238, y: 190, radius: 42, difficulty: 'medium', type: 'colour', desc: 'A dress turns blue' },
      { id: 'ribbon', where: 'drawer', x: 130, y: 262, radius: 36, difficulty: 'easy', type: 'colour', desc: 'The napkin ribbon turns teal' },
      { id: 'keys', where: 'drawer', x: 140, y: 164, radius: 40, difficulty: 'medium', type: 'colour', desc: 'The gold key turns silver' },
      { id: 'storybook', where: 'bed', x: 300, y: 331, radius: 42, difficulty: 'easy', type: 'colour', desc: 'The story book cover turns pink' },
      { id: 'shoebox', where: 'bed', x: 159, y: 292, radius: 46, difficulty: 'medium', type: 'colour', desc: 'The shoebox turns blue' },
      { id: 'mallow', where: 'yard', x: 330, y: 339, radius: 34, difficulty: 'easy', type: 'colour', desc: 'A marshmallow toasts golden' },
      { id: 'wreath', where: 'main', x: 354, y: 222, radius: 36, difficulty: 'easy', type: 'disappear', desc: 'The door wreath is gone' },
      { id: 'cushion', where: 'main', x: 151, y: 369, radius: 38, difficulty: 'easy', type: 'addition', desc: 'A sunny cushion appears on the daybed' },
      { id: 'menu', where: 'main', x: 542, y: 172, radius: 42, difficulty: 'medium', type: 'offset', desc: 'The menu board tilts' },
      { id: 'stools', where: 'main', x: 512, y: 410, radius: 42, difficulty: 'medium', type: 'count', desc: 'One counter stool is missing' },
      { id: 'shelfjar', where: 'main', x: 528, y: 116, radius: 34, difficulty: 'hard', type: 'disappear', desc: 'A jar vanishes from the shelf' },
      { id: 'hatgone', where: 'wardrobe', x: 152, y: 104, radius: 40, difficulty: 'easy', type: 'disappear', desc: 'The straw hat is gone from the shelf' },
      { id: 'shirts', where: 'wardrobe', x: 370, y: 185, radius: 42, difficulty: 'medium', type: 'count', desc: 'A shirt is missing from the rail' },
      { id: 'mirror', where: 'wardrobe', x: 537, y: 185, radius: 40, difficulty: 'hard', type: 'offset', desc: 'The wardrobe mirror tilts' },
      { id: 'lettergone', where: 'drawer', x: 448, y: 348, radius: 42, difficulty: 'medium', type: 'disappear', desc: 'A letter is missing from the drawer' },
      { id: 'forks', where: 'drawer', x: 272, y: 312, radius: 44, difficulty: 'hard', type: 'count', desc: 'One fork vanishes from the tray' },
      { id: 'candies', where: 'drawer', x: 458, y: 168, radius: 42, difficulty: 'hard', type: 'count', desc: 'Two candies are gone from the jar' },
      { id: 'dust', where: 'bed', x: 282, y: 402, radius: 36, difficulty: 'medium', type: 'disappear', desc: 'The dust bunny has moved out' },
      { id: 'yarnsize', where: 'bed', x: 452, y: 316, radius: 42, difficulty: 'hard', type: 'size', desc: 'The yellow yarn ball grows' },
      { id: 'mushroom', where: 'yard', x: 518, y: 356, radius: 38, difficulty: 'easy', type: 'addition', desc: 'A mushroom pops up by the tree' },
      { id: 'log', where: 'yard', x: 367, y: 400, radius: 42, difficulty: 'medium', type: 'disappear', desc: 'A campfire bench log is missing' },
      { id: 'flowers', where: 'yard', x: 392, y: 418, radius: 34, difficulty: 'hard', type: 'count', desc: 'A yard flower is missing' },
      { id: 'treefruit', where: 'yard', x: 558, y: 210, radius: 44, difficulty: 'medium', type: 'colour', desc: 'The tree fruit turns red' },
    ],
  },
  {
    id: 'xmas',
    name: { en: 'Christmas Eve', zh: '圣诞雪夜' },
    explorable: true,
    theme: 'xmas',
    fixedDiff: 'treelights',
    diffCount: 10,
    maxMistakes: 4,
    cats: HERO_CATS.map((c) => ({ id: c.id, x: 0, y: 0, r: c.r, pitch: c.pitch })),
    // 10 differences per game drawn from this pool (see main.js):
    // 3 easy / 4 medium / 3 hard, at least 5 types, bedroom + street
    // + square + shop always contribute, set never repeats last game.
    // The tabletop tree lights are the fixed hard 'dark' difference.
    diffs: [
      { id: 'treelights', where: 'main', x: 445, y: 235, radius: 46, difficulty: 'hard', type: 'dark', needsDark: true, desc: 'Switch the lights off: one tabletop tree keeps glowing, the other goes dark' },
      { id: 'treebauble', where: 'main', x: 462, y: 224, radius: 30, difficulty: 'easy', type: 'colour', desc: 'A bauble on the tabletop tree turns blue' },
      { id: 'pillow', where: 'main', x: 165, y: 318, radius: 38, difficulty: 'easy', type: 'colour', desc: 'The pillow turns pink' },
      { id: 'mugdesk', where: 'main', x: 479, y: 292, radius: 32, difficulty: 'easy', type: 'colour', desc: 'The desk mug turns blue' },
      { id: 'rugstar', where: 'main', x: 300, y: 425, radius: 34, difficulty: 'easy', type: 'addition', desc: 'A gold star appears on the rug' },
      { id: 'blanket', where: 'main', x: 270, y: 352, radius: 44, difficulty: 'medium', type: 'count', desc: 'Two gold stripes leave the blanket' },
      { id: 'bedmoon', where: 'main', x: 228, y: 104, radius: 36, difficulty: 'medium', type: 'size', desc: 'The bedroom window moon shrinks' },
      { id: 'curtain', where: 'main', x: 140, y: 130, radius: 38, difficulty: 'medium', type: 'colour', desc: 'The left curtain turns blue' },
      { id: 'books', where: 'main', x: 402, y: 288, radius: 36, difficulty: 'medium', type: 'count', desc: 'Two desk books are missing' },
      { id: 'stockingbed', where: 'main', x: 355, y: 318, radius: 34, difficulty: 'medium', type: 'disappear', desc: 'The stocking on the bedpost is gone' },
      { id: 'bedframe', where: 'main', x: 410, y: 110, radius: 40, difficulty: 'medium', type: 'offset', desc: 'The pine picture tilts' },
      { id: 'clock', where: 'main', x: 330, y: 110, radius: 36, difficulty: 'hard', type: 'offset', desc: 'The wall clock shows a different time' },
      { id: 'garlandbed', where: 'main', x: 300, y: 38, radius: 44, difficulty: 'hard', type: 'count', desc: 'Garland bulbs go missing' },
      { id: 'teddybed', where: 'main', x: 315, y: 312, radius: 38, difficulty: 'hard', type: 'size', desc: 'The teddy on the bed shrinks' },
      { id: 'signshop', where: 'yard', x: 310, y: 149, radius: 44, difficulty: 'easy', type: 'colour', desc: 'The shop sign turns green' },
      { id: 'mailbox', where: 'yard', x: 455, y: 356, radius: 36, difficulty: 'easy', type: 'colour', desc: 'The mailbox turns green' },
      { id: 'snowmanstreet', where: 'yard', x: 552, y: 362, radius: 38, difficulty: 'easy', type: 'colour', desc: "The street snowman's scarf turns green" },
      { id: 'awning', where: 'yard', x: 310, y: 208, radius: 44, difficulty: 'medium', type: 'count', desc: 'The shop awning loses stripes' },
      { id: 'lampstreet', where: 'yard', x: 170, y: 274, radius: 36, difficulty: 'medium', type: 'disappear', desc: 'A street lamp goes dark' },
      { id: 'wreathshop', where: 'yard', x: 249, y: 258, radius: 34, difficulty: 'medium', type: 'disappear', desc: 'The shop window wreath is gone' },
      { id: 'benchgift', where: 'yard', x: 190, y: 360, radius: 38, difficulty: 'medium', type: 'addition', desc: 'A gift appears on the bench' },
      { id: 'poster', where: 'yard', x: 390, y: 276, radius: 38, difficulty: 'medium', type: 'offset', desc: 'The shop poster tilts' },
      { id: 'housewindows', where: 'yard', x: 510, y: 190, radius: 46, difficulty: 'hard', type: 'count', desc: 'Two house windows go dark' },
      { id: 'icicles', where: 'yard', x: 120, y: 138, radius: 38, difficulty: 'hard', type: 'count', desc: 'Icicles melt off the roof' },
      { id: 'squarebauble', where: 'square', x: 334, y: 186, radius: 34, difficulty: 'easy', type: 'colour', desc: 'A bauble on the big tree turns blue' },
      { id: 'benchstocking', where: 'square', x: 444, y: 392, radius: 36, difficulty: 'easy', type: 'addition', desc: 'A stocking appears on the square bench' },
      { id: 'fountain', where: 'square', x: 140, y: 400, radius: 42, difficulty: 'medium', type: 'colour', desc: 'The frozen fountain turns deeper blue' },
      { id: 'stallawning', where: 'square', x: 95, y: 240, radius: 44, difficulty: 'medium', type: 'colour', desc: 'The market stall roof turns green' },
      { id: 'snowmansquare', where: 'square', x: 554, y: 366, radius: 36, difficulty: 'medium', type: 'size', desc: "The square snowman's carrot nose shrinks" },
      { id: 'giftpile', where: 'square', x: 380, y: 398, radius: 44, difficulty: 'medium', type: 'count', desc: 'Two gifts leave the pile under the tree' },
      { id: 'squarestar', where: 'square', x: 300, y: 66, radius: 38, difficulty: 'hard', type: 'size', desc: 'The big tree star shrinks' },
      { id: 'stringbulbs', where: 'square', x: 300, y: 122, radius: 48, difficulty: 'hard', type: 'count', desc: 'String-light bulbs go missing' },
      { id: 'treebaublesq', where: 'square', x: 282, y: 282, radius: 36, difficulty: 'hard', type: 'count', desc: 'A bauble vanishes from the big tree' },
      { id: 'trainshop', where: 'shop', x: 208, y: 146, radius: 44, difficulty: 'easy', type: 'colour', desc: 'The toy train turns green' },
      { id: 'candyjarshop', where: 'shop', x: 382, y: 222, radius: 40, difficulty: 'easy', type: 'colour', desc: 'The candy jar lid turns green' },
      { id: 'mugshop', where: 'shop', x: 461, y: 318, radius: 34, difficulty: 'easy', type: 'colour', desc: 'The counter mug turns blue' },
      { id: 'shelfjars', where: 'shop', x: 340, y: 148, radius: 46, difficulty: 'medium', type: 'count', desc: 'Two jars leave the shelf' },
      { id: 'pricetag', where: 'shop', x: 430, y: 252, radius: 34, difficulty: 'medium', type: 'offset', desc: 'The price tag tilts' },
      { id: 'hangstar', where: 'shop', x: 210, y: 88, radius: 36, difficulty: 'medium', type: 'disappear', desc: 'The hanging star is gone' },
      { id: 'teddyshop', where: 'shop', x: 468, y: 322, radius: 44, difficulty: 'hard', type: 'size', desc: 'The shop teddy shrinks' },
      { id: 'bookshop', where: 'shop', x: 130, y: 312, radius: 44, difficulty: 'hard', type: 'count', desc: 'Three books leave the shop shelf' },
      { id: 'skymoon', where: 'sky', x: 460, y: 110, radius: 48, difficulty: 'medium', type: 'size', desc: 'The sky moon shrinks' },
      { id: 'constellation', where: 'sky', x: 334, y: 134, radius: 46, difficulty: 'medium', type: 'addition', desc: 'A constellation appears' },
      { id: 'skystars', where: 'sky', x: 200, y: 120, radius: 48, difficulty: 'hard', type: 'count', desc: 'Stars go missing from the sky' },
      { id: 'smoke', where: 'sky', x: 146, y: 262, radius: 42, difficulty: 'hard', type: 'count', desc: 'Chimney smoke puffs vanish' },
      { id: 'giftribbon', where: 'wardrobe', x: 150, y: 240, radius: 44, difficulty: 'easy', type: 'colour', desc: 'A gift in the wardrobe changes colour' },
      { id: 'teddy', where: 'wardrobe', x: 478, y: 212, radius: 46, difficulty: 'easy', type: 'colour', desc: 'The teddy turns grey-blue' },
      { id: 'giftgone', where: 'wardrobe', x: 268, y: 242, radius: 42, difficulty: 'medium', type: 'disappear', desc: 'A gift is missing from the wardrobe' },
      { id: 'cardtilt', where: 'wardrobe', x: 272, y: 322, radius: 40, difficulty: 'medium', type: 'offset', desc: 'The Christmas card tilts' },
      { id: 'ornaments', where: 'wardrobe', x: 300, y: 128, radius: 48, difficulty: 'hard', type: 'count', desc: 'Two ornaments leave the shelf' },
      { id: 'bell', where: 'wardrobe', x: 392, y: 340, radius: 36, difficulty: 'hard', type: 'size', desc: 'The bell clapper shrinks' },
      { id: 'seal', where: 'drawer', x: 150, y: 314, radius: 38, difficulty: 'easy', type: 'colour', desc: 'The heart seal turns gold' },
      { id: 'jarlid', where: 'drawer', x: 456, y: 100, radius: 40, difficulty: 'easy', type: 'colour', desc: 'The candy jar lid turns green' },
      { id: 'canegone', where: 'drawer', x: 248, y: 140, radius: 38, difficulty: 'medium', type: 'disappear', desc: 'A candy cane is missing' },
      { id: 'keygone', where: 'drawer', x: 368, y: 300, radius: 40, difficulty: 'medium', type: 'disappear', desc: 'The golden key is gone' },
      { id: 'candies2', where: 'drawer', x: 456, y: 162, radius: 44, difficulty: 'hard', type: 'count', desc: 'Three candies leave the jar' },
      { id: 'drawercookies', where: 'drawer', x: 220, y: 330, radius: 46, difficulty: 'hard', type: 'count', desc: 'Two cookies leave the drawer' },
      { id: 'treegift', where: 'bed', x: 140, y: 364, radius: 46, difficulty: 'easy', type: 'colour', desc: 'A gift under the bed turns blue' },
      { id: 'treecard', where: 'bed', x: 300, y: 330, radius: 38, difficulty: 'easy', type: 'colour', desc: 'The card heart turns teal' },
      { id: 'train', where: 'bed', x: 486, y: 368, radius: 48, difficulty: 'medium', type: 'disappear', desc: 'The toy train under the bed is gone' },
      { id: 'teddysize', where: 'bed', x: 486, y: 308, radius: 42, difficulty: 'hard', type: 'size', desc: 'The teddy under the bed shrinks' },
    ],
  },
  {
    id: 'newyear',
    name: { en: 'Spring Festival', zh: '春节快乐' },
    explorable: true,
    theme: 'ny',
    fixedDiff: 'lanternlit',
    diffCount: 12,
    cats: HERO_CATS.map((c) => ({ id: c.id, x: 0, y: 0, r: c.r, pitch: c.pitch })),
    // 12 differences per game from this pool of 54 (see main.js):
    // 4 easy / 4 medium / 4 hard, at least 5 types, living room +
    // street + stage + bedroom always contribute, set never repeats
    // last game. The red lanterns are the fixed hard 'dark' difference.
    // View ids are shared with level 2's map graph: main = living
    // room, yard = street, square = stage, shop = bedroom.
    diffs: [
      { id: 'lanternlit', where: 'main', x: 300, y: 84, radius: 52, difficulty: 'hard', type: 'dark', needsDark: true, desc: 'Switch the lights off: one pair of red lanterns keeps glowing, the other goes dark' },
      { id: 'fu', where: 'main', x: 218, y: 198, radius: 36, difficulty: 'easy', type: 'colour', desc: 'The fu character turns teal' },
      { id: 'tangyuan', where: 'main', x: 196, y: 362, radius: 40, difficulty: 'easy', type: 'count', desc: 'Two tangyuan leave the bowl' },
      { id: 'calendar', where: 'main', x: 168, y: 104, radius: 38, difficulty: 'easy', type: 'disappear', desc: 'The Spring Festival calendar is gone' },
      { id: 'cushion', where: 'main', x: 161, y: 321, radius: 38, difficulty: 'medium', type: 'colour', desc: 'The fu cushion turns teal' },
      { id: 'couplet', where: 'main', x: 126, y: 238, radius: 42, difficulty: 'medium', type: 'offset', desc: 'The couplet by the door tilts' },
      { id: 'tvcat', where: 'main', x: 300, y: 219, radius: 40, difficulty: 'medium', type: 'addition', desc: 'A cat appears on the TV' },
      { id: 'moonwin', where: 'main', x: 466, y: 92, radius: 38, difficulty: 'medium', type: 'size', desc: 'The moon in the round window shrinks' },
      { id: 'rug', where: 'main', x: 300, y: 424, radius: 44, difficulty: 'medium', type: 'colour', desc: 'The rug turns teal' },
      { id: 'teapot', where: 'main', x: 268, y: 354, radius: 34, difficulty: 'hard', type: 'disappear', desc: 'The gold stripe leaves the teapot' },
      { id: 'kumquat', where: 'main', x: 502, y: 318, radius: 40, difficulty: 'hard', type: 'count', desc: 'Two kumquats leave the tree' },
      { id: 'candytray', where: 'main', x: 324, y: 372, radius: 38, difficulty: 'hard', type: 'disappear', desc: 'The candy tray is gone' },
      { id: 'bedquilt', where: 'shop', x: 205, y: 330, radius: 46, difficulty: 'easy', type: 'colour', desc: 'The red quilt turns pink' },
      { id: 'desklamp', where: 'shop', x: 420, y: 252, radius: 38, difficulty: 'easy', type: 'colour', desc: 'The desk lamp shade turns blue' },
      { id: 'bedslippers', where: 'shop', x: 250, y: 412, radius: 40, difficulty: 'easy', type: 'colour', desc: 'The slippers turn teal' },
      { id: 'pillowfu', where: 'shop', x: 130, y: 284, radius: 36, difficulty: 'medium', type: 'addition', desc: 'A fu appears on the pillow' },
      { id: 'bedmoon', where: 'shop', x: 300, y: 104, radius: 44, difficulty: 'medium', type: 'size', desc: 'The bedroom full moon shrinks' },
      { id: 'wardknot', where: 'shop', x: 500, y: 216, radius: 40, difficulty: 'medium', type: 'disappear', desc: 'The Chinese knot on the wardrobe is gone' },
      { id: 'bedphoto', where: 'shop', x: 455, y: 130, radius: 40, difficulty: 'medium', type: 'offset', desc: 'The photo frame tilts' },
      { id: 'curtain', where: 'shop', x: 235, y: 150, radius: 42, difficulty: 'hard', type: 'count', desc: 'Curtain tassels go missing' },
      { id: 'alarmclock', where: 'shop', x: 360, y: 285, radius: 36, difficulty: 'hard', type: 'offset', desc: 'The alarm clock shows a different time' },
      { id: 'bedvase', where: 'shop', x: 90, y: 330, radius: 40, difficulty: 'hard', type: 'disappear', desc: 'The plum vase is gone' },
      { id: 'streetmoon', where: 'yard', x: 500, y: 80, radius: 48, difficulty: 'easy', type: 'size', desc: 'The full moon over the street shrinks' },
      { id: 'tanghulu', where: 'yard', x: 176, y: 344, radius: 38, difficulty: 'easy', type: 'count', desc: 'A candied hawthorn leaves the skewer' },
      { id: 'lionribbon', where: 'yard', x: 455, y: 348, radius: 40, difficulty: 'easy', type: 'colour', desc: "The stone lion's ribbon turns teal" },
      { id: 'rabbitlantern', where: 'yard', x: 238, y: 338, radius: 40, difficulty: 'easy', type: 'addition', desc: 'A rabbit lantern appears on the street' },
      { id: 'lanternstring', where: 'yard', x: 300, y: 132, radius: 48, difficulty: 'medium', type: 'count', desc: 'Lanterns leave the string across the street' },
      { id: 'stallsign', where: 'yard', x: 200, y: 284, radius: 42, difficulty: 'medium', type: 'colour', desc: 'The tanghulu stall roof turns green' },
      { id: 'bicycle', where: 'yard', x: 392, y: 356, radius: 44, difficulty: 'medium', type: 'disappear', desc: 'The bicycle is gone' },
      { id: 'papercut', where: 'yard', x: 352, y: 225, radius: 38, difficulty: 'medium', type: 'addition', desc: 'A paper-cut flower appears in the window' },
      { id: 'doorfu', where: 'yard', x: 70, y: 252, radius: 38, difficulty: 'hard', type: 'offset', desc: 'The fu on the red door tilts' },
      { id: 'rooftiles', where: 'yard', x: 300, y: 148, radius: 44, difficulty: 'hard', type: 'count', desc: 'Roof tiles go missing' },
      { id: 'crackercount', where: 'yard', x: 300, y: 300, radius: 40, difficulty: 'hard', type: 'count', desc: 'Firecrackers leave the string' },
      { id: 'plum', where: 'yard', x: 414, y: 246, radius: 44, difficulty: 'hard', type: 'colour', desc: 'The plum blossom turns blue' },
      { id: 'drumface', where: 'square', x: 120, y: 352, radius: 44, difficulty: 'easy', type: 'colour', desc: 'The drum face turns blue' },
      { id: 'stagemoon', where: 'square', x: 300, y: 74, radius: 46, difficulty: 'easy', type: 'size', desc: 'The moon over the stage shrinks' },
      { id: 'stageflowers', where: 'square', x: 448, y: 398, radius: 44, difficulty: 'easy', type: 'count', desc: 'Flower pots leave the stage' },
      { id: 'dancersleeve', where: 'square', x: 238, y: 292, radius: 42, difficulty: 'medium', type: 'colour', desc: "A lion dancer's cape trim turns teal" },
      { id: 'dancerfan', where: 'square', x: 362, y: 284, radius: 44, difficulty: 'medium', type: 'addition', desc: 'A lion dancer gains a lettuce bundle' },
      { id: 'curtaintassel', where: 'square', x: 90, y: 205, radius: 40, difficulty: 'medium', type: 'count', desc: 'Curtain tassels go missing' },
      { id: 'stagelantern', where: 'square', x: 70, y: 92, radius: 38, difficulty: 'hard', type: 'disappear', desc: 'A stage lantern is gone' },
      { id: 'banner', where: 'square', x: 504, y: 244, radius: 42, difficulty: 'hard', type: 'offset', desc: 'The stage banner tilts' },
      { id: 'wardgift', where: 'wardrobe', x: 300, y: 238, radius: 46, difficulty: 'easy', type: 'colour', desc: 'The festival gift box turns teal' },
      { id: 'lioneye', where: 'wardrobe', x: 470, y: 182, radius: 42, difficulty: 'medium', type: 'size', desc: "The lion head's eyes shrink" },
      { id: 'wardpackets', where: 'wardrobe', x: 370, y: 334, radius: 42, difficulty: 'medium', type: 'disappear', desc: 'Red packets leave the cabinet' },
      { id: 'wardoranges', where: 'wardrobe', x: 206, y: 140, radius: 46, difficulty: 'hard', type: 'count', desc: 'Oranges leave the cabinet shelf' },
      { id: 'drawerseal', where: 'drawer', x: 150, y: 196, radius: 36, difficulty: 'easy', type: 'colour', desc: 'The gold fu seal turns teal' },
      { id: 'drawercandy', where: 'drawer', x: 470, y: 322, radius: 42, difficulty: 'easy', type: 'colour', desc: 'The candy jar lid turns green' },
      { id: 'drawerscissors', where: 'drawer', x: 450, y: 150, radius: 42, difficulty: 'medium', type: 'disappear', desc: 'The scissors are gone' },
      { id: 'drawercoins', where: 'drawer', x: 300, y: 302, radius: 46, difficulty: 'hard', type: 'count', desc: 'Gold coins leave the drawer' },
      { id: 'bedbox', where: 'bed', x: 150, y: 340, radius: 46, difficulty: 'easy', type: 'colour', desc: 'The fu box under the sofa turns teal' },
      { id: 'bedslipper', where: 'bed', x: 420, y: 404, radius: 42, difficulty: 'easy', type: 'colour', desc: 'The slippers under the sofa turn teal' },
      { id: 'bedpacket', where: 'bed', x: 300, y: 352, radius: 40, difficulty: 'medium', type: 'disappear', desc: 'A red packet under the sofa is gone' },
      { id: 'bedlion', where: 'bed', x: 470, y: 322, radius: 46, difficulty: 'hard', type: 'size', desc: 'The toy lion under the sofa shrinks' },
    ],
  }
];

// ---------- shared cat artwork with reaction overlays ----------
function heart(x, y, s, col) {
  return `<path d="M ${x} ${y + 6 * s} C ${x - 11 * s} ${y - 4 * s} ${x - 5 * s} ${y - 12 * s} ${x} ${y - 5 * s} C ${x + 5 * s} ${y - 12 * s} ${x + 11 * s} ${y - 4 * s} ${x} ${y + 6 * s} Z" fill="${col}"/>`;
}

function catFx(x, y, s) {
  // Hidden reaction overlays, revealed by .react-* classes (style.css).
  let spikes = '';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const r1 = 40 * s, r2 = 56 * s;
    const cx = x, cy = y + 8 * s;
    spikes += `M ${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1 * 1.12} L ${cx + Math.cos(a + 0.16) * r2} ${cy + Math.sin(a + 0.16) * r2 * 1.12} L ${cx + Math.cos(a + 0.32) * r1} ${cy + Math.sin(a + 0.32) * r1 * 1.12} `;
  }
  return `
  <g class="fx fx-puff"><path d="${spikes}" fill="none" stroke="#ffd166" stroke-width="${3.2 * s}" stroke-linejoin="round"/></g>
  <g class="fx fx-hearts">${heart(x - 34 * s, y - 64 * s, 1.5 * s, '#ff7d9c')}${heart(x + 2 * s, y - 84 * s, 1.9 * s, '#ff5d84')}${heart(x + 36 * s, y - 62 * s, 1.35 * s, '#ffa7bc')}</g>
  <g class="fx fx-hiss">
    <ellipse cx="${x}" cy="${y - 6 * s}" rx="${7 * s}" ry="${9 * s}" fill="#7a2436"/>
    <path d="M ${x - 5 * s} ${y - 13 * s} l ${2.5 * s} ${6 * s} l ${2.5 * s} ${-6 * s} M ${x + 5 * s} ${y - 13 * s} l ${-2.5 * s} ${6 * s} l ${-2.5 * s} ${-6 * s}" fill="#ffffff"/>
    <path d="M ${x + 34 * s} ${y - 26 * s} q ${14 * s} ${4 * s} ${20 * s} ${14 * s} M ${x + 38 * s} ${y - 12 * s} q ${13 * s} ${1 * s} ${20 * s} ${8 * s}" fill="none" stroke="#cfd8ff" stroke-width="${2.6 * s}" stroke-linecap="round"/>
    <text x="${x + 58 * s}" y="${y - 30 * s}" font-size="${17 * s}" font-weight="700" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">hiss!</text>
  </g>
  <g class="fx fx-meow">
    <rect x="${x + 30 * s}" y="${y - 86 * s}" width="${74 * s}" height="${34 * s}" rx="${16 * s}" fill="#fff6e0"/>
    <path d="M ${x + 40 * s} ${y - 54 * s} l ${-8 * s} ${14 * s} l ${18 * s} ${-10 * s} z" fill="#fff6e0"/>
    <text x="${x + 67 * s}" y="${y - 63 * s}" text-anchor="middle" font-size="${19 * s}" font-weight="700" fill="#8a4a2b" font-family="Georgia,serif">meow~</text>
  </g>`;
}

function catSitting(x, y, s, o) {
  const tail = o.tailDir > 0
    ? `M ${x + 34 * s} ${y + 38 * s} q ${44 * s} ${2 * s} ${40 * s} ${-34 * s} q ${-2 * s} ${-18 * s} ${-16 * s} ${-20 * s}`
    : `M ${x + 34 * s} ${y + 38 * s} q ${46 * s} ${14 * s} ${52 * s} ${34 * s} q ${3 * s} ${14 * s} ${-10 * s} ${16 * s}`;
  const stripes = o.stripes ? `
    <path d="M ${x - 26 * s} ${y + 2 * s} q ${8 * s} ${6 * s} ${16 * s} ${2 * s} M ${x - 28 * s} ${y + 18 * s} q ${8 * s} ${6 * s} ${16 * s} ${2 * s} M ${x + 12 * s} ${y + 2 * s} q ${8 * s} ${4 * s} ${16 * s} ${-2 * s}" fill="none" stroke="${o.stripes}" stroke-width="${3.4 * s}" stroke-linecap="round"/>` : '';
  const scarf = o.scarf ? `
    <path d="M ${x - 24 * s} ${y + 4 * s} q ${24 * s} ${14 * s} ${48 * s} 0 l ${-3 * s} ${13 * s} q ${-21 * s} ${10 * s} ${-42 * s} 0 z" fill="${o.scarf}"/>
    <path d="M ${x + 14 * s} ${y + 14 * s} l ${12 * s} ${30 * s} l ${-15 * s} ${4 * s} l ${-8 * s} ${-28 * s} z" fill="${o.scarf}"/>
    <path d="M ${x + 12 * s} ${y + 40 * s} l ${13 * s} ${-3 * s}" stroke="#ffffff" stroke-width="${3 * s}" stroke-linecap="round" opacity="0.65"/>` : '';
  const bell = o.bell ? `
    <path d="M ${x - 20 * s} ${y + 2 * s} q ${20 * s} ${12 * s} ${40 * s} 0" fill="none" stroke="#c94f6d" stroke-width="${5 * s}"/>
    <circle cx="${x}" cy="${y + 15 * s}" r="${7.5 * s}" fill="#ffd166" stroke="#c9853a" stroke-width="${2 * s}"/>
    <line x1="${x - 6 * s}" y1="${y + 17 * s}" x2="${x + 6 * s}" y2="${y + 17 * s}" stroke="#c9853a" stroke-width="${2 * s}"/>` : '';
  const bow = o.bow ? `
    <path d="M ${x - 20 * s} ${y + 2 * s} q ${20 * s} ${12 * s} ${40 * s} 0" fill="none" stroke="#c94f6d" stroke-width="${5 * s}"/>
    <path d="M ${x} ${y + 13 * s} l ${-15 * s} ${-8 * s} v ${16 * s} z M ${x} ${y + 13 * s} l ${15 * s} ${-8 * s} v ${16 * s} z" fill="#ff7d9c"/>
    <circle cx="${x}" cy="${y + 13 * s}" r="${4.5 * s}" fill="#ff5d84"/>` : '';
  return `<g class="cat" data-cat="${o.id}">
    <path class="tail" d="${tail}" fill="none" stroke="${o.body}" stroke-width="${13 * s}" stroke-linecap="round"/>
    <g class="cat-body">
    <ellipse cx="${x}" cy="${y + 26 * s}" rx="${38 * s}" ry="${34 * s}" fill="${o.body}"/>
    <ellipse cx="${x}" cy="${y + 36 * s}" rx="${20 * s}" ry="${22 * s}" fill="${o.belly}"/>
    ${stripes}
    <circle cx="${x}" cy="${y - 18 * s}" r="${27 * s}" fill="${o.body}"/>
    <path d="M ${x - 24 * s} ${y - 34 * s} l ${4 * s} ${-20 * s} l ${16 * s} ${12 * s} z" fill="${o.body}"/>
    <path d="M ${x + 24 * s} ${y - 34 * s} l ${-4 * s} ${-20 * s} l ${-16 * s} ${12 * s} z" fill="${o.body}"/>
    <path d="M ${x - 19 * s} ${y - 36 * s} l ${2 * s} ${-11 * s} l ${9 * s} ${7 * s} z" fill="#f2a7b8"/>
    <path d="M ${x + 19 * s} ${y - 36 * s} l ${-2 * s} ${-11 * s} l ${-9 * s} ${7 * s} z" fill="#f2a7b8"/>
    <g class="eyes">
      <circle cx="${x - 10 * s}" cy="${y - 20 * s}" r="${3.4 * s}" fill="${o.eye}"/>
      <circle cx="${x + 10 * s}" cy="${y - 20 * s}" r="${3.4 * s}" fill="${o.eye}"/>
    </g>
    <path d="M ${x - 3 * s} ${y - 11 * s} q ${3 * s} ${3 * s} ${6 * s} 0" fill="none" stroke="${o.eye}" stroke-width="${1.8 * s}" stroke-linecap="round"/>
    <g stroke="${o.belly}" stroke-width="${1.4 * s}" stroke-linecap="round" opacity="0.8">
      <path d="M ${x - 26 * s} ${y - 12 * s} l ${-13 * s} ${-3 * s}"/><path d="M ${x - 26 * s} ${y - 7 * s} l ${-13 * s} ${2 * s}"/>
      <path d="M ${x + 26 * s} ${y - 12 * s} l ${13 * s} ${-3 * s}"/><path d="M ${x + 26 * s} ${y - 7 * s} l ${13 * s} ${2 * s}"/>
    </g>
    <ellipse cx="${x - 18 * s}" cy="${y + 58 * s}" rx="${11 * s}" ry="${6 * s}" fill="${o.body}"/>
    <ellipse cx="${x + 18 * s}" cy="${y + 58 * s}" rx="${11 * s}" ry="${6 * s}" fill="${o.body}"/>
    ${scarf}${bell}${bow}
    </g>
    ${catFx(x, y, s)}
  </g>`;
}

function catSleeping(x, y, s, o) {
  return `<g class="cat" data-cat="${o.id}">
    <g class="cat-body breathe">
    <ellipse cx="${x}" cy="${y}" rx="${46 * s}" ry="${20 * s}" fill="${o.body}"/>
    <path d="M ${x - 30 * s} ${y - 12 * s} q ${6 * s} ${10 * s} 0 ${20 * s}" fill="none" stroke="${o.stripe}" stroke-width="${4 * s}" stroke-linecap="round"/>
    <path d="M ${x - 12 * s} ${y - 16 * s} q ${6 * s} ${12 * s} 0 ${24 * s}" fill="none" stroke="${o.stripe}" stroke-width="${4 * s}" stroke-linecap="round"/>
    <circle cx="${x + 38 * s}" cy="${y - 4 * s}" r="${17 * s}" fill="${o.body}"/>
    <path d="M ${x + 26 * s} ${y - 16 * s} l ${2 * s} ${-12 * s} l ${10 * s} ${8 * s} z" fill="${o.body}"/>
    <path d="M ${x + 48 * s} ${y - 16 * s} l ${-2 * s} ${-12 * s} l ${-10 * s} ${8 * s} z" fill="${o.body}"/>
    <path d="M ${x + 30 * s} ${y - 4 * s} q ${4 * s} ${3 * s} ${8 * s} 0 M ${x + 42 * s} ${y - 4 * s} q ${4 * s} ${3 * s} ${8 * s} 0" fill="none" stroke="#4a3a30" stroke-width="${1.8 * s}" stroke-linecap="round"/>
    <path class="tail" d="M ${x - 44 * s} ${y + 8 * s} q ${-16 * s} ${8 * s} ${-6 * s} ${16 * s}" fill="none" stroke="${o.body}" stroke-width="${9 * s}" stroke-linecap="round"/>
    </g>
    <g class="zzz">
      <text x="${x + 58 * s}" y="${y - 26 * s}" font-size="${15 * s}" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text>
      <text x="${x + 68 * s}" y="${y - 42 * s}" font-size="${20 * s}" fill="#cfd8ff" font-family="Georgia,serif" font-style="italic">z</text>
    </g>
    ${catFx(x + 18 * s, y - 6 * s, s)}
  </g>`;
}

function steam(x, y, s = 1, cls = 'steam') {
  return `<g class="${cls}" fill="none" stroke="#ffffff" stroke-width="${3 * s}" stroke-linecap="round">
    <path d="M ${x - 8 * s} ${y} q ${-6 * s} ${-12 * s} 0 ${-22 * s}"/>
    <path d="M ${x + 8 * s} ${y} q ${6 * s} ${-12 * s} 0 ${-22 * s}"/>
  </g>`;
}

const stars = [
  [58, 66], [86, 128], [118, 58], [196, 70], [208, 132], [66, 168],
  [128, 160], [176, 176], [96, 96], [214, 100],
];

// ================= Level 2: dawn bakery (different geometry) =================
function renderBakery(B) {
  const uid = `bakery${B ? 'B' : 'A'}`;
  const sunR = B ? 20 : 31;
  const scarfCol = B ? '#2e9e8f' : '#d64545';
  const loafCount = B ? 4 : 5;
  const cherryCount = B ? 1 : 3;

  let awning = '';
  for (let i = 0; i < 10; i++) {
    awning += `<path d="M ${i * 60} 0 h 60 v 34 q -15 14 -30 0 q -15 14 -30 0 z" fill="${i % 2 ? '#f7e8c8' : '#c65b45'}"/>`;
  }
  let tiles = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) {
    if ((r + c) % 2) tiles += `<rect x="${c * 50}" y="${392 + r * 20}" width="50" height="20" fill="#e8cfae"/>`;
  }
  const loaf = (x, y, s = 1) => `<g>
    <ellipse cx="${x}" cy="${y}" rx="${21 * s}" ry="${13 * s}" fill="#d99a55"/>
    <path d="M ${x - 11 * s} ${y - 6 * s} q ${5 * s} ${-5 * s} ${10 * s} 0 M ${x + 1 * s} ${y - 7 * s} q ${5 * s} ${-5 * s} ${10 * s} 0" fill="none" stroke="#a96f35" stroke-width="${2.4 * s}" stroke-linecap="round"/>
  </g>`;
  let shelfLoaves = '';
  for (let i = 0; i < loafCount; i++) shelfLoaves += loaf(76 + i * 40, 214);
  let croissants = '';
  for (let i = 0; i < 4; i++) {
    const x = 70 + i * 40;
    croissants += `<path d="M ${x - 16} 158 q 16 -20 32 0 q -6 8 -16 8 q -10 0 -16 -8z" fill="#e0aa5e"/>
      <path d="M ${x - 6} 146 v 14 M ${x + 6} 146 v 14" stroke="#b57f3c" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  let cherries = '';
  const cherryPos = [[132, 318], [150, 310], [168, 318]];
  for (let i = 0; i < cherryCount; i++) {
    cherries += `<circle cx="${cherryPos[i][0]}" cy="${cherryPos[i][1]}" r="7" fill="#c22e4a"/>
      <path d="M ${cherryPos[i][0]} ${cherryPos[i][1] - 6} q 3 -7 9 -8" fill="none" stroke="#3d9e5f" stroke-width="2.2"/>`;
  }
  const chime = B ? '' : `<g class="chime">
    <line x1="548" y1="44" x2="548" y2="78" stroke="#7a4a2b" stroke-width="3"/>
    <ellipse cx="548" cy="86" rx="17" ry="9" fill="#8a5a33"/>
    ${[-13, -4, 5, 14].map((dx, i) => `<line x1="${548 + dx}" y1="92" x2="${548 + dx}" y2="${116 + (i % 2) * 12}" stroke="#aab3d6" stroke-width="2"/><rect x="${544 + dx}" y="${116 + (i % 2) * 12}" width="8" height="22" rx="3" fill="#c9d4e8"/>`).join('')}
    <circle cx="548" cy="150" r="5" fill="#d64545"/>
  </g>`;
  const balloon = B ? `<g class="balloon">
    <path d="M 62 96 q -8 30 4 52" fill="none" stroke="#8a5a33" stroke-width="2.2"/>
    <ellipse cx="62" cy="72" rx="24" ry="30" fill="#ff7d9c"/>
    <ellipse cx="53" cy="60" rx="8" ry="13" fill="#ffb3c4"/>
    <path d="M 57 101 h 10 l -5 8 z" fill="#e85d80"/>
  </g>` : '';
  // Clock: A shows 7:00, B shows 8:00 (hour hand moves).
  const hourAngle = B ? 240 : 210;
  const hx = 362 + Math.sin(hourAngle * Math.PI / 180) * 17;
  const hy = 104 - Math.cos(hourAngle * Math.PI / 180) * 17;

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Dawn Bakery picture ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wall${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f2d7ae"/><stop offset="1" stop-color="#e3b98a"/>
    </linearGradient>
    <linearGradient id="dawn${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7a6bb5"/><stop offset="0.55" stop-color="#e88a5e"/><stop offset="1" stop-color="#ffd98a"/>
    </linearGradient>
    <clipPath id="arch${uid}"><path d="M 478 300 V 130 a 49 62 0 0 1 98 0 V 300 Z"/></clipPath>
  </defs>
  <rect width="600" height="450" fill="url(#wall${uid})"/>
  <rect y="392" width="600" height="58" fill="#d9b98c"/>${tiles}
  ${awning}

  <g>
    <rect x="96" y="56" width="176" height="40" rx="12" fill="#6b3a26"/>
    <rect x="96" y="56" width="176" height="40" rx="12" fill="none" stroke="#ffd98a" stroke-width="3"/>
    <text x="184" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="23" letter-spacing="4" fill="#fff0d0">BAKERY</text>
  </g>
  ${balloon}

  <!-- bread shelf wall (left) -->
  <rect x="36" y="166" width="272" height="10" rx="4" fill="#8a5a33"/>
  ${croissants}
  <rect x="36" y="232" width="272" height="10" rx="4" fill="#8a5a33"/>
  ${shelfLoaves}
  <g>
    <rect x="268" y="196" width="34" height="36" rx="7" fill="#b8568e"/>
    <rect x="272" y="188" width="26" height="9" rx="3" fill="#6b3a26"/>
    <rect x="274" y="206" width="22" height="15" rx="2" fill="#fff0d0"/>
  </g>
  ${catSleeping(248, 150, 0.72, { id: 'loaf', body: '#e8a75c', stripe: '#c47b35' })}

  <!-- oven (centre) with flickering fire -->
  <g>
    <rect x="300" y="176" width="148" height="216" rx="16" fill="#9c5a44"/>
    ${[200, 232, 264, 296, 328, 360].map((y) => `<line x1="300" y1="${y}" x2="448" y2="${y}" stroke="#7e4634" stroke-width="3"/>`).join('')}
    <path d="M 326 392 V 268 a 48 52 0 0 1 96 0 V 392 Z" fill="#3a2118"/>
    <ellipse cx="374" cy="372" rx="40" ry="13" fill="#ff8a3d" opacity="0.85"/>
    <g class="flame">
      <path d="M 340 378 q 2 -44 18 -58 q 3 22 15 32 q 11 -18 9 -40 q 22 20 20 66 q -31 12 -62 0z" fill="#ffb454"/>
      <path d="M 356 378 q 3 -28 15 -38 q 12 12 13 38 q -14 7 -28 0z" fill="#ffe3a0"/>
    </g>
    <rect x="338" y="380" width="72" height="10" rx="5" fill="#5d3820"/>
    <rect x="356" y="128" width="36" height="52" rx="6" fill="#7e4634"/>
    ${steam(374, 122, 1.1)}
  </g>

  <!-- wall clock -->
  <g>
    <circle cx="362" cy="104" r="30" fill="#fff6e0" stroke="#6b3a26" stroke-width="6"/>
    ${[0, 90, 180, 270].map((a) => `<circle cx="${362 + Math.sin(a * Math.PI / 180) * 22}" cy="${104 - Math.cos(a * Math.PI / 180) * 22}" r="2.6" fill="#6b3a26"/>`).join('')}
    <line x1="362" y1="104" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#6b3a26" stroke-width="5" stroke-linecap="round"/>
    <line x1="362" y1="104" x2="362" y2="82" stroke="#6b3a26" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="362" cy="104" r="4" fill="#c65b45"/>
  </g>

  <!-- arched dawn window (right) -->
  <path d="M 470 308 V 130 a 57 70 0 0 1 114 0 V 308 Z" fill="#6b3a26"/>
  <g clip-path="url(#arch${uid})">
    <rect x="478" y="62" width="98" height="238" fill="url(#dawn${uid})"/>
    <g class="sunrays">
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${527 + Math.cos(a * Math.PI / 180) * (sunR + 6)}" y1="${212 + Math.sin(a * Math.PI / 180) * (sunR + 6)}" x2="${527 + Math.cos(a * Math.PI / 180) * (sunR + 17)}" y2="${212 + Math.sin(a * Math.PI / 180) * (sunR + 17)}" stroke="#ffe3a0" stroke-width="4" stroke-linecap="round"/>`).join('')}
    </g>
    <circle class="glow" cx="527" cy="212" r="${sunR + 14}" fill="#ffd98a" opacity="0.35"/>
    <circle cx="527" cy="212" r="${sunR}" fill="#ffe9a8"/>
    <path d="M 478 300 Q 512 252 540 278 Q 562 260 576 280 V 300 Z" fill="#8a5a6b"/>
    <path d="M 492 128 q 7 -8 14 0 q 7 -8 14 0 M 522 106 q 6 -7 12 0 q 6 -7 12 0" fill="none" stroke="#4a3a5e" stroke-width="2.6" stroke-linecap="round"/>
  </g>
  <line x1="527" y1="70" x2="527" y2="300" stroke="#6b3a26" stroke-width="6"/>
  <rect x="462" y="304" width="130" height="12" rx="5" fill="#8a5a33"/>
  ${chime}
  <g>
    <rect x="474" y="276" width="26" height="28" rx="6" fill="#3ec6b8"/>
    <rect x="478" y="269" width="18" height="8" rx="3" fill="#6b3a26"/>
  </g>

  <!-- display counter (bottom left) with the cherry cake -->
  <g>
    <rect x="28" y="356" width="292" height="78" rx="10" fill="#7a4a2b"/>
    <rect x="40" y="366" width="268" height="46" rx="8" fill="#cfe8ec" opacity="0.55"/>
    <rect x="40" y="366" width="268" height="46" rx="8" fill="none" stroke="#e8f4f6" stroke-width="3"/>
    ${[86, 150, 214, 272].map((x, i) => `<g><rect x="${x - 22}" y="392" width="44" height="16" rx="4" fill="${['#f2a7b8', '#ffe3a0', '#b8e0c8', '#f7c8a0'][i]}"/><circle cx="${x}" cy="388" r="6" fill="#c22e4a"/></g>`).join('')}
    <rect x="20" y="346" width="308" height="14" rx="6" fill="#96683d"/>
  </g>
  <g>
    <line x1="150" y1="346" x2="150" y2="340" stroke="#c9ccd6" stroke-width="5"/>
    <ellipse cx="150" cy="342" rx="42" ry="7" fill="#e8ecf4"/>
    <rect x="112" y="322" width="76" height="20" rx="6" fill="#8a5a33"/>
    <rect x="120" y="306" width="60" height="18" rx="6" fill="#fff0d0"/>
    <path d="M 120 312 q 8 10 15 0 q 8 10 15 0 q 8 10 15 0 q 8 10 15 0" fill="none" stroke="#f2a7b8" stroke-width="5"/>
    ${cherries}
  </g>
  <g>
    <rect x="238" y="316" width="58" height="30" rx="6" fill="#3a7bd5"/>
    <text x="267" y="337" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#ffffff">OPEN</text>
  </g>

  <!-- basket kitten (bottom left corner) -->
  ${catSitting(84, 372, 0.78, { id: 'crumb', body: '#f0e6d8', belly: '#ffffff', eye: '#22303c', tailDir: 1, stripes: '#d9a05b' })}
  <g>
    <path d="M 34 402 h 100 l -12 40 h -76 z" fill="#b57f3c"/>
    <path d="M 40 416 h 88 M 46 430 h 76" stroke="#8a5a26" stroke-width="4"/>
    <path d="M 58 402 v 38 M 84 402 v 40 M 110 402 v 38" stroke="#8a5a26" stroke-width="4"/>
  </g>

  <!-- scarf cat on a stool by the window -->
  <g>
    <ellipse cx="500" cy="424" rx="46" ry="10" fill="#8a5a33"/>
    <line x1="472" y1="424" x2="462" y2="448" stroke="#6b3a26" stroke-width="8" stroke-linecap="round"/>
    <line x1="528" y1="424" x2="538" y2="448" stroke="#6b3a26" stroke-width="8" stroke-linecap="round"/>
  </g>
  ${catSitting(500, 366, 1.0, { id: 'cocoa', body: '#6e4a35', belly: '#f4e3c1', eye: '#ffd166', tailDir: 1, scarf: scarfCol })}
</svg>`;
}

// ================= Level 3: moonlit tea garden (outdoors) =================
function renderGarden(B) {
  const uid = `garden${B ? 'B' : 'A'}`;
  const lampLit = !B;
  const koiCol = B ? '#ff9ec4' : '#ff8a3d';
  const lanternRot = B ? 12 : 0;
  const reflRx = B ? 20 : 38;
  const flyCount = B ? 3 : 5;

  let bamboo = '';
  for (const [x, h] of [[26, 300], [52, 360], [80, 270], [560, 320], [584, 260]]) {
    bamboo += `<rect x="${x}" y="${380 - h}" width="11" height="${h}" rx="5" fill="#2e7d52"/>
      ${[0.25, 0.5, 0.75].map((f) => `<line x1="${x}" y1="${380 - h * f}" x2="${x + 11}" y2="${380 - h * f}" stroke="#1f5c3a" stroke-width="3.4"/>`).join('')}
      <path d="M ${x + 5} ${384 - h} q -26 -16 -42 -8 q 18 16 42 8 M ${x + 6} ${392 - h} q 24 -20 42 -14 q -16 18 -42 14" fill="#3fae6d"/>`;
  }
  const flyPos = [[452, 128], [486, 158], [520, 132], [468, 192], [512, 196]];
  let flies = '';
  for (let i = 0; i < flyCount; i++) {
    flies += `<g class="firefly" style="animation-delay:${(i * 0.7).toFixed(1)}s"><circle cx="${flyPos[i][0]}" cy="${flyPos[i][1]}" r="10" fill="#ffe98a" opacity="0.45"/><circle cx="${flyPos[i][0]}" cy="${flyPos[i][1]}" r="3" fill="#fff3a0"/></g>`;
  }
  const koi = (x, y, col, flip) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">
    <ellipse cx="0" cy="0" rx="30" ry="12" fill="${col}"/>
    <path d="M -28 0 l -18 -12 v 24 z" fill="${col}" opacity="0.85"/>
    <circle cx="18" cy="-3" r="3" fill="#22303c"/>
    <ellipse cx="2" cy="-3" rx="10" ry="5" fill="#ffffff" opacity="0.55"/>
    <path d="M -4 8 q 8 8 16 4" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
  </g>`;

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Moonlit Tea Garden picture ${B ? 'B' : 'A'}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="night${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1e33"/><stop offset="0.6" stop-color="#14344d"/><stop offset="1" stop-color="#1d4a52"/>
    </linearGradient>
    <linearGradient id="pond${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d5a66"/><stop offset="1" stop-color="#123a4d"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#night${uid})"/>
  ${[[40, 60], [120, 40], [210, 66], [330, 44], [410, 80], [90, 120], [380, 130], [560, 60]].map(([x, y], i) =>
    `<circle class="twinkle" style="animation-delay:${(i * 0.45).toFixed(1)}s" cx="${x}" cy="${y}" r="2.2" fill="#e8ecff"/>`).join('')}
  <circle class="glow" cx="512" cy="74" r="52" fill="#fff3b0" opacity="0.16"/>
  <circle cx="512" cy="74" r="36" fill="#fff3b0"/>
  <circle cx="498" cy="62" r="7" fill="#e8d98f"/><circle cx="524" cy="88" r="5" fill="#e8d98f"/>
  <path d="M 0 238 Q 90 168 180 216 Q 270 158 360 210 Q 460 152 600 222 V 300 H 0 Z" fill="#10283a"/>
  <path d="M 0 268 Q 140 214 280 252 Q 430 206 600 258 V 320 H 0 Z" fill="#16382f"/>
  ${bamboo}

  <!-- pavilion roof + posts (top left) -->
  <g>
    <rect x="118" y="64" width="13" height="262" fill="#5d3a24"/>
    <rect x="306" y="64" width="13" height="262" fill="#5d3a24"/>
    <path d="M 58 72 L 218 18 L 378 72 L 352 88 L 218 44 L 84 88 Z" fill="#7a3b3b"/>
    <path d="M 84 88 L 218 44 L 352 88 L 340 98 L 218 58 L 96 98 Z" fill="#5e2c2c"/>
    <circle cx="218" cy="30" r="8" fill="#ffd166"/>
  </g>
  <!-- hanging paper lantern (tilts in B) -->
  <g class="sway" transform="rotate(${lanternRot} 258 64)">
    <line x1="258" y1="64" x2="258" y2="80" stroke="#2c2118" stroke-width="3"/>
    <circle class="glow" cx="258" cy="104" r="34" fill="#ffd166" opacity="0.22"/>
    <ellipse cx="258" cy="104" rx="21" ry="25" fill="#ffdf9e"/>
    <ellipse cx="258" cy="104" rx="21" ry="25" fill="none" stroke="#c9853a" stroke-width="2.4"/>
    <path d="M 237 104 h 42 M 241 89 q 17 8 34 0 M 241 119 q 17 -8 34 0" fill="none" stroke="#c9853a" stroke-width="1.8"/>
    <rect x="250" y="75" width="16" height="6" rx="2" fill="#8a5a2b"/>
    <line x1="258" y1="129" x2="258" y2="144" stroke="#c94f4f" stroke-width="3"/>
    <circle cx="258" cy="148" r="4" fill="#c94f4f"/>
  </g>
  <g class="sway" style="animation-delay:1.2s">
    <line x1="160" y1="70" x2="160" y2="84" stroke="#2c2118" stroke-width="3"/>
    <ellipse cx="160" cy="104" rx="17" ry="21" fill="#ffb3c4"/>
    <ellipse cx="160" cy="104" rx="17" ry="21" fill="none" stroke="#c96f8a" stroke-width="2.2"/>
    <line x1="160" y1="125" x2="160" y2="138" stroke="#c94f4f" stroke-width="3"/>
  </g>
  ${flies}

  <!-- deck + tea table -->
  <g>
    <rect x="104" y="326" width="236" height="16" rx="5" fill="#7a5230"/>
    ${[120, 170, 220, 270, 318].map((x) => `<line x1="${x}" y1="326" x2="${x}" y2="342" stroke="#5d3a24" stroke-width="3.4"/>`).join('')}
    <rect x="188" y="306" width="122" height="12" rx="5" fill="#8a5f36"/>
    <line x1="204" y1="318" x2="198" y2="340" stroke="#5d3a24" stroke-width="7" stroke-linecap="round"/>
    <line x1="294" y1="318" x2="300" y2="340" stroke="#5d3a24" stroke-width="7" stroke-linecap="round"/>
  </g>
  <g>
    ${B ? steam(248, 272, 1) : ''}
    <ellipse cx="248" cy="294" rx="27" ry="17" fill="#4a9db0"/>
    <path d="M 224 288 q -18 -4 -22 8 q 10 6 20 2" fill="#4a9db0"/>
    <path d="M 272 286 q 16 -8 18 4 q -8 8 -18 4" fill="none" stroke="#4a9db0" stroke-width="6"/>
    <circle cx="248" cy="276" r="6" fill="#2c5c68"/>
    <path d="M 232 282 q 16 -8 32 0" fill="none" stroke="#ffd166" stroke-width="3"/>
    <path d="M 284 300 h 20 l -3 10 h -14 z" fill="#f4e3c1"/>
    <ellipse cx="294" cy="300" rx="10" ry="3" fill="#7a9e4f"/>
  </g>

  <!-- stone lantern (goes dark in B) -->
  <g>
    ${lampLit ? '<circle class="glow" cx="96" cy="296" r="40" fill="#ffd166" opacity="0.28"/>' : ''}
    <rect x="82" y="330" width="28" height="34" rx="4" fill="#7d8a96"/>
    <rect x="74" y="318" width="44" height="12" rx="4" fill="#93a2ae"/>
    <rect x="80" y="282" width="32" height="36" rx="5" fill="#8d99a6"/>
    <rect x="88" y="290" width="16" height="20" rx="3" fill="${lampLit ? '#ffe9a8' : '#3c4652'}"/>
    <path d="M 68 282 h 56 l -10 -22 h -36 z" fill="#6e7b88"/>
    <circle cx="96" cy="254" r="6" fill="#93a2ae"/>
    <rect x="72" y="362" width="48" height="10" rx="4" fill="#6e7b88"/>
  </g>

  <!-- pond with koi, ripples and the moon's reflection -->
  <path d="M 0 368 Q 160 344 320 362 Q 480 344 600 366 V 450 H 0 Z" fill="url(#pond${uid})"/>
  <g class="ripple" fill="none" stroke="#bfe8ec" stroke-width="2.4" opacity="0.5">
    <ellipse cx="150" cy="412" rx="34" ry="8"/>
    <ellipse cx="520" cy="424" rx="42" ry="9"/>
  </g>
  <g class="shimmer">
    <ellipse cx="458" cy="384" rx="${reflRx}" ry="10" fill="#fff3b0" opacity="0.75"/>
    <ellipse cx="458" cy="402" rx="${reflRx * 0.7}" ry="7" fill="#fff3b0" opacity="0.45"/>
    <ellipse cx="458" cy="416" rx="${reflRx * 0.45}" ry="5" fill="#fff3b0" opacity="0.3"/>
  </g>
  ${koi(318, 396, koiCol, 1)}
  <ellipse cx="208" cy="430" rx="34" ry="10" fill="#2e7d52"/><circle cx="196" cy="422" r="7" fill="#ff9ec4"/>
  <g>
    <ellipse cx="96" cy="398" rx="30" ry="10" fill="#2e7d52"/>
    <path d="M 96 398 l 26 -6 a 30 10 0 0 1 -6 12 z" fill="#1d5a66"/>
    <circle cx="88" cy="390" r="8" fill="#ff9ec4"/><circle cx="88" cy="390" r="3.4" fill="#ffd166"/>
    <ellipse cx="556" cy="398" rx="26" ry="9" fill="#2e7d52"/>
  </g>

  <!-- arched bridge (right) -->
  <g>
    <path d="M 322 352 Q 442 292 562 352 L 562 368 Q 442 312 322 368 Z" fill="#a8553f"/>
    <path d="M 322 352 Q 442 292 562 352" fill="none" stroke="#7e3a2a" stroke-width="6"/>
    ${[352, 392, 442, 492, 532].map((x) => {
      const y = 352 - Math.sin((x - 322) / 240 * Math.PI) * 44;
      return `<line x1="${x}" y1="${y.toFixed(0)}" x2="${x}" y2="${(y - 34).toFixed(0)}" stroke="#7e3a2a" stroke-width="7" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M 330 322 Q 442 264 554 322" fill="none" stroke="#c96f4a" stroke-width="7" stroke-linecap="round"/>
  </g>

  <!-- rock cat by the pond -->
  <ellipse cx="150" cy="424" rx="62" ry="26" fill="#5e6b76"/>
  <ellipse cx="150" cy="412" rx="48" ry="20" fill="#75828e"/>
  ${catSitting(150, 356, 0.92, { id: 'moss', body: '#4a5560', belly: '#e8e4da', eye: '#7fe0a8', tailDir: 1, stripes: '#333d46' })}
  <!-- bridge cat: bell in A, bow in B -->
  ${catSitting(396, 262, 0.82, B
    ? { id: 'bell', body: '#e8a75c', belly: '#fff0d0', eye: '#22303c', tailDir: 1, bow: true }
    : { id: 'bell', body: '#e8a75c', belly: '#fff0d0', eye: '#22303c', tailDir: 1, bell: true })}
  <!-- white cat asleep on a cushion -->
  <ellipse cx="528" cy="340" rx="62" ry="16" fill="#8e3b5e"/>
  <ellipse cx="528" cy="334" rx="62" ry="15" fill="#a84a6e"/>
  ${catSleeping(528, 322, 0.9, { id: 'yuki', body: '#f6f2ea', stripe: '#c9ccd6' })}

  <g class="leaf-fall" fill="#7fc46d">
    <path d="M 340 120 q 10 -8 18 0 q -8 10 -18 0z"/>
    <path d="M 120 180 q 9 -7 16 0 q -7 9 -16 0z" opacity="0.8"/>
  </g>
</svg>`;
}

export function renderScene(level, variant, view = 'main', opts = {}) {
  const B = variant === 'B';
  if (level.id === 'xmas') return renderXmasView(view, B, opts);
  if (level.id === 'newyear') return renderNyView(view, B, opts);
  return renderCafeView(view, B, opts);
}
