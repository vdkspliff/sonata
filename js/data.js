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
  { id: 'fc-m3', deck: 'Intervals', front: 'Minor 3rd (m3)', back: '3 semitones', preferFlats: true, unlockedBy: { roadmap: ['rm-intervals-core'], lab: ['int-m3'] }, desc: 'Wistful, warm sadness. Song cue: Greensleeves.', play: { kind: 'interval', midis: [60, 63] } },
  { id: 'fc-M3', deck: 'Intervals', front: 'Major 3rd (M3)', back: '4 semitones', unlockedBy: { roadmap: ['rm-intervals-core'], lab: ['int-M3'] }, desc: 'Bright, sunny, settled. Song cue: When the Saints Go Marching In.', play: { kind: 'interval', midis: [60, 64] } },
  { id: 'fc-P4', deck: 'Intervals', front: 'Perfect 4th (P4)', back: '5 semitones', unlockedBy: { roadmap: ['rm-intervals-core'] }, desc: 'Open, expectant, noble. Song cue: Here Comes the Bride.', play: { kind: 'interval', midis: [60, 65] } },
  { id: 'fc-TT', deck: 'Intervals', front: 'Tritone (TT)', back: '6 semitones', unlockedBy: { roadmap: ['rm-intervals-core', 'rm-dom7'], lab: ['int-TT'] }, desc: 'Exact half of an octave. Unstable pull toward resolution.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'fc-P5', deck: 'Intervals', front: 'Perfect 5th (P5)', back: '7 semitones', unlockedBy: { roadmap: ['rm-intervals-core'], lab: ['int-P5'] }, desc: 'Open, heroic, consonant. Song cue: Star Wars theme.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'fc-M7', deck: 'Intervals', front: 'Major 7th (M7)', back: '11 semitones', unlockedBy: { roadmap: ['rm-intervals-core', 'rm-maj7-min7'], lab: ['int-M7'] }, desc: 'One half-step below the octave. Dreamy, shimmering tension.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'fc-maj', deck: 'Chords', front: 'Major Triad formula', back: '1 – 3 – 5  (0, 4, 7)', unlockedBy: { roadmap: ['rm-maj-min-triad'], lab: ['ch-maj'] }, desc: 'Major 3rd on bottom + Minor 3rd on top. Bright and stable.', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'fc-min', deck: 'Chords', front: 'Minor Triad formula', back: '1 – ♭3 – 5  (0, 3, 7)', preferFlats: true, unlockedBy: { roadmap: ['rm-maj-min-triad'], lab: ['ch-min'] }, desc: 'Minor 3rd on bottom + Major 3rd on top. Reflective mood.', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'fc-dim', deck: 'Chords', front: 'Diminished Triad formula', back: '1 – ♭3 – ♭5  (0, 3, 6)', preferFlats: true, unlockedBy: { roadmap: ['rm-aug-dim'], lab: ['ch-dim'] }, desc: 'Two stacked minor 3rds. Dramatic tension leading to tonic.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'fc-aug', deck: 'Chords', front: 'Augmented Triad formula', back: '1 – 3 – ♯5  (0, 4, 8)', unlockedBy: { roadmap: ['rm-aug-dim'], lab: ['ch-aug'] }, desc: 'Two stacked major 3rds. Symmetrical, dreamy, unresolved.', play: { kind: 'chord', midis: [60, 64, 68] } },
  { id: 'fc-maj7', deck: 'Chords', front: 'C Major 7 (Cmaj7)', back: 'C – E – G – B', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-maj7-min7'], lab: ['ch-maj7'] }, desc: 'Formula 1–3–5–7. Lush, warm jazz & lo-fi color.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'fc-dom7', deck: 'Chords', front: 'G Dominant 7 (G7)', back: 'G – B – D – F', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-dom7'], lab: ['ch-dom7'] }, desc: 'Contains the tritone B–F that pulls strongly back to C major.', play: { kind: 'chord', midis: [55, 59, 62, 65] } },
  { id: 'fc-min7', deck: 'Chords', front: 'D Minor 7 (Dm7)', back: 'D – F – A – C', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-maj7-min7'], lab: ['ch-min7'] }, desc: 'The classic ii7 chord in C major.', play: { kind: 'chord', midis: [62, 65, 69, 72] } },
  { id: 'fc-maj-scale', deck: 'Scales', front: 'Major Scale step pattern', back: 'W – W – H – W – W – W – H', unlockedBy: { roadmap: ['rm-maj-scale'] }, desc: 'Whole (2 semitones) and Half (1 semitone) steps.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
  { id: 'fc-min-scale', deck: 'Scales', front: 'Natural Minor step pattern', back: 'W – H – W – W – H – W – W', unlockedBy: { roadmap: ['rm-min-scale'] }, desc: 'Same notes as its relative major, starting on degree 6.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
  { id: 'fc-dorian', deck: 'Scales', front: 'What makes Dorian unique?', back: 'Natural minor with a raised 6th (♮6)', unlockedBy: { roadmap: ['rm-dorian'] }, desc: 'Gives minor progressions a cool, hopeful jazz sheen.', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74] } },
  { id: 'fc-rel-min', deck: 'Harmony', front: 'Relative minor of C Major', back: 'A Minor', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-min-scale', 'rm-circle5'] }, desc: 'Find it by going down 3 semitones (a minor 3rd) from the major root.', play: { kind: 'chord', midis: [57, 60, 64] } },
  { id: 'fc-251', deck: 'Harmony', front: 'ii – V – I in C Major', back: 'Dm7 → G7 → Cmaj7', unlockedBy: { roadmap: ['rm-dom7', 'rm-authentic'], lab: ['pr-251'] }, desc: 'The backbone turnaround of jazz, pop, and R&B.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
  { id: 'fc-1564', deck: 'Harmony', front: 'I – V – vi – IV in C Major', back: 'C → G → Am → F', unlockedBy: { roadmap: ['rm-1564'], lab: ['pr-1564'] }, desc: 'The timeless four-chord pop progression.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'fc-plagal', deck: 'Harmony', front: 'Plagal Cadence (“Amen”)', back: 'IV → I  (F → C)', unlockedBy: { roadmap: ['rm-plagal'] }, desc: 'Warm, gentle resolution without dominant tritone tension.', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
  { id: 'fc-deceptive', deck: 'Harmony', front: 'Deceptive Cadence', back: 'V → vi  (G → Am)', unlockedBy: { roadmap: ['rm-deceptive'] }, desc: 'Subverts the ear’s expectation of landing home on I.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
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
  { id: 'int-P5', type: 'interval', level: 1, symbol: 'P5', name: 'Perfect 5th', formula: '7 semitones', intervalId: 'P5', notes: [60, 67], story: 'The pillar of harmony. Strong, hollow, and rock-solid — powers power chords and stability.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'int-M7', type: 'interval', level: 1, symbol: 'M7', name: 'Major 7th', formula: '11 semitones', intervalId: 'M7', notes: [60, 71], story: 'Just one half-step shy of the octave — gives major-7th chords their shimmering nostalgia.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'int-m7', type: 'interval', level: 1, symbol: 'm7', name: 'Minor 7th', formula: '10 semitones', intervalId: 'm7', preferFlats: true, notes: [60, 70], story: 'Relaxed, soulful, and bluesy. Adds smooth motion without harsh friction.', play: { kind: 'interval', midis: [60, 70] } },
  { id: 'int-TT', type: 'interval', level: 1, symbol: 'TT', name: 'Tritone', formula: '6 semitones', intervalId: 'TT', notes: [60, 66], story: 'Splits the octave squarely in half. Creates the magnetic pull inside dominant 7th chords.', play: { kind: 'interval', midis: [60, 66] } },

  // Triads (unlocked by their component intervals!)
  { id: 'ch-maj', type: 'chord', level: 1, symbol: 'C', name: 'Major Triad', formula: '1 – 3 – 5', chordId: 'maj', deps: ['int-M3', 'int-P5'], notes: [60, 64, 67], story: 'Combine the sunny Major 3rd with the solid Perfect 5th on top of your root. Build C–E–G on the piano!', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'ch-min', type: 'chord', level: 1, symbol: 'Cm', name: 'Minor Triad', formula: '1 – ♭3 – 5', chordId: 'min', preferFlats: true, deps: ['int-m3', 'int-P5'], notes: [60, 63, 67], story: 'Swap in the wistful Minor 3rd while keeping the stable Perfect 5th. Lower the middle note by one half-step!', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'ch-dim', type: 'chord', level: 2, symbol: 'C°', name: 'Diminished Triad', formula: '1 – ♭3 – ♭5', chordId: 'dim', preferFlats: true, deps: ['int-m3', 'int-TT'], notes: [60, 63, 66], story: 'Minor 3rd + tense Tritone. Squeezed, dramatic, and eager to resolve upward.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'ch-sus2', type: 'chord', level: 2, symbol: 'Csus2', name: 'Suspended 2nd', formula: '1 – 2 – 5', chordId: 'sus2', deps: ['int-M2', 'int-P5'], notes: [60, 62, 67], story: 'Replace the 3rd with a Major 2nd. Neither happy nor sad — airy and cinematic.', play: { kind: 'chord', midis: [60, 62, 67] } },
  { id: 'ch-aug', type: 'chord', level: 2, symbol: 'C+', name: 'Augmented Triad', formula: '1 – 3 – ♯5', chordId: 'aug', deps: ['int-M3'], notes: [60, 64, 68], story: 'Stack two bright Major 3rds. Dreamy, floating, and symmetrical — wants to expand outward.', play: { kind: 'chord', midis: [60, 64, 68] } },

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
  { id: 'pr-blues', type: 'progression', level: 3, symbol: 'I7–IV7–V7', name: '12-Bar Blues', formula: 'C7 → F7 → G7 → C7', deps: ['ch-dom7'], notes: [60, 64, 67, 70], chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]], story: 'The 12-measure foundation of blues, rock, and jazz — every chord wears a gritty dominant 7th.', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } }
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
export const ROADMAP_LEVEL_XP = { L1: 25, L2: 35, L3: 50 };

export const ROADMAP_CHAPTERS = [
  {
    id: 'l1-pitch', level: 'L1', title: 'Pitch, Staff & Clefs',
    items: [
      { id: 'rm-notes', title: 'The 12-note chromatic circle', form: 'C C♯ D D♯ E F F♯ G G♯ A A♯ B', desc: 'Western music repeats the same 12 pitches every octave. Notice there are no black keys between E–F and B–C.', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } },
      { id: 'rm-half-whole', title: 'Half steps & whole steps', form: 'H = 1 semitone · W = 2 semitones', desc: 'The smallest distance between two adjacent piano keys is a half step. Two half steps make a whole step.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-treble', title: 'Treble clef lines & spaces', form: 'Lines: E G B D F · Spaces: F A C E', desc: 'The treble clef curls around the G line (G4). Middle C sits one ledger line below the staff.', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
      { id: 'rm-bass-grand', title: 'Bass clef & Grand Staff', form: 'Lines: G B D F A · Spaces: A C E G', desc: 'The bass clef anchors F3 below Middle C. Together with treble clef it forms the Grand Staff for piano and full scores.', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }
    ]
  },
  {
    id: 'l1-rhythm', level: 'L1', title: 'Rhythm, Pulse & Expression',
    items: [
      { id: 'rm-meters', title: 'Time signatures & groove', form: '4/4 · 3/4 (waltz) · 6/8 (compound)', desc: 'Top number counts beats per bar; bottom number names which note gets one beat.', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 100 } },
      { id: 'rm-note-values', title: 'Note values, rests, dots & ties', form: 'Whole (4) · Half (2) · Quarter (1) · Eighth (½)', desc: 'Subdividing beats precisely turns random pitches into musical rhythm. A dot adds half a note’s value.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 100, subdivision: 2 } },
      { id: 'rm-syncopation', title: 'Triplets, syncopation & swing', form: '3-in-2 feel · Offbeat accents', desc: 'Syncopation highlights unexpected offbeats, while swing stretches the first eighth note of each pair.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 1, 1, 0, 1], bpm: 108, subdivision: 2 } },
      { id: 'rm-dynamics', title: 'Tempo, dynamics & articulation', form: 'p / mf / f · legato / staccato · BPM', desc: 'How loud, smooth, fast, or detached you play communicates emotion just as strongly as the notes themselves.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69] } }
    ]
  },
  {
    id: 'l1-scales', level: 'L1', title: 'Scales & Intervals',
    items: [
      { id: 'rm-maj-scale', title: 'Major scale formula', form: 'W – W – H – W – W – W – H', desc: 'Playing only white keys from C to C produces the C Major scale.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
      { id: 'rm-min-scale', title: 'Natural minor scale', form: 'W – H – W – W – H – W – W', desc: 'Shares the exact key signature of its relative major starting on degree 6.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
      { id: 'rm-pentatonic', title: 'Major & minor pentatonic', form: '5 notes (no half steps)', desc: 'Removing the tense 4th and 7th degrees creates a singable scale that works almost everywhere.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } },
      { id: 'rm-intervals-core', title: 'Consonant vs. dissonant intervals', form: 'P5 / M3 / m3  vs.  m2 / TT / M7', desc: 'Consonant intervals feel at rest; dissonant intervals create motion that wants to resolve.', play: { kind: 'interval', midis: [60, 67] } }
    ]
  },
  {
    id: 'l1-triads', level: 'L1', title: 'Triads, Keys & Signatures',
    items: [
      { id: 'rm-maj-min-triad', title: 'Major & minor triads', form: '1–3–5  vs.  1–♭3–5', desc: 'One half-step on the middle note transforms bright major into reflective minor.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67]] } },
      { id: 'rm-aug-dim', title: 'Diminished & augmented triads', form: '1–♭3–♭5 (°)  ·  1–3–♯5 (+)', desc: 'Stacked minor 3rds squeeze inward (diminished); stacked major 3rds float outward (augmented).', play: { kind: 'progression', chords: [[60, 63, 66], [60, 64, 68]] } },
      { id: 'rm-diatonic', title: 'Diatonic chords of a key', form: 'I  ii  iii  IV  V  vi  vii°', desc: 'Build a triad on every degree of C major using only white keys to discover which are major, minor, or diminished.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } },
      { id: 'rm-circle5', title: 'The Circle of Fifths', form: 'C → G → D → A → E → B …', desc: 'Each step clockwise adds one sharp; each step counter-clockwise adds one flat. Neighboring keys share 6 of 7 notes.' },
      { id: 'rm-key-sigs', title: 'Key signatures & transposition', form: '♯ order: F C G D A E B · ♭: B E A D G C F', desc: 'Key signatures bundle sharps/flats once at the start. Transposing shifts the same formula into all 12 keys.', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
      { id: 'rm-inversions', title: 'Chord inversions & figured bass', form: 'Root (I) · 1st (I6) · 2nd (I64)', desc: 'Shuffling the bass note creates smoother bass lines and tighter voice leading without changing the chord identity.', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }
    ]
  },
  {
    id: 'l2-sevenths', level: 'L2', title: 'Seventh Chords & Extensions',
    items: [
      { id: 'rm-maj7-min7', title: 'Maj7 & min7 color', form: '1–3–5–7  ·  1–♭3–5–♭7', desc: 'Adding the 7th lifts plain triads into warm, cinematic, or lo-fi harmony.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [62, 65, 69, 72]] } },
      { id: 'rm-dom7', title: 'Dominant 7th & tritone pull', form: '1–3–5–♭7  (G7 → C)', desc: 'The tritone between B and F pulls inward to C and E — the engine of tonal resolution.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
      { id: 'rm-half-dim-dim7', title: 'Half-diminished (ø7) & dim7 (°7)', form: '1–♭3–♭5–♭7  ·  1–♭3–♭5–𝄫7', desc: 'Essential tension chords for minor iiø–V–i turnarounds and dramatic chromatic pivots.', play: { kind: 'progression', chords: [[59, 62, 65, 69], [60, 63, 66, 69]] } },
      { id: 'rm-sus', title: 'Suspended chords (sus2 / sus4)', form: '1–2–5  ·  1–4–5', desc: 'Omitting the 3rd creates an open, airy tension that begs to float into major or minor.', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
      { id: 'rm-add9', title: 'Add9 & 6th chords', form: 'Cadd9 (1–3–5–9) · C6 (1–3–5–6)', desc: 'Subtle sparkle extensions that enrich chords without altering their core function.', play: { kind: 'chord', midis: [60, 64, 67, 74] } }
    ]
  },
  {
    id: 'l2-modes', level: 'L2', title: 'Modes & Minor Systems',
    items: [
      { id: 'rm-dorian', title: 'Dorian mode', form: 'Natural minor + raised 6th', desc: 'Funky, soulful, and hopeful — classic for neo-soul, jazz, and indie grooves.', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72] } },
      { id: 'rm-mixo', title: 'Mixolydian mode', form: 'Major + flat 7th', desc: 'Relaxed rock and blues major scale built on degree 5 of the parent major.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 70, 72] } },
      { id: 'rm-lydian', title: 'Lydian mode', form: 'Major + sharp 4th', desc: 'Floating, wonder-filled film-score brightness.', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
      { id: 'rm-phrygian-locrian', title: 'Phrygian & Locrian modes', form: 'Phrygian: ♭2 · Locrian: ♭2 & ♭5', desc: 'The two darkest modes — Phrygian adds Spanish/cinematic tension; Locrian destabilizes even the tonic triad.', play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72] } },
      { id: 'rm-harm-min', title: 'Harmonic minor', form: 'Minor + raised 7th (V7 → i)', desc: 'Creates a true leading tone so the dominant chord pulls strongly home in minor keys.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
      { id: 'rm-melodic-min', title: 'Melodic minor scale', form: 'Minor + raised 6th & 7th', desc: 'Smooths out the augmented 2nd leap and unlocks Lydian dominant & altered jazz scales.', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 71, 72] } }
    ]
  },
  {
    id: 'l2-progressions', level: 'L2', title: 'Cadences & Progressions',
    items: [
      { id: 'rm-authentic', title: 'Authentic cadence (V → I)', form: 'G7 → C', desc: 'The strongest, most decisive musical “period” at the end of a phrase.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
      { id: 'rm-plagal', title: 'Plagal cadence (IV → I)', form: 'F → C', desc: 'Softer, hymn-like resolution often used as a warm closing tag.', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
      { id: 'rm-deceptive', title: 'Deceptive cadence (V → vi)', form: 'G7 → Am', desc: 'Surprises the listener with a bittersweet twist instead of landing on I.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
      { id: 'rm-1564', title: 'I – V – vi – IV & vi – IV – I – V', form: 'C → G → Am → F', desc: 'Rotation of the same 4 chords completely shifts where home feels.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } }
    ]
  },
  {
    id: 'l2-form', level: 'L2', title: 'Form, Phrases & Blues',
    items: [
      { id: 'rm-form', title: 'Phrase structure & song form', form: 'Motif → Phrase → Period · AABA / Verse–Chorus', desc: 'Great melodies balance repetition with contrast using question-and-answer phrases.', play: { kind: 'scale', midis: [60, 64, 67, 62, 60, 64, 67, 60] } },
      { id: 'rm-blues-12', title: 'The 12-bar blues & harmonic rhythm', form: 'I7 (4) · IV7 (2) · I7 (2) · V7–IV7–I7–V7', desc: 'Master the timing of chord changes and dominant-7th blues tension across 12 bars.', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } }
    ]
  },
  {
    id: 'l3-jazz', level: 'L3', title: 'Secondary Dominants & Borrowing',
    items: [
      { id: 'rm-sec-dom', title: 'Secondary dominants (V/V, V/vi)', form: 'D7 → G  ·  E7 → Am', desc: 'Temporarily tonicize any diatonic chord by preceding it with its own dominant 7th.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-modal-int', title: 'Modal interchange (borrowed iv)', form: 'C → F → Fm → C', desc: 'Borrowing the minor iv chord from parallel minor creates instant heartache.', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } },
      { id: 'rm-tritone-sub', title: 'Tritone substitution', form: 'Dm7 → D♭7 → Cmaj7', desc: 'Replace G7 with D♭7 — they share the exact same tritone (B–F / C♭–F) for silky chromatic bass.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [61, 65, 68, 71], [60, 64, 67, 71]] } },
      { id: 'rm-b6-b7', title: 'Epic ♭VI – ♭VII – I cadence', form: 'A♭ → B♭ → C', desc: 'Classic heroic video-game and film resolution borrowed from parallel minor.', play: { kind: 'progression', chords: [[56, 60, 63], [58, 62, 65], [60, 64, 67]] } }
    ]
  },
  {
    id: 'l3-extensions', level: 'L3', title: 'Extensions, Modulation & Symmetry',
    items: [
      { id: 'rm-extensions', title: '9ths, 11ths, 13ths & altered dominants', form: 'Cmaj9 · G7(♭9, ♯11, 13)', desc: 'Upper extensions stack lush color tones above 7th chords — altered dominants maximize pull to tonic.', play: { kind: 'chord', midis: [60, 64, 67, 71, 74] } },
      { id: 'rm-modulation', title: 'Modulation & pivot chords', form: 'Common pivot · Direct · Chromatic', desc: 'Shift the entire tonal center cleanly using a chord shared between old and new keys.', play: { kind: 'progression', chords: [[60, 64, 67], [69, 72, 76], [62, 66, 69, 72], [67, 71, 74]] } },
      { id: 'rm-symmetrical', title: 'Whole-tone, octatonic & harmonic major', form: 'W–W–W… · W–H–W–H… · ♭6 major', desc: 'Symmetrical pitch sets dissolve tonal gravity for impressionist, jazz, and film textures.', play: { kind: 'scale', midis: [60, 62, 64, 66, 68, 70, 72] } }
    ]
  },
  {
    id: 'l3-voice', level: 'L3', title: 'Counterpoint, Voice Leading & Odd Meter',
    items: [
      { id: 'rm-counterpoint', title: 'Counterpoint & voice motion', form: 'Contrary · Oblique · Similar · Parallel', desc: 'Keep independent melodies clear by favoring contrary motion and smooth stepwise lines.', play: { kind: 'progression', chords: [[60, 67], [62, 65], [64, 64], [60, 67]] } },
      { id: 'rm-guide-tones', title: 'Guide-tone voice leading (3rds & 7ths)', form: 'Stepwise F → E, C → B', desc: 'Connecting only the 3rd and 7th of each chord smoothly keeps progressions glued together.' },
      { id: 'rm-slash', title: 'Slash chords & pedal bass', form: 'C/E  ·  F/G  ·  Dm/C', desc: 'Keeping a bass note stationary or moving stepwise under shifting chords adds cinematic depth.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-dim-pass', title: 'Passing diminished chords', form: 'C → C♯°7 → Dm7', desc: 'Bridges whole steps smoothly with rising chromatic bass tension.', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } },
      { id: 'rm-quartal', title: 'Quartal harmony & open voicings', form: 'Stacked 4ths: D–G–C–F', desc: 'Replaces stacked 3rds with airy 4ths for modern spacious jazz piano textures.', play: { kind: 'chord', midis: [62, 67, 72, 77] } },
      { id: 'rm-odd-meters', title: 'Odd meters & polyrhythms', form: '5/4 (3+2) · 7/8 (2+2+3) · 3 against 2', desc: 'Grouping asymmetric pulses and layering cross-rhythms creates hypnotic, driving grooves.', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1], bpm: 120 } }
    ]
  }
];

export const ALL_ROADMAP_ITEMS = ROADMAP_CHAPTERS.flatMap(ch =>
  ch.items.map(item => ({ ...item, level: ch.level, chapterId: ch.id }))
);
export const ROADMAP_BY_ID = new Map(ALL_ROADMAP_ITEMS.map(i => [i.id, i]));
