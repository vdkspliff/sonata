/**
 * Sonata — Curated Music Theory Curriculum
 * 1. Starter FSRS Flashcards (with playable MIDI examples)
 * 2. Theory Lab Graph (Intervals -> Triads -> Seventh Chords -> Progressions)
 * 3. Foundations -> Intermediate -> Advanced Roadmap (with playable examples)
 */

// =========================================================================
// 1. Starter FSRS Flashcards
// =========================================================================
export const STARTER_CARDS = [
  { id: 'fc-m3', deck: 'Intervals', front: 'Minor 3rd (m3)', back: '3 semitones', preferFlats: true, unlockedBy: { roadmap: ['rm-thirds'], lab: ['int-m3'] }, desc: 'Wistful, dark, heavy sadness. Anchor: Greensleeves.', play: { kind: 'interval', midis: [60, 63] } },
  { id: 'fc-M3', deck: 'Intervals', front: 'Major 3rd (M3)', back: '4 semitones', unlockedBy: { roadmap: ['rm-thirds'], lab: ['int-M3'] }, desc: 'Bright, sunny, settled. Anchor: When the Saints Go Marching In.', play: { kind: 'interval', midis: [60, 64] } },
  { id: 'fc-P4', deck: 'Intervals', front: 'Perfect 4th (P4)', back: '5 semitones', unlockedBy: { roadmap: ['rm-intervals-core'] }, desc: 'Open, expectant, noble. Anchor: Here Comes the Bride.', play: { kind: 'interval', midis: [60, 65] } },
  { id: 'fc-TT', deck: 'Intervals', front: 'Tritone (TT)', back: '6 semitones', unlockedBy: { roadmap: ['rm-intervals-core', 'rm-dom7'], lab: ['int-TT'] }, desc: 'Exact half of an octave. Unstable pull toward resolution.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'fc-P5', deck: 'Intervals', front: 'Perfect 5th (P5)', back: '7 semitones', unlockedBy: { roadmap: ['rm-power-5th'], lab: ['int-P5'] }, desc: 'Open, heroic power-chord interval. Anchor: Star Wars theme.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'fc-M7', deck: 'Intervals', front: 'Major 7th (M7)', back: '11 semitones', unlockedBy: { roadmap: ['rm-intervals-core', 'rm-maj7-min7'], lab: ['int-M7'] }, desc: 'One half-step below the octave. Dreamy, shoegaze shimmer tension.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'fc-maj', deck: 'Chords', front: 'Major Triad formula', back: '1 – 3 – 5  (0, 4, 7)', unlockedBy: { roadmap: ['rm-maj-min-triad'], lab: ['ch-maj'] }, desc: 'Major 3rd on bottom + Minor 3rd on top. Bright and stable.', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'fc-min', deck: 'Chords', front: 'Minor Triad formula', back: '1 – ♭3 – 5  (0, 3, 7)', preferFlats: true, unlockedBy: { roadmap: ['rm-maj-min-triad'], lab: ['ch-min'] }, desc: 'Minor 3rd on bottom + Major 3rd on top. Moody, reflective.', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'fc-dim', deck: 'Chords', front: 'Diminished Triad formula', back: '1 – ♭3 – ♭5  (0, 3, 6)', preferFlats: true, unlockedBy: { roadmap: ['rm-dim-pass'], lab: ['ch-dim'] }, desc: 'Two stacked minor 3rds. Dramatic tension leading to tonic.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'fc-aug', deck: 'Chords', front: 'Augmented Triad formula', back: '1 – 3 – ♯5  (0, 4, 8)', unlockedBy: { roadmap: ['rm-dim-pass'] }, desc: 'Two stacked major 3rds. Symmetrical, dreamy, unresolved.', play: { kind: 'chord', midis: [60, 64, 68] } },
  { id: 'fc-maj7', deck: 'Chords', front: 'C Major 7 (Cmaj7)', back: 'C – E – G – B', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-maj7-min7'], lab: ['ch-maj7'] }, desc: 'Formula 1–3–5–7. Lush shoegaze & dream-pop glow.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'fc-dom7', deck: 'Chords', front: 'G Dominant 7 (G7)', back: 'G – B – D – F', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-dom7'], lab: ['ch-dom7'] }, desc: 'Contains the tritone B–F that pulls strongly back to C major.', play: { kind: 'chord', midis: [55, 59, 62, 65] } },
  { id: 'fc-min7', deck: 'Chords', front: 'D Minor 7 (Dm7)', back: 'D – F – A – C', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-maj7-min7'], lab: ['ch-min7'] }, desc: 'Warm velvet minor 7th — classic ii7 in C major.', play: { kind: 'chord', midis: [62, 65, 69, 72] } },
  { id: 'fc-maj-scale', deck: 'Scales', front: 'Major Scale step pattern', back: 'W – W – H – W – W – W – H', unlockedBy: { roadmap: ['rm-maj-scale'] }, desc: 'Whole (2 semitones) and Half (1 semitone) steps.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
  { id: 'fc-min-scale', deck: 'Scales', front: 'Natural Minor step pattern', back: 'W – H – W – W – H – W – W', unlockedBy: { roadmap: ['rm-min-scale'] }, desc: 'Same notes as its relative major, starting on degree 6.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
  { id: 'fc-dorian', deck: 'Scales', front: 'What makes Dorian unique?', back: 'Natural minor with a raised 6th (♮6)', unlockedBy: { roadmap: ['rm-dorian-mixo'] }, desc: 'Gives minor grooves a cool, hopeful lift (i → IV).', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74] } },
  { id: 'fc-rel-min', deck: 'Harmony', front: 'Relative minor of C Major', back: 'A Minor', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-diatonic-min', 'rm-circle5'] }, desc: 'Find it by going down 3 semitones (a minor 3rd) from the major root.', play: { kind: 'chord', midis: [57, 60, 64] } },
  { id: 'fc-251', deck: 'Harmony', front: 'ii – V – I in C Major', back: 'Dm7 → G7 → Cmaj7', unlockedBy: { roadmap: ['rm-dom7', 'rm-tritone-sub'], lab: ['pr-251'] }, desc: 'The classic falling-fifths turnaround.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
  { id: 'fc-1564', deck: 'Harmony', front: 'I – V – vi – IV in C Major', back: 'C → G → Am → F', unlockedBy: { roadmap: ['rm-1564'], lab: ['pr-1564'] }, desc: 'The timeless four-chord loop.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'fc-plagal', deck: 'Harmony', front: 'Plagal Cadence (“Amen”)', back: 'IV → I  (F → C)', unlockedBy: { roadmap: ['rm-chord-function'] }, desc: 'Warm, gentle resolution without dominant tritone tension.', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
  { id: 'fc-deceptive', deck: 'Harmony', front: 'Deceptive Cadence', back: 'V → vi  (G → Am)', unlockedBy: { roadmap: ['rm-dom7'] }, desc: 'Subverts the ear’s expectation of landing home on I.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
  { id: 'fc-triads-key', deck: 'Harmony', front: 'Diatonic triads in Major key', back: 'I  ii  iii  IV  V  vi  vii°', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-diatonic'] }, desc: 'Major: I, IV, V · Minor: ii, iii, vi · Diminished: vii°.', play: { kind: 'chord', midis: [60, 64, 67] } }
];

// =========================================================================
// 2. Theory Lab — WaniKani-style Dependency Graph
//    Intervals -> Triads -> Seventh Chords -> Progressions
// =========================================================================
export const LAB_CURRICULUM = [
  // Intervals (unlock right away)
  { id: 'int-m2', type: 'interval', level: 1, symbol: 'm2', name: 'Minor 2nd', formula: '1 semitone', intervalId: 'm2', notes: [60, 61], story: 'The tightest step on the piano. Immediately creates suspense — think of the Jaws theme creeping closer.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'int-M2', type: 'interval', level: 1, symbol: 'M2', name: 'Major 2nd', formula: '2 semitones', intervalId: 'M2', notes: [60, 62], story: 'One whole step — smooth, natural motion between neighboring scale notes.', play: { kind: 'interval', midis: [60, 62] } },
  { id: 'int-m3', type: 'interval', level: 1, symbol: 'm3', name: 'Minor 3rd', formula: '3 semitones', intervalId: 'm3', preferFlats: true, notes: [60, 63], story: 'The emotional core of every minor chord. Wistful, calm, and deeply expressive.', play: { kind: 'interval', midis: [60, 63] } },
  { id: 'int-M3', type: 'interval', level: 1, symbol: 'M3', name: 'Major 3rd', formula: '4 semitones', intervalId: 'M3', notes: [60, 64], story: 'Warm sunlight in interval form — defines the bright smile of every major chord.', play: { kind: 'interval', midis: [60, 64] } },
  { id: 'int-P4', type: 'interval', level: 1, symbol: 'P4', name: 'Perfect 4th', formula: '5 semitones', intervalId: 'P4', notes: [60, 65], story: 'Open, expectant, and strong — the inverted twin of a Perfect 5th and core of sus4 chords.', play: { kind: 'interval', midis: [60, 65] } },
  { id: 'int-TT', type: 'interval', level: 1, symbol: 'TT', name: 'Tritone', formula: '6 semitones', intervalId: 'TT', notes: [60, 66], story: 'Splits the octave squarely in half. Creates the magnetic pull inside dominant 7th chords.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'int-P5', type: 'interval', level: 1, symbol: 'P5', name: 'Perfect 5th', formula: '7 semitones', intervalId: 'P5', notes: [60, 67], story: 'The pillar of harmony. Strong, hollow, and rock-solid — powers power chords and stability.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'int-m6', type: 'interval', level: 1, symbol: 'm6', name: 'Minor 6th', formula: '8 semitones', intervalId: 'm6', preferFlats: true, notes: [60, 68], story: 'Longing, cinematic leap — the inverted twin of a Major 3rd.', play: { kind: 'interval', midis: [60, 68] } },
  { id: 'int-M6', type: 'interval', level: 1, symbol: 'M6', name: 'Major 6th', formula: '9 semitones', intervalId: 'M6', notes: [60, 69], story: 'Sweet, soaring, and nostalgic — powers bright melodies and 6th chords.', play: { kind: 'interval', midis: [60, 69] } },
  { id: 'int-m7', type: 'interval', level: 1, symbol: 'm7', name: 'Minor 7th', formula: '10 semitones', intervalId: 'm7', preferFlats: true, notes: [60, 70], story: 'Relaxed, soulful, and bluesy. Adds smooth motion without harsh friction.', play: { kind: 'interval', midis: [60, 70] } },
  { id: 'int-M7', type: 'interval', level: 1, symbol: 'M7', name: 'Major 7th', formula: '11 semitones', intervalId: 'M7', notes: [60, 71], story: 'Just one half-step shy of the octave — gives major-7th chords their shimmering nostalgia.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'int-P8', type: 'interval', level: 1, symbol: 'P8', name: 'Octave', formula: '12 semitones', intervalId: 'P8', notes: [60, 72], story: 'Pure unity — the same note doubled at twice the frequency.', play: { kind: 'interval', midis: [60, 72] } },

  // Triads (unlocked by their component intervals!)
  { id: 'ch-maj', type: 'chord', level: 1, symbol: 'C', name: 'Major Triad', formula: '1 – 3 – 5', chordId: 'maj', deps: ['int-M3', 'int-P5'], notes: [60, 64, 67], story: 'Combine the sunny Major 3rd with the solid Perfect 5th on top of your root. Build C–E–G on the piano!', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'ch-min', type: 'chord', level: 1, symbol: 'Cm', name: 'Minor Triad', formula: '1 – ♭3 – 5', chordId: 'min', preferFlats: true, deps: ['int-m3', 'int-P5'], notes: [60, 63, 67], story: 'Swap in the wistful Minor 3rd while keeping the stable Perfect 5th. Lower the middle note by one half-step!', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'ch-dim', type: 'chord', level: 2, symbol: 'C°', name: 'Diminished Triad', formula: '1 – ♭3 – ♭5', chordId: 'dim', preferFlats: true, deps: ['int-m3', 'int-TT'], notes: [60, 63, 66], story: 'Minor 3rd + tense Tritone. Squeezed, dramatic, and eager to resolve upward.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'ch-sus2', type: 'chord', level: 2, symbol: 'Csus2', name: 'Suspended 2nd', formula: '1 – 2 – 5', chordId: 'sus2', deps: ['int-M2', 'int-P5'], notes: [60, 62, 67], story: 'Replace the 3rd with a Major 2nd. Neither happy nor sad — airy and cinematic.', play: { kind: 'chord', midis: [60, 62, 67] } },
  { id: 'ch-sus4', type: 'chord', level: 2, symbol: 'Csus4', name: 'Suspended 4th', formula: '1 – 4 – 5', chordId: 'sus4', deps: ['int-P4', 'int-P5'], notes: [60, 65, 67], story: 'Replace the 3rd with a Perfect 4th. Lush, pleading tension that hangs open before exhaling down to the 3rd.', play: { kind: 'chord', midis: [60, 65, 67] } },

  // Seventh Chords (unlocked by triads + 7ths)
  { id: 'ch-maj7', type: 'seventh', level: 2, symbol: 'Cmaj7', name: 'Major 7th', formula: '1 – 3 – 5 – 7', chordId: 'maj7', deps: ['ch-maj', 'int-M7'], notes: [60, 64, 67, 71], story: 'Take a bright Major Triad and crown it with the dreamy Major 7th (B). Instant lo-fi warmth.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'ch-min7', type: 'seventh', level: 2, symbol: 'Cm7', name: 'Minor 7th', formula: '1 – ♭3 – 5 – ♭7', chordId: 'min7', preferFlats: true, deps: ['ch-min', 'int-m7'], notes: [60, 63, 67, 70], story: 'Pair the tender Minor Triad with the relaxed Minor 7th (B♭). Velvet jazz comfort.', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
  { id: 'ch-dom7', type: 'seventh', level: 2, symbol: 'C7', name: 'Dominant 7th', formula: '1 – 3 – 5 – ♭7', chordId: '7', preferFlats: true, deps: ['ch-maj', 'int-m7', 'int-TT'], notes: [60, 64, 67, 70], story: 'Bright Major Triad plus the bluesy Minor 7th creates a hidden tritone between E and B♭ — pulls home to F!', play: { kind: 'chord', midis: [60, 64, 67, 70] } },
  { id: 'ch-hdim7', type: 'seventh', level: 3, symbol: 'Cø7', name: 'Half-Diminished', formula: '1 – ♭3 – ♭5 – ♭7', chordId: 'm7b5', preferFlats: true, deps: ['ch-dim', 'int-m7'], notes: [60, 63, 66, 70], story: 'Diminished triad plus a minor 7th. Noir, bittersweet tension — the signature iiø7 in minor keys.', play: { kind: 'chord', midis: [60, 63, 66, 70] } },
  { id: 'ch-dim7', type: 'seventh', level: 3, symbol: 'C°7', name: 'Diminished 7th', formula: '1 – ♭3 – ♭5 – 𝄫7', chordId: 'dim7', preferFlats: true, deps: ['ch-dim', 'int-TT'], notes: [60, 63, 66, 69], story: 'Three stacked minor 3rds split the octave evenly. Maximum suspense — pivots smoothly to four keys!', play: { kind: 'chord', midis: [60, 63, 66, 69] } },

  // Progressions (unlocked by chords!)
  { id: 'pr-145', type: 'progression', level: 3, symbol: 'I–IV–V', name: 'Three-Chord Anthem', formula: 'C → F → G → C', deps: ['ch-maj'], notes: [60, 64, 67], chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], story: 'The bedrock of folk, blues, and rock: home (I), lift (IV), tension (V), and back home.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
  { id: 'pr-1564', type: 'progression', level: 3, symbol: 'I–V–vi–IV', name: 'Axis of Pop', formula: 'C → G → Am → F', deps: ['ch-maj', 'ch-min'], notes: [60, 64, 67], chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], story: 'Balances bright major pillars with the emotional minor vi chord — hundreds of iconic songs.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'pr-251', type: 'progression', level: 3, symbol: 'ii–V–I', name: 'Jazz Turnaround', formula: 'Dm7 → G7 → Cmaj7', deps: ['ch-min7', 'ch-dom7', 'ch-maj7'], notes: [62, 65, 69, 72], chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]], story: 'Smooth falling-fifths voice leading from gentle tension (Dm7) through dominant pull (G7) to lush home (Cmaj7).', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
  { id: 'pr-min251', type: 'progression', level: 3, symbol: 'iiø–V–i', name: 'Minor Turnaround', formula: 'Bm7♭5 → E7 → Am', deps: ['ch-hdim7', 'ch-dom7'], notes: [59, 62, 65, 69], chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]], story: 'The moody minor-key cousin of ii–V–I: dark tension (Bm7♭5) through leading-tone pull (E7) home to Am.', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]] } },
  { id: 'pr-minor-rock', type: 'progression', level: 3, symbol: 'i–♭VI–♭VII', name: 'Anthemic Minor', formula: 'Am → F → G → Am', deps: ['ch-min', 'ch-maj'], notes: [57, 60, 64], chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [57, 60, 64]], story: 'The massive rock, indie, and alt-metal climb — two major chords marching upward straight back into home minor.', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [55, 59, 62], [57, 60, 64]] } }
];

export const LAB_BY_ID = new Map(LAB_CURRICULUM.map(i => [i.id, i]));

export const LAB_STAGES = [
  { name: 'Locked', short: 'Locked', intervalMs: 0 },
  { name: 'Lesson', short: 'New', intervalMs: 0 },
  { name: 'Apprentice', short: 'App', intervalMs: 4 * 3600000 },
  { name: 'Familiar', short: 'Fam', intervalMs: 24 * 3600000 },
  { name: 'Mastered', short: 'Mast', intervalMs: 7 * 86400000 },
  { name: 'Permanent', short: 'Done', intervalMs: Infinity }
];

// =========================================================================
// 3. Music Theory Roadmap (Foundations -> Intermediate -> Advanced)
// =========================================================================
export const ROADMAP_LEVEL_XP = { L1: 25, L2: 35, L3: 50, LR: 25 };

export const ROADMAP_CHAPTERS = [
  {
    id: 'p1-pulse', level: 'L1', title: 'Phase 1 · Pulse, Space & The 12 Notes',
    items: [
      { id: 'rm-pulse', title: 'Pulse & The 4-Count Grid', form: '1 – 2 – 3 – 4 (backbeat on 2 & 4)', desc: 'Feel the steady pulse, strong downbeat, and rock/indie backbeat before touching pitch.', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1], bpm: 100 } },
      { id: 'rm-subdivisions', title: 'Subdivisions & Silence', form: 'Quarters (1) · Eighths (½) · Sixteenths (¼) · Rests', desc: 'Split beats into crisp grooves and use silence as tension.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 102, subdivision: 2 } },
      { id: 'rm-notes', title: 'The 12-Note Map', form: '2-black & 3-black landmarks · A–G', desc: 'Navigate the entire keyboard instantly using black-key groups (C before 2, F before 3).', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } },
      { id: 'rm-half-whole', title: 'Half Steps, Whole Steps & Sharps/Flats', form: 'H = 1 semitone · W = 2 semitones', desc: 'Learn the two physical step sizes, name black keys, and spot natural half-steps E–F & B–C.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-octaves', title: 'Octaves & Register', form: 'Same letter, 12 semitones apart', desc: 'Place bass weight, vocal body, and high shimmer cleanly across registers.', play: { kind: 'interval', midis: [60, 72] } },
      { id: 'rm-dynamics', title: 'Dynamics & Texture', form: 'p / mf / f · swells · staccato / sustained', desc: 'Shape quiet-verse / explosive-chorus contrast with volume, decay, and space.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
    ]
  },
  {
    id: 'p2-intervals', level: 'L1', title: 'Phase 2 · Intervals, Power & First Scales',
    items: [
      { id: 'rm-interval-steps', title: 'What Is an Interval? (Steps & Gravity)', form: 'm2 = 1 semitone · M2 = 2 semitones', desc: 'Hear raw half-step pull (heavy riffs & vocal leading) vs. smooth whole-step motion.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-power-5th', title: 'The Power Interval: Perfect 5th', form: 'Root + 5th (7 semitones · power chord)', desc: 'The open, distortion-friendly backbone of alt-rock, grunge, and heavy riffs.', play: { kind: 'chord', midis: [48, 55, 60] } },
      { id: 'rm-thirds', title: 'The Mood Makers: Major & Minor 3rds', form: 'm3 = 3 semitones · M3 = 4 semitones', desc: 'One single semitone flips bright daylight into dark, wistful tension.', play: { kind: 'interval', midis: [60, 63] } },
      { id: 'rm-intervals-core', title: 'Consonance, Tension & The Tritone', form: 'P4/P5/3rds vs. m2/TT/M7 (TT = 6)', desc: 'Feel rest vs. unstable crunch — and meet the 6-semitone tritone.', play: { kind: 'interval', midis: [60, 66] } },
      { id: 'rm-min-scale', title: 'The Minor Scale (Home in the Dark)', form: 'W – H – W – W – H – W – W', desc: 'Start in the natural home of moody alt-rock, indie, and heavy riffs.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
      { id: 'rm-maj-scale', title: 'The Major Scale (Home in the Light)', form: 'W – W – H – W – W – W – H', desc: 'Contrast bright major directly against minor and feel the magnetic 7 → 1 pull.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
      { id: 'rm-pentatonic', title: 'Pentatonics: Singing & Improvising Fast', form: '5 notes (half-steps removed)', desc: 'Instant vocal melodies and riffs that sound right over almost any backing chord.', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } },
      { id: 'rm-groove-feels', title: 'Groove Feels: 3/4, 6/8 & Half-Time', form: '3/4 waltz · 6/8 sway · half-time snare', desc: 'Transform a song’s emotional weight purely by shifting where the groove breathes.', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 108, subdivision: 2 } }
    ]
  },
  {
    id: 'p3-harmony', level: 'L2', title: 'Phase 3 · Chords, Progressions & Movement',
    items: [
      { id: 'rm-maj-min-triad', title: 'Major & Minor Triads', form: '1–3–5 (4+3)  vs.  1–♭3–5 (3+4)', desc: 'Stack 3rds into full chords and flip the entire mood with one finger.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67]] } },
      { id: 'rm-sus', title: 'Open & Airy: Sus2 & Sus4 Chords', form: 'sus2: 1–2–5 · sus4: 1–4–5', desc: 'Strip out the 3rd for shimmering, suspended walls of sound.', play: { kind: 'progression', chords: [[60, 62, 67], [60, 65, 67], [60, 64, 67]] } },
      { id: 'rm-diatonic', title: 'Keys & Diatonic Chords (Major)', form: 'I  ii  iii  IV  V  vi  vii°', desc: 'The 7 chords naturally built inside every Major key.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } },
      { id: 'rm-diatonic-min', title: 'Keys & Diatonic Chords (Minor)', form: 'i  ii°  ♭III  iv  v  ♭VI  ♭VII', desc: 'The moody chord palette powering rock, metal, post-punk, and indie.', play: { kind: 'progression', chords: [[57, 60, 64], [59, 62, 65], [60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74]] } },
      { id: 'rm-chord-function', title: 'Why Chords Move: Home, Lift & Pull', form: 'Tonic · Subdominant · Dominant (V→I, IV→I)', desc: 'Hear tension rise and resolve so progressions feel intentional, not random.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-1564', title: 'Core 4-Chord Loops & Rotations', form: 'I–V–vi–IV · vi–IV–I–V · i–♭VI–♭III–♭VII', desc: 'Shift the starting chord of a loop to transform bright pop into melancholic rock.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
      { id: 'rm-slash', title: 'Slash Chords & Smooth Bass Lines', form: 'C/E · G/B · Pedal bass (F/C, G/C)', desc: 'Move the bass smoothly by step — or lock it on a hypnotic drone.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-syncopation', title: 'Syncopation, Anticipation & Push', form: 'Offbeat hits & the “& of 4” push', desc: 'Drop chord changes a half-beat early to launch choruses forward.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2 } }
    ]
  },
  {
    id: 'p4-color', level: 'L2', title: 'Phase 4 · Color, Atmosphere & Vocal Melody',
    items: [
      { id: 'rm-maj7-min7', title: 'Maj7 & Min7: Dreamy & Velvet Harmony', form: 'Maj7: 1–3–5–7 · min7: 1–♭3–5–♭7', desc: 'Use the shimmering Maj7 half-step rub and smooth min7 warmth.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [62, 65, 69, 72]] } },
      { id: 'rm-add9', title: 'Add9 & 6th Chords: Indie Shimmer', form: 'add9: 1–3–5–9 · 6: 1–3–5–6', desc: 'Add glassy top-end sparkle to clean arpeggios and acoustic strums.', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
      { id: 'rm-dom7', title: 'Dominant 7th & Deceptive Twists', form: 'V7 → I  vs.  V7 → vi / ♭VI', desc: 'Harness the tritone magnet and dodge expectation for emotional plot twists.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
      { id: 'rm-dim-pass', title: 'Diminished & Passing Chords', form: '1–♭3–♭5 (°) · C → C♯°7 → Dm7', desc: 'Connect chords across whole steps with creeping chromatic suspense.', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } },
      { id: 'rm-vocal-tones', title: 'Vocal Melody 1: Chord Tones vs. Tension', form: 'Stable (1–3–5) vs. aching (9, 4, ♭6)', desc: 'Understand why leaning on non-chord tones makes melodies cry and resolve.', play: { kind: 'progression', chords: [[60, 64, 67, 74], [60, 64, 67, 72]] } },
      { id: 'rm-form', title: 'Vocal Melody 2: Contour, Motifs & Contrast', form: 'Question → Answer · Verse vs. Chorus lift', desc: 'Shape memorable hooks using register jumps, motifs, and phrasing.', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
      { id: 'rm-circle5', title: 'The Circle of Fifths & Transposing', form: 'C → G → D → A → E … (fit your voice)', desc: 'Shift any progression cleanly into the exact key your voice shines in.', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }
    ]
  },
  {
    id: 'p5-modes', level: 'L3', title: 'Phase 5 · Dark Modes, Chromatic Shifts & Modern Harmony',
    items: [
      { id: 'rm-modal-thinking', title: 'Modal Thinking (Parallel Ear Method)', form: 'Lydian → Ionian → Mixo → Dorian → Aeolian → Phrygian → Locrian', desc: 'Compare every mode from the same root to hear its exact brightness shift.', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
      { id: 'rm-dorian-mixo', title: 'Dorian & Mixolydian (Groove & Anthems)', form: 'Dorian: ♮6 (i7→IV7) · Mixo: ♭7 (I→♭VII→IV)', desc: 'Soulful indie minor lift and driving psychedelic rock major.', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 57, 60, 63]] } },
      { id: 'rm-lydian', title: 'Lydian (Weightless Shoegaze & Film)', form: 'Major + ♯4 (I → II · Maj7♯11)', desc: 'Ethereal, gravity-free brightness for dream-pop and post-rock swells.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [62, 66, 69, 74]] } },
      { id: 'rm-phrygian', title: 'Phrygian & Heavy Riffs', form: 'Minor + ♭2 (i ↔ ♭II half-step crush)', desc: 'The dark half-step drop behind heavy alt-metal and hypnotic riffs.', play: { kind: 'progression', chords: [[52, 55, 59], [53, 57, 60], [52, 55, 59]] } },
      { id: 'rm-harm-min', title: 'Harmonic Minor & The Exotic Pull', form: 'Minor + raised 7th (V7 → i)', desc: 'Dramatic gothic/baroque pull and the unmistakable augmented 2nd leap.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
      { id: 'rm-modal-int', title: 'Modal Interchange (Borrowed iv & ♭VI–♭VII–I)', form: 'C → F → Fm → C · A♭ → B♭ → C', desc: 'Borrow minor-key heartbreak and heroic lift directly into Major songs.', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } },
      { id: 'rm-chrom-mediant', title: 'Chromatic Mediants (Non-Diatonic Shifts)', form: 'C → E♭ · Am → C♯m · E → G', desc: 'Slide chords by 3rds across keys for hypnotic shoegaze & alt-metal shifts.', play: { kind: 'progression', chords: [[60, 64, 67], [63, 67, 70], [56, 60, 63], [60, 64, 67]] } },
      { id: 'rm-sec-dom', title: 'Secondary Dominants & Chromatic Lift', form: 'V/V (D7→G) · V/vi (E7→Am) · V/IV (C7→F)', desc: 'Aim dominant gravity at any chord to launch bridges and choruses.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-extensions', title: 'Extended Voicings (9ths, 11ths, 13ths) & Spreads', form: 'Wide spreads · avoiding low-end mud', desc: 'Stack lush upper tones cleanly for huge mixes without muddy low-mids.', play: { kind: 'chord', midis: [48, 55, 62, 64, 71] } },
      { id: 'rm-tritone-sub', title: 'Tritone Subs & Guide-Tone Voice Leading', form: 'Dm7 → D♭7 → Cmaj7 (3rds & 7ths)', desc: 'Swap dominants a tritone away and glue changes with half-step motion.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [61, 65, 68, 71], [60, 64, 67, 71]] } },
      { id: 'rm-modulation', title: 'Modulation & Dramatic Key Changes', form: 'Pivot chord · Common-tone · Half-step lift', desc: 'Shift the entire tonal center cleanly for massive final choruses.', play: { kind: 'progression', chords: [[60, 64, 67], [69, 72, 76], [62, 66, 69, 72], [67, 71, 74]] } },
      { id: 'rm-counterpoint', title: 'Counter-Melodies & Arrangement Space', form: 'Contrary motion · Pocket · Bass vs. Vocal', desc: 'Write interlocking guitar, bass, and vocal lines that leave room to breathe.', play: { kind: 'progression', chords: [[60, 67], [62, 65], [64, 64], [60, 67]] } },
      { id: 'rm-odd-meters', title: 'Odd Meters, Polyrhythms & Metric Shifting', form: '5/4 (3+2) · 7/8 (2+2+3) · 3:2', desc: 'Group asymmetric riffs and drop into crushing half-time transitions.', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 120 } }
    ]
  },
  {
    id: 'lr-reading', level: 'LR', title: 'Side-Track · Reading Sheet Music (Optional)',
    items: [
      { id: 'rm-treble', title: 'The Staff & Treble Clef', form: 'Lines: E G B D F · Spaces: F A C E', desc: 'Read upper-register melodies visually using steps and skips.', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
      { id: 'rm-bass-grand', title: 'Bass Clef & The Grand Staff', form: 'Lines: G B D F A · Spaces: A C E G', desc: 'Read low riffs and full two-handed piano parts across the Grand Staff.', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } },
      { id: 'rm-note-values', title: 'Reading Rhythms, Dots & Ties on the Page', form: 'Whole (4) · Half (2) · Quarter (1) · Eighth (½)', desc: 'Translate the beats you already feel into standard written symbols.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 100, subdivision: 2 } },
      { id: 'rm-key-sigs', title: 'Key Signatures & Accidentals', form: '♯ order: F C G D A E B · ♭: B E A D G C F', desc: 'Decode the sharps/flats stamped at the start of any chart in seconds.', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
      { id: 'rm-lead-sheets', title: 'Reading Chords & Lead Sheets', form: 'Cmaj7 · Am7/G · Fadd9 · ||: repeat :||', desc: 'Read real-world chord charts and gig sheets effortlessly.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [55, 57, 60, 64], [53, 57, 60, 67]] } },
      { id: 'rm-score-dynamics', title: 'Score Dynamics & Articulation Symbols', form: 'p / mf / f · crescendo · staccato · slur', desc: 'Spot expressive performance markings on written scores.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
    ]
  }
];

export const ALL_ROADMAP_ITEMS = ROADMAP_CHAPTERS.flatMap(ch =>
  ch.items.map(item => ({ ...item, level: ch.level, chapterId: ch.id }))
);
export const ROADMAP_BY_ID = new Map(ALL_ROADMAP_ITEMS.map(i => [i.id, i]));
