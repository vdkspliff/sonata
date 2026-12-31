/**
 * Sonata — Core Music Theory & Enharmonic Spelling Engine
 */

export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
export const NATURAL_PC = [0, 2, 4, 5, 7, 9, 11];
export const NOTE_NAMES_SHARP = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
export const NOTE_NAMES_FLAT  = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

const ACC_GLYPHS = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

// Preferred root spellings across all 12 pitch classes (favoring common key signatures)
export const CANONICAL_ROOTS = [
  { letter: 0, acc: 0 },  // C
  { letter: 1, acc: -1 }, // Db
  { letter: 1, acc: 0 },  // D
  { letter: 2, acc: -1 }, // Eb
  { letter: 2, acc: 0 },  // E
  { letter: 3, acc: 0 },  // F
  { letter: 3, acc: 1 },  // F#
  { letter: 4, acc: 0 },  // G
  { letter: 5, acc: -1 }, // Ab
  { letter: 5, acc: 0 },  // A
  { letter: 6, acc: -1 }, // Bb
  { letter: 6, acc: 0 }   // B
];

export const INTERVALS = [
  { id: 'm2', semitones: 1,  steps: 1, short: 'm2', name: 'Minor 2nd',  tier: 1, song: 'Jaws theme',               feel: 'Tense, biting half-step' },
  { id: 'M2', semitones: 2,  steps: 1, short: 'M2', name: 'Major 2nd',  tier: 1, song: 'Happy Birthday',           feel: 'Gentle step forward' },
  { id: 'm3', semitones: 3,  steps: 2, short: 'm3', name: 'Minor 3rd',  tier: 1, song: 'Greensleeves',             feel: 'Wistful, warm sadness' },
  { id: 'M3', semitones: 4,  steps: 2, short: 'M3', name: 'Major 3rd',  tier: 1, song: 'When the Saints',          feel: 'Bright, settled, sunny' },
  { id: 'P4', semitones: 5,  steps: 3, short: 'P4', name: 'Perfect 4th',tier: 1, song: 'Here Comes the Bride',     feel: 'Open, expectant, noble' },
  { id: 'TT', semitones: 6,  steps: 3, short: 'TT', name: 'Tritone',    tier: 2, song: 'The Simpsons',             feel: 'Unstable, restless pull' },
  { id: 'P5', semitones: 7,  steps: 4, short: 'P5', name: 'Perfect 5th',tier: 1, song: 'Star Wars',                feel: 'Hollow, powerful, heroic' },
  { id: 'm6', semitones: 8,  steps: 5, short: 'm6', name: 'Minor 6th',  tier: 3, song: 'The Entertainer (notes 3–4)', feel: 'Longing, cinematic' },
  { id: 'M6', semitones: 9,  steps: 5, short: 'M6', name: 'Major 6th',  tier: 3, song: 'My Bonnie',                feel: 'Sweet, soaring, nostalgic' },
  { id: 'm7', semitones: 10, steps: 6, short: 'm7', name: 'Minor 7th',  tier: 2, song: 'Somewhere (WSS)',          feel: 'Bluesy, jazzy openness' },
  { id: 'M7', semitones: 11, steps: 6, short: 'M7', name: 'Major 7th',  tier: 2, song: 'Take On Me',               feel: 'Dreamy, aching tension' },
  { id: 'P8', semitones: 12, steps: 7, short: 'P8', name: 'Octave',     tier: 1, song: 'Over the Rainbow',         feel: 'Pure unity, same note higher' }
];

