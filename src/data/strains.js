// ============================================================
// Productinformatie voor de lightbox (klik op een product).
//
// menu.json blijft de bron van waarheid voor namen en prijzen —
// deze module hangt daar de achtergrond aan: cultivar, genetica,
// indicatieve sterkte, effecten en smaak.
//
// De soort-indeling volgt de kleurstip van de kaart (g = sativa,
// o = hybrid, r = indica), want dat is wat de legenda belooft.
// Genetica en THC-bereiken komen uit publieke cultivar-data
// (kwekers, Seedfinder, Leafly, AllBud) en zijn per definitie
// indicatief: elke oogst is anders. Dat staat ook in de noot
// onderaan elk paneel.
// ============================================================

const norm = (s) => String(s || '').toUpperCase().replace(/\s+/g, ' ').trim()

// kleuren + label per soort; tint = gloed/rand, accent = pistils/licht
const CLASS_META = {
  sativa: { label: 'Sativa', tint: '#b6ff5c', accent: '#ffb347' },
  indica: { label: 'Indica', tint: '#ff6b7f', accent: '#ff9a4d' },
  hybrid: { label: 'Hybrid', tint: '#ffb02e', accent: '#ffd166' },
  hash: { label: 'Hash', tint: '#e0a758', accent: '#ffcf8a' },
  edible: { label: 'Edible', tint: '#c98a4b', accent: '#ffd8a3' },
  joint: { label: 'Joint', tint: '#a8e04a', accent: '#ff9a3c' },
}

const DOT_TO_TYPE = { g: 'sativa', o: 'hybrid', r: 'indica' }

