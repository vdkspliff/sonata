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
  // Phase 1 — Pulse, Space & The 12 Notes (6 cards)
  { id: 'fc-pulse', deck: 'Rhythm', front: 'Where does the rock backbeat land?', back: 'Beats 2 and 4', unlockedBy: { roadmap: ['rm-pulse'] }, desc: 'Downbeat (1) grounds the bar; snare hits on 2 & 4 drive the groove.', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 104, subdivision: 1 } },
  { id: 'fc-subdivisions', deck: 'Rhythm', front: 'Counting eighth notes in 4/4', back: '1 & 2 & 3 & 4 &  (8 slots)', unlockedBy: { roadmap: ['rm-subdivisions'] }, desc: 'Splitting each beat in half creates forward motion; rests carve space.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 106, subdivision: 2 } },
  { id: 'fc-notes', deck: 'Foundations', front: 'Keyboard landmarks: C and F', back: 'C left of 2 blacks · F left of 3 blacks', unlockedBy: { roadmap: ['rm-notes'] }, desc: 'No black keys between E–F and B–C.', play: { kind: 'scale', midis: [60, 65] } },
  { id: 'fc-half-whole', deck: 'Foundations', front: 'Half step vs. Whole step', back: 'H = 1 semitone · W = 2 semitones', unlockedBy: { roadmap: ['rm-half-whole'] }, desc: '♯ nudges up 1 half step; ♭ nudges down 1 half step.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'fc-octaves', deck: 'Foundations', front: 'Semitones in an octave', back: '12 semitones (same note letter)', unlockedBy: { roadmap: ['rm-octaves'], lab: ['int-P8'] }, desc: 'Separating registers keeps bass, vocals, and shimmer clear.', play: { kind: 'interval', midis: [48, 60] } },
  { id: 'fc-dynamics', deck: 'Foundations', front: 'What is a crescendo?', back: 'Gradual swell from quiet to loud', unlockedBy: { roadmap: ['rm-dynamics'] }, desc: 'Dynamic contrast makes choruses feel massive without clipping.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } },

  // Phase 2 — Intervals, Power & First Scales (8 cards)
  { id: 'fc-m2', deck: 'Intervals', front: 'Minor 2nd (m2) vs. Major 2nd (M2)', back: 'm2 = 1 semitone · M2 = 2 semitones', unlockedBy: { roadmap: ['rm-interval-steps'], lab: ['int-m2', 'int-M2'] }, desc: 'm2 scrapes with tight pull; M2 steps smoothly forward.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'fc-P5', deck: 'Intervals', front: 'Perfect 5th / Power Chord (5)', back: '7 semitones (root + 5th)', unlockedBy: { roadmap: ['rm-power-5th'], lab: ['int-P5'] }, desc: 'Hollow, stable, distortion-friendly backbone of heavy riffs.', play: { kind: 'chord', midis: [48, 55, 60] } },
  { id: 'fc-thirds', deck: 'Intervals', front: 'Minor 3rd (m3) vs. Major 3rd (M3)', back: 'm3 = 3 semitones · M3 = 4 semitones', preferFlats: true, unlockedBy: { roadmap: ['rm-thirds'], lab: ['int-m3', 'int-M3'] }, desc: 'One single half-step flips bright daylight into dark shadow.', play: { kind: 'progression', chords: [[60, 63, 67], [60, 64, 67]] } },
  { id: 'fc-TT', deck: 'Intervals', front: 'Tritone (TT)', back: '6 semitones (half of an octave)', unlockedBy: { roadmap: ['rm-intervals-core'], lab: ['int-TT'] }, desc: 'Unstable buzz between P4 (5) and P5 (7) that craves resolution.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'fc-min-scale', deck: 'Scales', front: 'Natural Minor step formula', back: 'W – H – W – W – H – W – W', unlockedBy: { roadmap: ['rm-min-scale'] }, desc: 'Degrees: 1–2–♭3–4–5–♭6–♭7. On A: all white keys.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
  { id: 'fc-maj-scale', deck: 'Scales', front: 'Major Scale step formula', back: 'W – W – H – W – W – W – H', unlockedBy: { roadmap: ['rm-maj-scale'] }, desc: 'Bright home base with the magnetic 7 → 1 leading-tone pull.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
  { id: 'fc-pentatonic', deck: 'Scales', front: 'Minor Pentatonic degrees', back: '1 – ♭3 – 4 – 5 – ♭7  (5 notes)', preferFlats: true, unlockedBy: { roadmap: ['rm-pentatonic'] }, desc: 'Drops the two tight half-step tensions for effortless melodies.', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } },
  { id: 'fc-groove-feels', deck: 'Rhythm', front: '6/8 sway vs. Half-time snare', back: '6/8: 2 waves of 3 · Half-time: snare on 3', unlockedBy: { roadmap: ['rm-groove-feels'] }, desc: 'Transforms song weight without changing the tempo.', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2 } },

  // Phase 3 — Chords, Progressions & Movement (8 cards)
  { id: 'fc-maj-min-triad', deck: 'Chords', front: 'Major vs. Minor Triad formula', back: 'Maj: 1–3–5 (4+3) · min: 1–♭3–5 (3+4)', preferFlats: true, unlockedBy: { roadmap: ['rm-maj-min-triad'], lab: ['ch-maj', 'ch-min'] }, desc: 'Keep the 1–5 frame locked and slide the 3rd by one half-step.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67]] } },
  { id: 'fc-sus', deck: 'Chords', front: 'Sus2 and Sus4 formulas', back: 'sus2: 1–2–5 · sus4: 1–4–5  (no 3rd)', unlockedBy: { roadmap: ['rm-sus'], lab: ['ch-sus2', 'ch-sus4'] }, desc: 'Removes the 3rd for open, shimmering indie/shoegaze ambiguity.', play: { kind: 'progression', chords: [[60, 62, 67], [60, 65, 67], [60, 64, 67]] } },
  { id: 'fc-diatonic', deck: 'Harmony', front: 'Diatonic chords in a Major key', back: 'I  ii  iii  IV  V  vi  vii°', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-diatonic'] }, desc: 'Major: I, IV, V · Minor: ii, iii, vi · Diminished: vii°.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } },
  { id: 'fc-diatonic-min', deck: 'Harmony', front: 'Diatonic chords in a Minor key', back: 'i  ii°  ♭III  iv  v  ♭VI  ♭VII', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-diatonic-min'], lab: ['pr-minor-rock'] }, desc: 'Climbing i → ♭VI → ♭VII powers rock, metal, and indie.', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74], [57, 60, 64]] } },
  { id: 'fc-chord-function', deck: 'Harmony', front: 'Authentic vs. Plagal cadence', back: 'Authentic: V → I · Plagal: IV → I', unlockedBy: { roadmap: ['rm-chord-function'], lab: ['pr-145'] }, desc: 'V → I snaps sharply home; IV → I sighs warmly.', play: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] } },
  { id: 'fc-1564', deck: 'Harmony', front: 'I–V–vi–IV rotated to Minor', back: 'vi–IV–I–V  (i–♭VI–♭III–♭VII)', unlockedBy: { roadmap: ['rm-1564'], lab: ['pr-1564'] }, desc: 'Same 4 chords (C, G, Am, F), darker gravitational home.', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } },
  { id: 'fc-inversions', deck: 'Harmony', front: 'C Major triad inversions', back: 'Root: C–E–G · 1st: E–G–C · 2nd: G–C–E', unlockedBy: { roadmap: ['rm-inversions'] }, desc: 'Keep shared notes anchored so inner voices glide smoothly.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } },
  { id: 'fc-slash', deck: 'Harmony', front: 'Reading a slash chord (e.g. G/B)', back: 'G major chord with B in the bass', unlockedBy: { roadmap: ['rm-slash'] }, desc: 'Creates smooth stepwise bass lines or hypnotic pedal drones (G/C).', play: { kind: 'progression', chords: [[48, 60, 64, 67], [47, 59, 62, 67], [45, 60, 64, 69]] } },
  { id: 'fc-syncopation', deck: 'Rhythm', front: 'What is the “& of 4” push?', back: 'Hitting the next chord half a beat early', unlockedBy: { roadmap: ['rm-syncopation'] }, desc: 'Leaving beat 4 silent and striking the “&” launches the bar forward.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2 } },

  // Phase 4 — Color, Atmosphere & Vocal Melody (7 cards)
  { id: 'fc-maj7-min7', deck: 'Chords', front: 'Maj7 vs. min7 chord formulas', back: 'Maj7: 1–3–5–7 · min7: 1–♭3–5–♭7', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-maj7-min7'], lab: ['ch-maj7', 'ch-min7'] }, desc: 'The 7–1 half-step rub gives Maj7 its dreamy shoegaze glow.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [60, 63, 67, 70]] } },
  { id: 'fc-add9', deck: 'Chords', front: 'Cadd9 vs. Csus2', back: 'add9 keeps the 3rd (1–3–5–9) · sus2 drops it', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-add9'], lab: ['ch-add9'] }, desc: 'add9 skips the 7th for clean, sparkling indie arpeggios.', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
  { id: 'fc-dom7', deck: 'Chords', front: 'Dominant 7th & Deceptive twist', back: 'G7 = 1–3–5–♭7 · V7 → vi dodges home', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-dom7'], lab: ['ch-dom7'] }, desc: 'Internal tritone (B–F) pulls to I, or twists emotionally to vi.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
  { id: 'fc-dim-pass', deck: 'Chords', front: 'Diminished triad & passing °7', back: '° = 1–♭3–♭5 · °7 stacks minor 3rds (3+3+3)', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-dim-pass'], lab: ['ch-dim', 'ch-dim7'] }, desc: 'Bridges whole-step gaps chromatically: C → C♯°7 → Dm7.', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } },
  { id: 'fc-vocal-tones', deck: 'Harmony', front: 'Stable vs. aching vocal tones', back: 'Stable: 1, 3, 5 · Aching: 9, 4, ♭6', unlockedBy: { roadmap: ['rm-vocal-tones'] }, desc: 'Leaning on 9, 4, or ♭6 and exhaling to a chord tone creates hooks.', play: { kind: 'progression', chords: [[60, 64, 67, 74], [60, 64, 67, 72]] } },
  { id: 'fc-form', deck: 'Harmony', front: 'Question → Answer vocal period', back: 'Question hangs on V · Answer closes on I', unlockedBy: { roadmap: ['rm-form'] }, desc: 'Lift the chorus register higher than the verse for instant impact.', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62, 60, 64, 67, 65, 64, 60] } },
  { id: 'fc-circle5', deck: 'Scales', front: 'Stepping clockwise on Circle of 5ths', back: 'Up a P5 (+7 semitones), adds 1 sharp', unlockedBy: { roadmap: ['rm-circle5'] }, desc: 'Transpose I–V–vi–IV to any key to fit a vocalist’s range.', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } },

  // Phase 5 — Dark Modes, Chromatic Shifts & Modern Harmony (13 cards)
  { id: 'fc-modal-thinking', deck: 'Scales', front: 'Brightness Ladder (bright → dark)', back: 'Lyd · Ion · Mixo · Dor · Aeo · Phryg · Loc', unlockedBy: { roadmap: ['rm-modal-thinking'] }, desc: 'Audition modes in parallel over one tonic drone to hear each color.', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
  { id: 'fc-dorian', deck: 'Scales', front: 'What defines Dorian mode?', back: 'Natural minor with a raised 6th (♮6)', unlockedBy: { roadmap: ['rm-dorian'] }, desc: 'Turns minor iv into bright IV7 (Dm7 → G7) for cool indie groove.', play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65]] } },
  { id: 'fc-mixolydian', deck: 'Scales', front: 'What defines Mixolydian mode?', back: 'Major scale with a lowered ♭7 (I → ♭VII → IV)', unlockedBy: { roadmap: ['rm-mixolydian'] }, desc: 'Replaces the stiff leading tone with anthemic rock swagger.', play: { kind: 'progression', chords: [[50, 57, 62, 66], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 66]] } },
  { id: 'fc-lydian', deck: 'Scales', front: 'What defines Lydian mode?', back: 'Major scale with raised ♯4 (I → II)', unlockedBy: { roadmap: ['rm-lydian'] }, desc: 'Weightless, floating brightness for shoegaze swells and film cues.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]] } },
  { id: 'fc-phrygian', deck: 'Scales', front: 'What defines Phrygian mode?', back: 'Natural minor with lowered ♭2 (i ↔ ♭II)', preferFlats: true, unlockedBy: { roadmap: ['rm-phrygian'], lab: ['pr-phrygian'] }, desc: 'Crushing half-step drop behind heavy alt-metal riffs.', play: { kind: 'progression', chords: [[40, 47, 52], [41, 48, 53], [40, 47, 52]] } },
  { id: 'fc-harm-min', deck: 'Scales', front: 'Harmonic Minor signature tweak', back: 'Raise 7th to ♮7 (creates V7 & aug 2nd leap)', unlockedBy: { roadmap: ['rm-harm-min'] }, desc: 'In A minor: G → G♯ gives dramatic E7 → Am gravity.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
  { id: 'fc-modal-int', deck: 'Harmony', front: 'Borrowed minor iv & heroic lift', back: 'IV → iv → I  ·  ♭VI → ♭VII → I', preferFlats: true, unlockedBy: { roadmap: ['rm-modal-int'], lab: ['pr-borrowed-iv'] }, desc: 'Borrows chords from the parallel minor key (A → A♭ sigh).', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]] } },
  { id: 'fc-chrom-mediant', deck: 'Harmony', front: 'What is a chromatic mediant?', back: 'Same-quality chords a 3rd apart (1 common tone)', preferFlats: true, unlockedBy: { roadmap: ['rm-chrom-mediant'] }, desc: 'C → E♭ shares G; Am → C♯m shares E. Instant widescreen shift.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]] } },
  { id: 'fc-sec-dom', deck: 'Harmony', front: 'Secondary dominants in C Major', back: 'V/V: D7→G · V/vi: E7→Am · V/IV: C7→F', unlockedBy: { roadmap: ['rm-sec-dom'] }, desc: 'Temporary leading tone pulls straight into any non-tonic chord.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69]] } },
  { id: 'fc-extensions', deck: 'Chords', front: 'Upper extensions: 9th, 11th, 13th', back: '9 = 2nd · 11 = 4th · 13 = 6th (up an octave)', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-extensions'] }, desc: 'Spread voicings wide and drop the 5th to avoid low-end mud.', play: { kind: 'chord', midis: [48, 55, 59, 64, 74] } },
  { id: 'fc-tritone-sub', deck: 'Harmony', front: 'Tritone substitute for G7', back: 'D♭7 (shares the exact B–F tritone)', preferFlats: true, unlockedBy: { roadmap: ['rm-tritone-sub'] }, desc: 'Creates smooth chromatic bass descent: Dm7 → D♭7 → Cmaj7.', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] } },
  { id: 'fc-modulation', deck: 'Harmony', front: 'Pivot chord modulation (C → G)', back: 'Am (vi in C = ii in G) → D7 → G', unlockedBy: { roadmap: ['rm-modulation'] }, desc: 'Shared chord unlocks a seamless bridge into a new tonal center.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67]] } },
  { id: 'fc-out-of-key', deck: 'Harmony', front: '3 out-of-key moves: Borrow, V/x, Modulate', back: 'Borrow: shadow · V/x: slingshot · Modulate: new home', unlockedBy: { roadmap: ['rm-out-of-key'] }, desc: 'Tell modal interchange, secondary dominants, and key changes apart by ear.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
  { id: 'fc-counterpoint', deck: 'Harmony', front: 'Contrary motion vs. parallel 5ths', back: 'Contrary widens voices · 5ths fuse heavy riffs', unlockedBy: { roadmap: ['rm-counterpoint'] }, desc: 'Give bass & vocals opposite motion; stack 5ths when you want fuzz weight.', play: { kind: 'progression', chords: [[48, 67], [47, 69], [45, 71], [43, 72]] } },
  { id: 'fc-odd-meters', deck: 'Rhythm', front: 'Grouping 5/4 and 7/8 grooves', back: '5/4: 3+2 or 2+3 · 7/8: 2+2+3 or 3+2+2', unlockedBy: { roadmap: ['rm-odd-meters'] }, desc: 'Feel uneven bars as short dances of twos and threes.', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2 } },

  // Side-Track — Reading Sheet Music (6 cards)
  { id: 'fc-treble', deck: 'Reading', front: 'Treble clef lines & spaces', back: 'Lines: E G B D F · Spaces: F A C E', unlockedBy: { roadmap: ['rm-treble'] }, desc: 'G-clef spiral locks Line 2 as G4; Middle C sits 1 ledger line below.', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
  { id: 'fc-bass-grand', deck: 'Reading', front: 'Bass clef lines & spaces', back: 'Lines: G B D F A · Spaces: A C E G', unlockedBy: { roadmap: ['rm-bass-grand'] }, desc: 'Two F-clef dots frame Line 4 as F3; Middle C bridges both staves.', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } },
  { id: 'fc-note-values', deck: 'Reading', front: 'Augmentation dot rule', back: 'Adds 50% of the note’s own value', unlockedBy: { roadmap: ['rm-note-values'] }, desc: 'Dotted half = 3 beats · Dotted quarter = 1½ beats.', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 2, 0, 0, 0], bpm: 98, subdivision: 2 } },
  { id: 'fc-key-sigs', deck: 'Reading', front: 'Order of sharps & flats', back: '♯: F C G D A E B · ♭: B E A D G C F', unlockedBy: { roadmap: ['rm-key-sigs'] }, desc: 'Last sharp + ½ step = Major key · 2nd-to-last flat = Major key.', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
  { id: 'fc-lead-sheets', deck: 'Reading', front: 'What does N.C. mean on a lead sheet?', back: 'No Chord — stop comping, leave air', unlockedBy: { roadmap: ['rm-lead-sheets'] }, desc: 'Read chord symbols left-to-right: Root → Quality → Color / Bass.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'fc-score-dynamics', deck: 'Reading', front: 'Staccato dot vs. rhythm dot', back: 'Above/below = short · Right side = +50% length', unlockedBy: { roadmap: ['rm-score-dynamics'] }, desc: 'pp → p → mp → mf → f → ff orders volume softest to loudest.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } },

  // Side-Track — Songwriting & Arrangement (6 cards)
  { id: 'fc-sw-loop-to-song', deck: 'Songwriting', front: 'Subtractive arrangement workflow', back: 'Build full peak loop → mute layers for intro/verse', unlockedBy: { roadmap: ['rm-sw-loop-to-song'] }, desc: 'Carve contrast from one strong idea before inventing extra sections.', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } },
  { id: 'fc-sw-contrast', deck: 'Songwriting', front: '4 Verse vs. Chorus contrast dials', back: 'Harmonic rhythm · Rotation · Register · Density', unlockedBy: { roadmap: ['rm-sw-contrast'] }, desc: 'Flip at least two dials so the chorus hits like a new chapter.', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [48, 60, 64, 67, 72], [43, 59, 62, 67, 71]] } },
  { id: 'fc-sw-vocal-hooks', deck: 'Songwriting', front: '3 rules for sticky vocal hooks', back: 'Phrase + air · Off-beat entry · 9th/4th → chord tone', unlockedBy: { roadmap: ['rm-sw-vocal-hooks'] }, desc: 'Try entering on the “& of 4” and leaning on the 9th for ache.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } },
  { id: 'fc-sw-riffs-pocket', deck: 'Songwriting', front: 'What is the A–A–A–B riff formula?', back: '3 identical anchor bars + 1 Bar-4 turnaround twist', unlockedBy: { roadmap: ['rm-sw-riffs-pocket'] }, desc: 'Locks the listener in while slingshotting cleanly back to Beat 1.', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } },
  { id: 'fc-sw-bridges', deck: 'Songwriting', front: 'Why avoid tonic (I) during a bridge?', back: 'Starves the ear of home so the final chorus explodes', unlockedBy: { roadmap: ['rm-sw-bridges'] }, desc: 'Pair with a half-time drop or deceptive shift for maximum payoff.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } },
  { id: 'fc-sw-three-lanes', deck: 'Songwriting', front: 'The 3 Vertical Register Lanes', back: 'Low roots (<C3) · Mid bed (C3–C5) · Top hook (C4–C6)', unlockedBy: { roadmap: ['rm-sw-three-lanes'] }, desc: 'Separate parts vertically to clear mud before touching any mixer.', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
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

  // 7ths & Color (unlocked by triads + color intervals)
  { id: 'ch-maj7', type: 'seventh', level: 2, symbol: 'Cmaj7', name: 'Major 7th', formula: '1 – 3 – 5 – 7', chordId: 'maj7', deps: ['ch-maj', 'int-M7'], notes: [60, 64, 67, 71], story: 'Take a bright Major Triad and crown it with the dreamy Major 7th (B). Instant shoegaze & lo-fi warmth.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'ch-min7', type: 'seventh', level: 2, symbol: 'Cm7', name: 'Minor 7th', formula: '1 – ♭3 – 5 – ♭7', chordId: 'min7', preferFlats: true, deps: ['ch-min', 'int-m7'], notes: [60, 63, 67, 70], story: 'Pair the tender Minor Triad with the relaxed Minor 7th (B♭). Velvet comfort.', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
  { id: 'ch-dom7', type: 'seventh', level: 2, symbol: 'C7', name: 'Dominant 7th', formula: '1 – 3 – 5 – ♭7', chordId: '7', preferFlats: true, deps: ['ch-maj', 'int-m7'], notes: [60, 64, 67, 70], story: 'Bright Major Triad plus the bluesy Minor 7th creates a hidden tritone between E and B♭ — pulls home to F!', play: { kind: 'chord', midis: [60, 64, 67, 70] } },
  { id: 'ch-add9', type: 'seventh', level: 2, symbol: 'Cadd9', name: 'Add9 Shimmer', formula: '1 – 3 – 5 – 9', deps: ['ch-maj', 'int-M2'], notes: [60, 64, 67, 74], story: 'Keep the major 3rd and float the 9th (high D) on top — no 7th. Pure clean-guitar indie sparkle.', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
  { id: 'ch-dim7', type: 'seventh', level: 3, symbol: 'C°7', name: 'Diminished 7th', formula: '1 – ♭3 – ♭5 – 𝄫7', chordId: 'dim7', preferFlats: true, deps: ['ch-dim', 'int-M6'], notes: [60, 63, 66, 69], story: 'Three stacked minor 3rds split the octave evenly. Maximum suspense — pivots smoothly to four keys!', play: { kind: 'chord', midis: [60, 63, 66, 69] } },

  // Progressions (all anchored on root C for clean Stage 2+ transposition)
  { id: 'pr-145', type: 'progression', level: 3, symbol: 'I–IV–V', name: 'Home, Lift & Pull', formula: 'C → F → G', deps: ['ch-maj'], notes: [60, 64, 67], chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]], story: 'The three pillars of harmony: home (I), lift (IV), and tension pulling back home (V).', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } },
  { id: 'pr-1564', type: 'progression', level: 3, symbol: 'I–V–vi–IV', name: '4-Chord Pop Loop', formula: 'C → G → Am → F', deps: ['ch-maj', 'ch-min'], notes: [60, 64, 67], chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], story: 'Balances bright major pillars with the emotional minor vi chord — hundreds of iconic songs.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'pr-minor-rock', type: 'progression', level: 3, symbol: 'i–♭VI–♭VII', name: 'Alt-Rock Minor Lift', formula: 'Cm → A♭ → B♭', preferFlats: true, deps: ['ch-min', 'ch-maj'], notes: [60, 63, 67], chords: [[60, 63, 67], [56, 60, 63], [58, 62, 65]], story: 'Two major chords marching upward straight back into minor home — massive rock, indie, and alt-metal lift.', play: { kind: 'progression', chords: [[60, 63, 67], [56, 60, 63], [58, 62, 65]] } },
  { id: 'pr-borrowed-iv', type: 'progression', level: 3, symbol: 'I–IV–iv–I', name: 'Borrowed Minor iv', formula: 'C → F → Fm → C', preferFlats: true, deps: ['pr-145', 'ch-min'], notes: [60, 64, 67], chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]], story: 'Reaches into parallel C minor for a heartbreaking Fm sigh before settling back home to C.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]] } },
  { id: 'pr-phrygian', type: 'progression', level: 3, symbol: 'i–♭II–i', name: 'Phrygian Crush', formula: 'Cm → D♭ → Cm', preferFlats: true, deps: ['ch-min', 'int-m2'], notes: [60, 63, 67], chords: [[60, 63, 67], [61, 65, 68], [60, 63, 67]], story: 'Crushing half-step drop from ♭II right back into minor home — pure dark alt-metal weight.', play: { kind: 'progression', chords: [[60, 63, 67], [61, 65, 68], [60, 63, 67]] } }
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
export const ROADMAP_LEVEL_XP = { L1: 25, L2: 35, L3: 50, LR: 25, LS: 35 };