export const CHORD_TYPES = [
  { id: 'maj',  short: 'Maj',  name: 'Major Triad',         symbol: '',     tier: 1, intervals: [0, 4, 7],     steps: [0, 2, 4],    feel: 'Bright, stable, resolved' },
  { id: 'min',  short: 'min',  name: 'Minor Triad',         symbol: 'm',    tier: 1, intervals: [0, 3, 7],     steps: [0, 2, 4],    feel: 'Reflective, mellow, tender' },
  { id: 'dim',  short: 'dim',  name: 'Diminished Triad',    symbol: '°',    tier: 1, intervals: [0, 3, 6],     steps: [0, 2, 4],    feel: 'Tense, squeezed, dramatic' },
  { id: 'aug',  short: 'aug',  name: 'Augmented Triad',     symbol: '+',    tier: 2, intervals: [0, 4, 8],     steps: [0, 2, 4],    feel: 'Floating, surreal, suspended' },
  { id: 'sus2', short: 'sus2', name: 'Suspended 2nd',       symbol: 'sus2', tier: 2, intervals: [0, 2, 7],     steps: [0, 1, 4],    feel: 'Airy, modern, open' },
  { id: 'sus4', short: 'sus4', name: 'Suspended 4th',       symbol: 'sus4', tier: 2, intervals: [0, 5, 7],     steps: [0, 3, 4],    feel: 'Anticipatory, pulling down to 3rd' },
  { id: 'add9', short: 'add9', name: 'Add9 Triad',          symbol: 'add9', tier: 2, intervals: [0, 4, 7, 14], steps: [0, 2, 4, 8], feel: 'Sparkling, clean indie shimmer' },
  { id: 'maj7', short: 'Maj7', name: 'Major 7th',           symbol: 'maj7', tier: 2, intervals: [0, 4, 7, 11], steps: [0, 2, 4, 6], feel: 'Lush, dreamy, nostalgic' },
  { id: '7',    short: 'Dom7', name: 'Dominant 7th',        symbol: '7',    tier: 2, intervals: [0, 4, 7, 10], steps: [0, 2, 4, 6], feel: 'Bluesy pull wanting resolution' },
  { id: 'min7', short: 'min7', name: 'Minor 7th',           symbol: 'm7',   tier: 2, intervals: [0, 3, 7, 10], steps: [0, 2, 4, 6], feel: 'Smooth, warm, soulful' },
  { id: 'm7b5', short: 'ø7',   name: 'Half-Diminished 7th', symbol: 'ø7',   tier: 3, intervals: [0, 3, 6, 10], steps: [0, 2, 4, 6], feel: 'Noir, bittersweet jazz tension' },
  { id: 'dim7', short: '°7',   name: 'Diminished 7th',      symbol: '°7',   tier: 3, intervals: [0, 3, 6, 9],  steps: [0, 2, 4, 6], feel: 'Symmetrical, suspenseful pull' }
];