// ------------------------------------------------------------
// De library. Sleutel = productnaam zoals op de kaart.
// ------------------------------------------------------------
const INFO = {
  // ---------- WEED ----------
  'ORACLE OCTANE': {
    type: 'indica',
    thc: '22–28%',
    lineage: 'Blackberry Octane × Black Oracle',
    effects: ['Deep body stone', 'Euphoric', 'Munchies'],
    flavour: 'dark berry, diesel, cream',
    blurb:
      'A sweet berry cloud that slowly turns into a heavy blanket over the whole body. Built for the end of the evening, not the middle of it.',
  },
  SKYWALKER: {
    type: 'hybrid',
    thc: '20–25%',
    lineage: 'Skywalker × OG Kush (Skywalker OG)',
    effects: ['Euphoric lift', 'Heavy body', 'Sleepy'],
    flavour: 'earthy, pine, citrus, clove',
    blurb:
      'Starts with a short head-rush, then settles into the neck and shoulders. Myrcene-dominant, so it fades into a sofa-lock rather than a buzz.',
  },
  'FRUITY PEBBLES': {
    type: 'hybrid',
    thc: '18–26%',
    lineage: 'Green Ribbon × Granddaddy Purple × Tahoe Alien',
    effects: ['Uplifting', 'Giggly', 'Relaxed'],
    flavour: 'berry, sweet cereal, tropical',
    blurb:
      'The cereal-shop classic: bright and chatty up top while the body quietly lets go. The most balanced daytime-leaning hybrid on this card.',
  },
  GLITTERBOMB: {
    type: 'indica',
    thc: '21–26%',
    lineage: 'Grape Gas × OG Kush Breath',
    effects: ['Giggly', 'Deep relaxation', 'Appetite'],
    flavour: 'grape, fuel, blueberry',
    blurb:
      'Resin-coated and loud. The first ten minutes are social and giggly, after that it is a slow, syrupy body high. Heavy hitter for experienced smokers.',
  },
  KILIMANJARO: {
    type: 'sativa',
    thc: '15–20%',
    lineage: 'Pure African landrace — Kenyan slopes of Mt. Kilimanjaro',
    effects: ['Clear-headed', 'Energetic', 'Creative'],
    flavour: 'citrus, sweet herb, pepper',
    blurb:
      'Untouched landrace sativa, known locally as “elephant killer”. Fast, bright and functional — the one to take before a walk through town.',
  },
  'CALI KUSH': {
    type: 'indica',
    thc: '18–24%',
    lineage: 'OG Kush × Afghani indica lineage',
    effects: ['Calm', 'Clear-headed', 'Munchies'],
    flavour: 'earthy, pine, citrus fuel',
    blurb:
      'The classic Kush backbone: a warm pressure behind the eyes, no racing thoughts, and a serious appetite. Solid all-rounder for the evening.',
  },
  AMNESIA: {
    type: 'sativa',
    thc: '19–24%',
    lineage: 'Dutch Haze × Asian & Jamaican lines (Amnesia core cut)',
    effects: ['Cerebral', 'Talkative', 'Energetic'],
    flavour: 'lemon, citrus peel, earthy',
    blurb:
      'The Amsterdam benchmark. A soaring, head-first high that keeps you moving and talking — and famously makes you forget where you put your lighter.',
  },
  'ORGANIC GREEN': {
    type: 'sativa',
    thc: 'Ask the counter',
    lineage: 'House selection — organically grown green',
    effects: ['Mild uplift', 'Clear', 'Easy on the throat'],
    flavour: 'fresh green, grass, sweet herb',
    blurb:
      'Our organic house green: grown without mineral feed, gently dried. Softer in potency than the hazes, which makes it a good first joint of the day.',
  },
  ZENSATION: {
    type: 'indica',
    thc: '20–24%',
    lineage: 'Selected premium indica × stable white strain',
    effects: ['Dreamy', 'Calm', 'Body-centred'],
    flavour: 'sweet fruit, herbal, earthy',
    blurb:
      'Quietly strong. Almost no raciness — a warm, dreamy weight that makes films better and conversations slower.',
  },
  'ORANGE GLUE': {
    type: 'hybrid',
    thc: '20–25%',
    lineage: 'Citrus (Orange Bud) × GG4 lineage',
    effects: ['Euphoric', 'Heavy', 'Sticky'],
    flavour: 'orange peel, pine, sweet gas',
    blurb:
      'Orange soda on the nose, glue on the fingers. Balanced on paper, but the GG4 side drags the body down after an hour.',
  },
  'WHITE SHARK': {
    type: 'indica',
    thc: '15–22%',
    lineage: 'Great White Shark — Super Skunk × Brazilian × South Indian',
    effects: ['Strong body effect', 'Calming', 'Pain relief'],
    flavour: 'earthy, skunky, sweet',
    blurb:
      'A 1997 Cannabis Cup winner: dense, pale buds with a heavy, medicinal body effect. Less heady than its White-family cousins.',
  },

  // ---------- HASH ----------
  'LAVA CAKE': {
    thc: 'Ask the counter',
    lineage: 'Pressed from the Lava Cake cultivar (Thin Mint GSC × Grape Pie)',
    effects: ['Warm body high', 'Cocoa-sweet', 'Relaxing'],
    flavour: 'cacao, grape, roasted nut',
    blurb:
      'Soft, oily plate that melts under a flame. Sweet chocolate on the inhale, a slow warming body high after. Our trophy holder for a reason.',
  },
  '24K': {
    thc: 'Ask the counter',
    lineage: 'Golden blonde sieve, finely pressed',
    effects: ['Clear', 'Uplifting', 'Cerebral'],
    flavour: 'citrus, liquorice, spice',
    blurb:
      'The gold-coloured grade: fine trichome heads with almost no plant material, so the high stays light and clear instead of heavy.',
  },
  ROYAL: {
    thc: 'Ask the counter',
    lineage: 'Royal grade — first sieve of the harvest',
    effects: ['Full', 'Warm', 'Balanced'],
    flavour: 'spice, leather, dark honey',
    blurb:
      'The first pass over the harvest, before anything else is touched. Richer and darker than the blonde grades, with a full, rounded smoke.',
  },
  'MORROCAN DREAM': {
    thc: 'Ask the counter',
    lineage: 'Moroccan import, traditionally sieved',
    effects: ['Soft', 'Even', 'Social'],
    flavour: 'sweet earth, mint, tobacco leaf',
    blurb:
      'Classic Moroccan: pliable, sandy-brown and easy to crumble. The taste of every coffeeshop in this city for the last forty years.',
  },
  'CHOCO FUDGE': {
    thc: 'Ask the counter',
    lineage: 'Dark, soft pressed plate',
    effects: ['Deep', 'Slow', 'Heavy'],
    flavour: 'cocoa, coffee, dark earth',
    blurb:
      'Dark and sticky, almost fudge-like to the touch. Burns slow and heavy — a little goes a long way in a joint.',
  },
  'SUPER POLM': {
    thc: 'Ask the counter',
    lineage: 'Classic Dutch polm — hand-rubbed Moroccan',
    effects: ['Smooth', 'Mellow', 'Everyday'],
    flavour: 'earthy, herbal, hay',
    blurb:
      'The workhorse of the card: hand-rubbed, soft and forgiving. Easy to roll with, easy to smoke, and steady from start to finish.',
  },

  // ---------- EDIBLES ----------
  'GOLDEN MOON': {
    thc: 'Ask the counter',
    lineage: 'Baked in-house, 0.5 g of cannabis per piece',
    effects: ['Body high', 'Long lasting', 'Sleepy'],
    flavour: 'Pandan, Coconut Milk, White Chocolate',
    blurb:
      'Our strongest baked item. It creeps in after 45–90 minutes and stays for hours — far longer than a joint, and much harder to judge.',
  },
  'PASTRY COOKIES': {
    thc: 'Ask the counter',
    lineage: 'Baked in-house, 0.5 g of cannabis per piece',
    effects: ['Gentle', 'Warm', 'Relaxing'],
    flavour: 'butter, vanilla, light cannabis',
    blurb:
      'A soft butter cookie with a mild, friendly dose. The easiest way in if you have never eaten cannabis before.',
  },
  BROWNIE: {
    thc: 'Ask the counter',
    lineage: 'Baked in-house, 0.5 g of cannabis per piece',
    effects: ['Heavy', 'Relaxing', 'Long lasting'],
    flavour: 'dark chocolate, cocoa, earthy',
    blurb:
      'Dense, fudgy and the classic for a reason. The cocoa hides the taste of the cannabis almost completely — which is exactly why you should not take a second one too soon.',
  },

  // ---------- PRE-ROLLED JOINTS ----------
  'PURE JOINT': {
    thc: 'Ask the counter',
    lineage: 'Pure flower, rolled in-house — no tobacco',
    effects: ['Full flavour', 'Clean high', 'No nicotine'],
    flavour: 'as the strain',
    blurb:
      'Rolled with flower only. Nothing is blended in, so what you taste is exactly what is in the jar behind the counter.',
  },
  'CHOCO FUDGE JOINT': {
    thc: 'Ask the counter',
    lineage: 'Choco Fudge hash, rolled in-house',
    effects: ['Smooth', 'Warm', 'Mellow'],
    flavour: 'cocoa, coffee, dark earth',
    blurb:
      'A pre-rolled with our Choco Fudge plate instead of flower. Slower to light, softer in the throat, deeper in the body.',
  },
  'KUSH JOINT': {
    thc: 'Ask the counter',
    lineage: 'Kush flower, rolled in-house',
    effects: ['Calm', 'Body-centred', 'Munchies'],
    flavour: 'earthy, pine, citrus',
    blurb:
      'The Kush profile in a ready-made: warm, round and reliable. No surprises, nothing sharp.',
  },
  'AMNESIA JOINT': {
    thc: 'Ask the counter',
    lineage: 'Amnesia sativa, rolled in-house',
    effects: ['Cerebral', 'Social', 'Energetic'],
    flavour: 'lemon, citrus, earthy',
    blurb:
      'The Amsterdam sativa, rolled for you. Bright and talkative — the one to share at the start of the night rather than the end.',
  },
  'SUPER POLM JOINT': {
    thc: 'Ask the counter',
    lineage: 'Super Polm hash, rolled in-house',
    effects: ['Mellow', 'Even', 'Everyday'],
    flavour: 'earthy, herbal, classic polm',
    blurb:
      'Our cheapest way to smoke hash properly: the classic polm roll-up, ready to go.',
  },
  'ZENSATION JOINT': {
    thc: 'Ask the counter',
    lineage: 'Zensation indica, rolled in-house',
    effects: ['Dreamy', 'Calm', 'Sleepy'],
    flavour: 'sweet fruit, herbal',
    blurb:
      'Zensation pre-rolled: soft, sweet and quietly heavy. The last joint of the night, not the first.',
  },
}

