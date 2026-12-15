// The three scenes of The Double Greenhouse and the differences hidden in each.
// Coordinates are panel-local (576x498). The painters in art-*.js draw the left
// picture with variant 0 and the right picture with variant 1; every entry here
// is one deliberate change between those two paintings, named so the footer can
// celebrate it ("Found: the clock runs fast") instead of just counting it.

export const SCENES = [
  {
    id: 'morning',
    name: 'Scene 1 · Morning Glasshouse',
    short: 'Morning Glasshouse',
    blurb: 'Seven changes hide among the ferns. Warm up your eyes.',
    seconds: 150,
    differences: [
      { id: 'sun-cloud', x: 96, y: 78, r: 44, label: 'the sun went behind a cloud' },
      { id: 'clock', x: 288, y: 74, r: 34, label: 'the clock runs twenty minutes fast' },
      { id: 'sign', x: 470, y: 128, r: 42, label: 'the FERNS sign lost its S' },
      { id: 'butterfly', x: 392, y: 196, r: 30, label: 'the butterfly changed its colours' },
      { id: 'flower', x: 150, y: 330, r: 34, label: 'the pink bloom turned white' },
      { id: 'pot-stripe', x: 430, y: 356, r: 34, label: 'a stripe vanished from the tall pot' },
      { id: 'cat-eyes', x: 288, y: 448, r: 40, label: 'the cat opened its eyes' },
    ],
  },
  {
    id: 'orchid',
    name: 'Scene 2 · The Orchid Bench at Dusk',
    short: 'Orchid Bench at Dusk',
    blurb: 'Eight changes in the potting shed. The lamp is not helping.',
    seconds: 140,
    differences: [
      { id: 'lamp', x: 500, y: 92, r: 40, label: 'the bench lamp went out' },
      { id: 'packet', x: 104, y: 150, r: 34, label: 'the seed packet shows a moon now' },
      { id: 'jar-cork', x: 214, y: 264, r: 30, label: 'a cork popped off the middle jar' },
      { id: 'orchid-bloom', x: 330, y: 238, r: 38, label: 'one orchid bloom is missing' },
      { id: 'book', x: 94, y: 282, r: 36, label: 'the green book turned plum' },
      { id: 'teapot-steam', x: 452, y: 322, r: 36, label: 'the teapot stopped steaming' },
      { id: 'glove', x: 196, y: 404, r: 34, label: 'the right glove lost a finger stripe' },
      { id: 'herbs', x: 386, y: 120, r: 34, label: 'a bundle of herbs is gone' },
    ],
  },
  {
    id: 'moonlit',
    name: 'Scene 3 · Moonlit Conservatory',
    short: 'Moonlit Conservatory',
    blurb: 'Nine changes by string-light. The last hunt is the quietest.',
    seconds: 130,
    differences: [
      { id: 'moon', x: 486, y: 76, r: 40, label: 'the moon flipped its crescent' },
      { id: 'bulb', x: 178, y: 96, r: 30, label: 'one string bulb burned out' },
      { id: 'telescope', x: 430, y: 300, r: 44, label: 'the telescope tilted down' },
      { id: 'candle', x: 96, y: 356, r: 32, label: 'the left candle blew out' },
      { id: 'monstera', x: 150, y: 220, r: 42, label: 'the monstera grew a new hole' },
      { id: 'moth', x: 300, y: 170, r: 30, label: 'the moth traded gold for violet' },
      { id: 'globe', x: 516, y: 404, r: 36, label: 'a continent drifted on the globe' },
      { id: 'cushion', x: 268, y: 438, r: 40, label: 'the cushion lost a gold dot' },
      { id: 'night-flower', x: 356, y: 408, r: 34, label: 'the night flower closed up' },
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences.length, 0);