export const SCALES = [
  { id: 'major',        name: 'Major (Ionian)',          tier: 1, intervals: [0, 2, 4, 5, 7, 9, 11, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'W–W–H–W–W–W–H', feel: 'Bright, classic home base' },
  { id: 'minor',        name: 'Natural Minor (Aeolian)', tier: 1, intervals: [0, 2, 3, 5, 7, 8, 10, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'W–H–W–W–H–W–W', feel: 'Expressive, poignant, calm' },
  { id: 'pent-maj',     name: 'Major Pentatonic',        tier: 1, intervals: [0, 2, 4, 7, 9, 12],        steps: [0, 1, 2, 4, 5, 7],       pattern: '5-note bright scale', feel: 'Joyful, effortless melody' },
  { id: 'pent-min',     name: 'Minor Pentatonic',        tier: 1, intervals: [0, 3, 5, 7, 10, 12],       steps: [0, 2, 3, 4, 6, 7],       pattern: '5-note blues/rock base', feel: 'Groovy, vocal, universal' },
  { id: 'dorian',       name: 'Dorian Mode',             tier: 2, intervals: [0, 2, 3, 5, 7, 9, 10, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Minor with raised 6th', feel: 'Cool, jazzy, hopeful minor' },
  { id: 'phrygian',     name: 'Phrygian Mode',           tier: 2, intervals: [0, 1, 3, 5, 7, 8, 10, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Minor with flat 2nd', feel: 'Dark, Spanish, exotic pull' },
  { id: 'lydian',       name: 'Lydian Mode',             tier: 2, intervals: [0, 2, 4, 6, 7, 9, 11, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Major with raised 4th', feel: 'Dreamy, floating wonder' },
  { id: 'mixolydian',   name: 'Mixolydian Mode',         tier: 2, intervals: [0, 2, 4, 5, 7, 9, 10, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Major with flat 7th', feel: 'Sunny, rock, laid-back' },
  { id: 'locrian',      name: 'Locrian Mode',            tier: 3, intervals: [0, 1, 3, 5, 6, 8, 10, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Minor with ♭2 & ♭5', feel: 'Unstable, shadowy tension' },
  { id: 'harmonic',     name: 'Harmonic Minor',          tier: 2, intervals: [0, 2, 3, 5, 7, 8, 11, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Minor with raised 7th', feel: 'Dramatic, classical pull' },
  { id: 'melodic',      name: 'Melodic Minor',           tier: 3, intervals: [0, 2, 3, 5, 7, 9, 11, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Minor with ♮6 & ♮7', feel: 'Sleek jazz & film color' },
  { id: 'whole-tone',   name: 'Whole-Tone Scale',        tier: 3, intervals: [0, 2, 4, 6, 8, 10, 12],    steps: [0, 1, 2, 3, 4, 5, 7],    pattern: 'All whole steps', feel: 'Floating, dreamlike blur' },
  { id: 'octatonic',    name: 'Diminished (Octatonic)',  tier: 3, intervals: [0, 2, 3, 5, 6, 8, 9, 11, 12], steps: null,                  pattern: 'Alternating W–H steps', feel: 'Symmetrical jazz tension' },
  { id: 'harmonic-maj', name: 'Harmonic Major',          tier: 3, intervals: [0, 2, 4, 5, 7, 8, 11, 12], steps: [0, 1, 2, 3, 4, 5, 6, 7], pattern: 'Major with ♭6', feel: 'Bittersweet orchestral glow' }
];

export const SCALE_DEGREES = [
  { id: '1',  label: '1 (Do)',  semitones: 0,  tier: 1, feel: 'Pure rest — home base' },
  { id: '2',  label: '2 (Re)',  semitones: 2,  tier: 1, feel: 'Gentle lift wanting to step back to 1' },
  { id: 'b3', label: '♭3 (Me)', semitones: 3,  tier: 2, feel: 'Warm, reflective minor color' },
  { id: '3',  label: '3 (Mi)',  semitones: 4,  tier: 1, feel: 'Bright, settled major color' },
  { id: '4',  label: '4 (Fa)',  semitones: 5,  tier: 1, feel: 'Expectant lean downward toward 3' },
  { id: '5',  label: '5 (Sol)', semitones: 7,  tier: 1, feel: 'Strong, open pillar of stability' },
  { id: 'b6', label: '♭6 (Le)', semitones: 8,  tier: 2, feel: 'Sighing, poignant pull down to 5' },
  { id: '6',  label: '6 (La)',  semitones: 9,  tier: 1, feel: 'Sweet, singing warmth' },
  { id: 'b7', label: '♭7 (Te)', semitones: 10, tier: 2, feel: 'Soulful, bluesy mixolydian lift' },
  { id: '7',  label: '7 (Ti)',  semitones: 11, tier: 1, feel: 'Magnetic half-step pull up to 1' }
];

export const KEY_SIGNATURES = [
  { key: 'C',  pc: 0,  sharps: 0, flats: 0, acc: 'None',                 relative: 'Am'  },
  { key: 'G',  pc: 7,  sharps: 1, flats: 0, acc: 'F♯',                   relative: 'Em'  },
  { key: 'D',  pc: 2,  sharps: 2, flats: 0, acc: 'F♯ C♯',                relative: 'Bm'  },
  { key: 'A',  pc: 9,  sharps: 3, flats: 0, acc: 'F♯ C♯ G♯',             relative: 'F♯m' },
  { key: 'E',  pc: 4,  sharps: 4, flats: 0, acc: 'F♯ C♯ G♯ D♯',          relative: 'C♯m' },
  { key: 'B',  pc: 11, sharps: 5, flats: 0, acc: 'F♯ C♯ G♯ D♯ A♯',       relative: 'G♯m' },
  { key: 'F',  pc: 5,  sharps: 0, flats: 1, acc: 'B♭',                   relative: 'Dm'  },
  { key: 'B♭', pc: 10, sharps: 0, flats: 2, acc: 'B♭ E♭',                relative: 'Gm'  },
  { key: 'E♭', pc: 3,  sharps: 0, flats: 3, acc: 'B♭ E♭ A♭',             relative: 'Cm'  },
  { key: 'A♭', pc: 8,  sharps: 0, flats: 4, acc: 'B♭ E♭ A♭ D♭',          relative: 'Fm'  },
  { key: 'D♭', pc: 1,  sharps: 0, flats: 5, acc: 'B♭ E♭ A♭ D♭ G♭',       relative: 'B♭m' },
  { key: 'G♭', pc: 6,  sharps: 0, flats: 6, acc: 'B♭ E♭ A♭ D♭ G♭ C♭',    relative: 'E♭m' }
];

export const INTERVAL_BY_ID = new Map(INTERVALS.map(i => [i.id, i]));
export const CHORD_BY_ID = new Map(CHORD_TYPES.map(c => [c.id, c]));
export const SCALE_BY_ID = new Map(SCALES.map(s => [s.id, s]));

export function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function pitchClass(midi) {
  return ((midi % 12) + 12) % 12;
}

export function isBlackKey(midi) {
  const pc = pitchClass(midi);
  return pc === 1 || pc === 3 || pc === 6 || pc === 8 || pc === 10;
}

export function midiToNoteName(midi, { preferFlats = false, withOctave = false } = {}) {
  const pc = pitchClass(midi);
  const name = (preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES_SHARP)[pc];
  if (!withOctave) return name;
  return `${name}${Math.floor(midi / 12) - 1}`;
}

/**
 * Spells a note relative to a root MIDI + diatonic step offset.
 * Returns { midi, letter, acc, octave, step, name, fullName }.
 * Example: spellRelativeNote(60, 2, 3) => Eb4 (minor 3rd above C4).
 */
export function spellRelativeNote(rootMidi, diatonicStepOffset, semitoneOffset, rootSpelling = null) {
  const rootPc = pitchClass(rootMidi);
  const root = rootSpelling || CANONICAL_ROOTS[rootPc];
  const rootOctave = Math.floor((rootMidi - root.acc) / 12) - 1;

  const totalSteps = root.letter + diatonicStepOffset;
  const letter = ((totalSteps % 7) + 7) % 7;
  const octaveShift = Math.floor(totalSteps / 7);
  const octave = rootOctave + octaveShift;

  const naturalMidi = (octave + 1) * 12 + NATURAL_PC[letter];
  const targetMidi = rootMidi + semitoneOffset;
  const acc = targetMidi - naturalMidi;

  // Fall back to canonical spelling if accidental exceeds double sharp/flat
  if (acc < -2 || acc > 2) {
    const fb = CANONICAL_ROOTS[pitchClass(targetMidi)];
    const fbOct = Math.floor((targetMidi - fb.acc) / 12) - 1;
    const glyph = ACC_GLYPHS[String(fb.acc)] || '';
    return {
      midi: targetMidi,
      letter: fb.letter,
      acc: glyph,
      octave: fbOct,
      step: fbOct * 7 + fb.letter,
      name: `${LETTERS[fb.letter]}${glyph}`,
      fullName: `${LETTERS[fb.letter]}${glyph}${fbOct}`
    };
  }

  const glyph = ACC_GLYPHS[String(acc)] || '';
  return {
    midi: targetMidi,
    letter,
    acc: glyph,
    octave,
    step: octave * 7 + letter,
    name: `${LETTERS[letter]}${glyph}`,
    fullName: `${LETTERS[letter]}${glyph}${octave}`
  };
}

const ENHARMONIC_ROOT_CANDIDATES = {
  1:  [{ letter: 1, acc: -1 }, { letter: 0, acc: 1 }],  // Db vs C#
  3:  [{ letter: 2, acc: -1 }, { letter: 1, acc: 1 }],  // Eb vs D#
  6:  [{ letter: 4, acc: -1 }, { letter: 3, acc: 1 }],  // Gb vs F#
  8:  [{ letter: 5, acc: -1 }, { letter: 4, acc: 1 }],  // Ab vs G#
  10: [{ letter: 6, acc: -1 }, { letter: 5, acc: 1 }]   // Bb vs A#
};

function isWhiteKeyTrap(letter, acc) {
  return (letter === 6 && acc === 1)   // B#
    || (letter === 2 && acc === 1)     // E#
    || (letter === 0 && acc === -1)    // Cb
    || (letter === 3 && acc === -1);   // Fb
}

/**
 * Picks the cleanest enharmonic root spelling for a given (steps, intervals) shape:
 * minimizes double-accidentals, then B#/E#/Cb/Fb traps, then total accidentals,
 * preferring flats (Bb, Eb, Ab, Db, Gb) on ties.
 */
function pickCleanRootSpelling(rootMidi, steps, intervals) {
  const pc = pitchClass(rootMidi);
  const cands = ENHARMONIC_ROOT_CANDIDATES[pc];
  if (!cands || !steps || !intervals) return CANONICAL_ROOTS[pc];

  let best = cands[0];
  let bestScore = Infinity;
  for (const cand of cands) {
    const rootOct = Math.floor((rootMidi - cand.acc) / 12) - 1;
    let doubles = 0;
    let traps = 0;
    let total = 0;
    for (let i = 0; i < intervals.length; i++) {
      const totalSteps = cand.letter + steps[i];
      const letter = ((totalSteps % 7) + 7) % 7;
      const octave = rootOct + Math.floor(totalSteps / 7);
      const naturalMidi = (octave + 1) * 12 + NATURAL_PC[letter];
      const acc = (rootMidi + intervals[i]) - naturalMidi;
      if (Math.abs(acc) >= 2) doubles++;
      if (isWhiteKeyTrap(letter, acc)) traps++;
      if (acc !== 0) total++;
    }
    const score = doubles * 100 + traps * 10 + total;
    if (score < bestScore) {
      bestScore = score;
      best = cand;
    }
  }
  return best;
}

export function buildSpelledChord(rootMidi, chordId = 'maj') {
  const chord = CHORD_BY_ID.get(chordId) || CHORD_TYPES[0];
  const root = pickCleanRootSpelling(rootMidi, chord.steps, chord.intervals);
  return chord.intervals.map((semi, i) => spellRelativeNote(rootMidi, chord.steps[i], semi, root));
}

export function buildSpelledInterval(rootMidi, intervalId = 'P5') {
  const iv = INTERVAL_BY_ID.get(intervalId) || INTERVALS[6];
  const root = pickCleanRootSpelling(rootMidi, [0, iv.steps], [0, iv.semitones]);
  return [
    spellRelativeNote(rootMidi, 0, 0, root),
    spellRelativeNote(rootMidi, iv.steps, iv.semitones, root)
  ];
}

export function buildSpelledScale(rootMidi, scaleId = 'major') {
  const scale = SCALE_BY_ID.get(scaleId) || SCALES[0];
  if (!scale.steps) {
    return scale.intervals.map(semi => {
      const m = rootMidi + semi;
      const fb = CANONICAL_ROOTS[pitchClass(m)];
      const oct = Math.floor((m - fb.acc) / 12) - 1;
      const glyph = ACC_GLYPHS[String(fb.acc)] || '';
      return {
        midi: m,
        letter: fb.letter,
        acc: glyph,
        octave: oct,
        step: oct * 7 + fb.letter,
        name: `${LETTERS[fb.letter]}${glyph}`,
        fullName: `${LETTERS[fb.letter]}${glyph}${oct}`
      };
    });
  }
  const root = pickCleanRootSpelling(rootMidi, scale.steps, scale.intervals);
  return scale.intervals.map((semi, i) => spellRelativeNote(rootMidi, scale.steps[i], semi, root));
}

export function buildChord(rootMidi, chordId = 'maj') {
  const chord = CHORD_BY_ID.get(chordId) || CHORD_TYPES[0];
  return chord.intervals.map(semi => rootMidi + semi);
}

export function buildInterval(rootMidi, intervalId = 'P5') {
  const interval = INTERVAL_BY_ID.get(intervalId) || INTERVALS[6];
  return [rootMidi, rootMidi + interval.semitones];
}

export function buildScale(rootMidi, scaleId = 'major') {
  const scale = SCALE_BY_ID.get(scaleId) || SCALES[0];
  return scale.intervals.map(semi => rootMidi + semi);
}

export function samePitchClassSet(selectedMidis = [], targetMidis = []) {
  const a = new Set(selectedMidis.map(pitchClass));
  const b = new Set(targetMidis.map(pitchClass));
  if (a.size !== b.size) return false;
  for (const pc of b) if (!a.has(pc)) return false;
  return true;
}

export function sameExactMidiSet(selectedMidis = [], targetMidis = []) {
  const a = new Set(selectedMidis);
  const b = new Set(targetMidis);
  if (a.size !== b.size) return false;
  for (const m of b) if (!a.has(m)) return false;
  return true;
}

/**
 * Formats either raw MIDI numbers or spelled note objects into readable labels.
 */
export function formatMidiList(items = [], preferFlats = false) {
  return items.map(n => (typeof n === 'object' && n?.name)
    ? n.name
    : midiToNoteName(n, { preferFlats })
  ).join(' – ');
}

export function transposeMidis(midis = [], semitones = 0) {
  return midis.map(m => m + semitones);
}

export function canonicalNoteName(midi, { withOctave = false } = {}) {
  const sp = CANONICAL_ROOTS[pitchClass(midi)];
  const glyph = ACC_GLYPHS[String(sp.acc)] || '';
  const name = `${LETTERS[sp.letter]}${glyph}`;
  if (!withOctave) return name;
  const octave = Math.floor((midi - sp.acc) / 12) - 1;
  return `${name}${octave}`;
}

export function spelledPrefersFlats(spelled = []) {
  return spelled.some(n => n && typeof n === 'object' && (n.acc === '♭' || n.acc === '𝄫'));
}