const FALLBACK = {
  flower: {
    thc: 'Ask the counter',
    lineage: 'House selection',
    blurb: 'Ask the counter for the genetics and the current strength of this batch.',
  },
  hash: {
    thc: 'Ask the counter',
    lineage: 'Sieved and pressed resin',
    blurb: 'Quality, texture and strength differ per block — ask the counter what is in today.',
  },
  edible: {
    thc: 'Ask the counter',
    lineage: 'Baked, cannabis-infused',
    blurb: 'Give it 60–90 minutes before deciding you need more.',
  },
  joint: {
    thc: 'Ask the counter',
    lineage: 'Rolled in-house',
    blurb: 'Ask the counter what went into this one.',
  },
}

const NOTES = {
  flower:
    'Cultivar data is indicative — potency differs per harvest and per batch. Ask the counter for the current percentage.',
  hash:
    'Hash is graded on sieve and texture, not on a fixed percentage. Ask the counter to show you the block before you buy.',
  edible:
    'Start with one piece and wait at least 60–90 minutes. Edibles last far longer than a joint.',
  joint: 'Rolled in-house. Pure joints contain no tobacco.',
}

const kindFromSection = (sec) => {
  if (/HASH/.test(sec)) return 'hash'
  if (/(EDIBLE|SNACK|SWEET|CAKE)/.test(sec)) return 'edible'
  if (/(JOINT|PRE-ROLL|PREROLL)/.test(sec)) return 'joint'
  return 'flower'
}