export const ROADMAP_CHAPTERS = [
  {
    id: 'p1-pulse', level: 'L1', title: 'Phase 1 · Pulse, Space & The 12 Notes',
    items: [
      { id: 'rm-pulse', title: 'Pulse & The 4-Count Grid', form: '1 – 2 – 3 – 4 (backbeat on 2 & 4)', desc: 'Feel the steady pulse, strong downbeat, and rock/indie backbeat before touching pitch.', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1], bpm: 100 } },
      { id: 'rm-subdivisions', title: 'Subdivisions & Silence', form: 'Quarters (1) · Eighths (½) · Rests', desc: 'Split beats into crisp grooves and use silence as tension.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 102, subdivision: 2 } },
      { id: 'rm-notes', title: 'The 12-Note Map', form: '2-black & 3-black landmarks · A–G', desc: 'Navigate the entire keyboard instantly using black-key groups (C before 2, F before 3).', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } },
      { id: 'rm-half-whole', title: 'Half Steps, Whole Steps & Sharps/Flats', form: 'H = 1 semitone · W = 2 semitones', desc: 'Learn the two physical step sizes, name black keys, and spot natural half-steps E–F & B–C.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-octaves', title: 'Octaves & Register', form: 'Same letter, 12 semitones apart', desc: 'Place bass weight, vocal body, and high shimmer cleanly across registers.', play: { kind: 'interval', midis: [60, 72] } },
      { id: 'rm-dynamics', title: 'Dynamics & Texture', form: 'Quiet vs. loud · swells · thin vs. thick', desc: 'Shape quiet-verse / explosive-chorus contrast with volume, decay, and space.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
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
      { id: 'rm-inversions', title: 'Inversions & Smooth Voice Leading', form: 'Root (C–E–G) · 1st (E–G–C) · 2nd (G–C–E)', desc: 'Rearrange chord notes so your hands glide smoothly instead of jumping around.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } },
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
      { id: 'rm-dorian', title: 'Dorian Mode (Minor + ♮6)', form: 'Minor + raised 6th (i7 → IV7)', desc: 'Lift heavy minor into cool, hopeful indie & neo-soul groove with one note.', play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65]] } },
      { id: 'rm-mixolydian', title: 'Mixolydian Mode (Major + ♭7)', form: 'Major + lowered ♭7 (I → ♭VII → IV)', desc: 'Swap the classical leading tone for wide-open, driving rock swagger.', play: { kind: 'progression', chords: [[50, 57, 62, 66], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 66]] } },
      { id: 'rm-lydian', title: 'Lydian (Weightless Shoegaze & Film)', form: 'Major + ♯4 (I → II · Maj7♯11)', desc: 'Ethereal, gravity-free brightness for dream-pop and post-rock swells.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [62, 66, 69, 74]] } },
      { id: 'rm-phrygian', title: 'Phrygian & Heavy Riffs', form: 'Minor + ♭2 (i ↔ ♭II half-step crush)', desc: 'The dark half-step drop behind heavy alt-metal and hypnotic riffs.', play: { kind: 'progression', chords: [[52, 55, 59], [53, 57, 60], [52, 55, 59]] } },
      { id: 'rm-harm-min', title: 'Harmonic Minor & The Exotic Pull', form: 'Minor + raised 7th (V7 → i)', desc: 'Dramatic gothic/baroque pull and the unmistakable augmented 2nd leap.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
      { id: 'rm-modal-int', title: 'Modal Interchange (Borrowed iv & ♭VI–♭VII–I)', form: 'C → F → Fm → C · A♭ → B♭ → C', desc: 'Borrow minor-key heartbreak and heroic lift directly into Major songs.', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } },
      { id: 'rm-chrom-mediant', title: 'Chromatic Mediants (Non-Diatonic Shifts)', form: 'C → E♭ · Am → C♯m · E → G', desc: 'Slide chords by 3rds across keys for hypnotic shoegaze & alt-metal shifts.', play: { kind: 'progression', chords: [[60, 64, 67], [63, 67, 70], [56, 60, 63], [60, 64, 67]] } },
      { id: 'rm-sec-dom', title: 'Secondary Dominants & Chromatic Lift', form: 'V/V (D7→G) · V/vi (E7→Am) · V/IV (C7→F)', desc: 'Aim dominant gravity at any chord to launch bridges and choruses.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-extensions', title: 'Extended Voicings (9ths, 11ths, 13ths) & Spreads', form: 'Wide spreads · avoiding low-end mud', desc: 'Stack lush upper tones cleanly for huge mixes without muddy low-mids.', play: { kind: 'chord', midis: [48, 55, 62, 64, 71] } },
      { id: 'rm-tritone-sub', title: 'Tritone Subs & Guide-Tone Voice Leading', form: 'Dm7 → D♭7 → Cmaj7 (3rds & 7ths)', desc: 'Swap dominants a tritone away and glue changes with half-step motion.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [61, 65, 68, 71], [60, 64, 67, 71]] } },
      { id: 'rm-modulation', title: 'Modulation & Dramatic Key Changes', form: 'Pivot chord · Common-tone · Half-step lift', desc: 'Shift the entire tonal center cleanly for massive final choruses.', play: { kind: 'progression', chords: [[60, 64, 67], [69, 72, 76], [62, 66, 69, 72], [67, 71, 74]] } },
      { id: 'rm-out-of-key', title: 'Outside the Key: Borrow, Aim, or Modulate', form: 'Borrow (shadow) · V/x (slingshot) · Modulate (new home)', desc: 'Tell all three out-of-key moves apart instantly by ear and function.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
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
  },
  {
    id: 'ls-songwriting', level: 'LS', title: 'Side-Track · Songwriting & Arrangement (Optional)',
    subtitle: 'Optional applied track — turn chords, riffs, and grooves into full songs. Best after Phase 3.',
    items: [
      { id: 'rm-sw-loop-to-song', title: 'Loop to Song (Subtractive Arrangement)', form: 'Build peak → Mute layers → Intro · Verse · Chorus', desc: 'Turn one strong 4-bar loop into a full song by removing layers.', play: { kind: 'progression', chords: [[45, 57, 60, 64, 71], [41, 53, 57, 60, 67], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } },
      { id: 'rm-sw-contrast', title: 'Verse vs. Chorus Contrast', form: 'Harmonic Rhythm · Register · Rotation · Density', desc: 'Stack four simple contrast dials so your chorus hits like a new chapter.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]] } },
      { id: 'rm-sw-vocal-hooks', title: 'Writing Vocal Hooks Over Chords', form: 'Breath space · Anticipation · 9th/4th → 1/3/5', desc: 'Craft catchy, emotionally aching vocal lines that breathe with the groove.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } },
      { id: 'rm-sw-riffs-pocket', title: 'Riffs, Motifs & The Bar-4 Break', form: 'A – A – A – B (3× Lock + 1× Twist)', desc: 'Make 1-bar riffs hypnotic instead of repetitive by breaking bar 4.', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } },
      { id: 'rm-sw-bridges', title: 'Bridges, Breakdowns & Payoffs', form: 'Pre-Chorus Delay · Half-Time Drop · Modal Shift', desc: 'Reset the listener’s ear in the final third so the last chorus hits twice as hard.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] } },
      { id: 'rm-sw-three-lanes', title: 'The 3-Lane Arrangement Rule', form: 'Low Foundation · Mid Chord Bed · Top Hook/Shimmer', desc: 'Separate bass, chords, and melody by register so songs sound massive.', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
    ]
  }
];

export const ALL_ROADMAP_ITEMS = ROADMAP_CHAPTERS.flatMap(ch =>
  ch.items.map(item => ({ ...item, level: ch.level, chapterId: ch.id }))
);
export const ROADMAP_BY_ID = new Map(ALL_ROADMAP_ITEMS.map(i => [i.id, i]));