const FORM = { flower: 0, hash: 1, edible: 2, joint: 3 }

// stof voor de shader: elke naam geeft een vast, eigen patroon
const seedFrom = (name) =>
  (String(name).split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 97) / 23

/**
 * Alles wat de lightbox nodig heeft voor één product.
 * @returns {null|object} null als het item geen naam heeft
 */
export function productInfo(sectionName, item) {
  const name = norm(item && item.name)
  if (!name) return null

  const kind = kindFromSection(norm(sectionName))
  // 'AMNESIA JOINT' valt terug op de info van 'AMNESIA'
  const bare = name.replace(/\s+(JOINT|PRE-ROLL)(\s|$)/, '').trim()
  const base = INFO[name] || INFO[bare] || null
  const dl = DOT_TO_TYPE[String((item && item.dot) || '').toLowerCase()] || null

  // soort: eigen opgave in de tabel gaat vóór de kleurstip van de kaart.
  // Hash en edibles krijgen hun eigen label — daar zegt sativa/indica niets.
  const strainClass = (base && base.type) || dl || 'hybrid'
  const classKey = kind === 'hash' || kind === 'edible' ? kind : strainClass
  const meta = CLASS_META[classKey] || CLASS_META.hybrid
  const fb = FALLBACK[kind] || FALLBACK.flower

  return {
    kind,
    form: FORM[kind] ?? 0,
    classKey,
    classLabel: meta.label,
    tint: meta.tint,
    accent: meta.accent,
    seed: seedFrom(name),
    thc: (base && base.thc) || fb.thc,
    lineage: (base && base.lineage) || fb.lineage,
    effects: (base && base.effects) || [],
    flavour: (base && base.flavour) || '',
    blurb: (base && base.blurb) || fb.blurb,
    note: NOTES[kind],
  }
}
