/**
 * Sonata v2.0 — Curated Music Theory Curriculum
 * 1. Starter FSRS Flashcards (75 cards — 1:1 with all 75 micro-step lessons)
 * 2. Drills Dependency Graph (27 items: 12 int + 5 triad + 5 7ths/color + 5 prog)
 * 3. 75-Lesson Micro-Step Roadmap (L1: 16, L2: 21, L3: 19, LR: 7, LS: 6, LP: 6)
 */

// =========================================================================
// 1. Starter FSRS Flashcards (75 cards)
// =========================================================================
export const STARTER_CARDS = [
  // Phase 1 — Pulse, Space & The 12 Notes (7 cards)
  { id: 'fc-pulse', deck: 'Rhythm', front: 'Where does the rock backbeat land?', back: 'Beats 2 and 4', unlockedBy: { roadmap: ['rm-pulse'] }, desc: 'Beat 1 grounds the bar; snare hits on 2 & 4 drive the groove.', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 104, subdivision: 1, groups: [4, 4] } },
  { id: 'fc-subdivisions', deck: 'Rhythm', front: 'Counting eighth notes in 4/4', back: '1 & 2 & 3 & 4 &  (8 slots)', unlockedBy: { roadmap: ['rm-subdivisions'] }, desc: 'Carving rests out of steady eighths creates groove.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 106, subdivision: 2, groups: [2, 2, 2, 2] } },
  { id: 'fc-notes', deck: 'Foundations', front: 'Keyboard landmarks: C and F', back: 'C left of 2 blacks · F left of 3 blacks', unlockedBy: { roadmap: ['rm-notes'] }, desc: 'No black keys between E–F and B–C.', play: { kind: 'scale', midis: [60, 65] } },
  { id: 'fc-half-whole', deck: 'Foundations', front: 'Half step vs. Whole step', back: 'H = 1 semitone · W = 2 semitones', unlockedBy: { roadmap: ['rm-half-whole'] }, desc: 'E to F is only 1 half step; E to F♯ is 1 whole step.', play: { kind: 'interval', midis: [64, 66] } },
  { id: 'fc-sharps-flats', deck: 'Foundations', front: 'Sharp (♯) vs. Flat (♭)', back: '♯ nudges UP 1 key · ♭ nudges DOWN 1 key', unlockedBy: { roadmap: ['rm-sharps-flats'] }, desc: 'C♯ and D♭ land on the exact same black key.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'fc-octaves', deck: 'Foundations', front: 'Semitones in an octave', back: '12 semitones (same note letter)', unlockedBy: { roadmap: ['rm-octaves'], lab: ['int-P8'] }, desc: 'Separate low, mid, and high registers for instant clarity.', play: { kind: 'interval', midis: [48, 60] } },
  { id: 'fc-dynamics', deck: 'Foundations', front: 'What is a crescendo?', back: 'Gradual swell from quiet to loud', unlockedBy: { roadmap: ['rm-dynamics'] }, desc: 'Dynamic contrast makes choruses hit twice as hard.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } },

  // Phase 2 — Intervals, Power & First Scales (9 cards)
  { id: 'fc-m2', deck: 'Intervals', front: 'Minor 2nd (m2) vs. Major 2nd (M2)', back: 'm2 = 1 semitone · M2 = 2 semitones', unlockedBy: { roadmap: ['rm-interval-steps'], lab: ['int-m2', 'int-M2'] }, desc: 'm2 scrapes with heavy tension; M2 steps smoothly.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'fc-P5', deck: 'Intervals', front: 'Perfect 5th / Power Chord (5)', back: '7 semitones (root + 5th)', unlockedBy: { roadmap: ['rm-power-5th'], lab: ['int-P5'] }, desc: 'Distortion-clear backbone of rock and alt-metal riffs.', play: { kind: 'chord', midis: [48, 55, 60] } },
  { id: 'fc-thirds', deck: 'Intervals', front: 'Minor 3rd (m3) vs. Major 3rd (M3)', back: 'm3 = 3 semitones · M3 = 4 semitones', preferFlats: true, unlockedBy: { roadmap: ['rm-thirds'], lab: ['int-m3', 'int-M3'] }, desc: 'One half step flips shadow into sunlight.', play: { kind: 'progression', chords: [[60, 63], [60, 64]] } },
  { id: 'fc-TT', deck: 'Intervals', front: 'Tritone (TT)', back: '6 semitones (half of an octave)', unlockedBy: { roadmap: ['rm-intervals-core'], lab: ['int-TT'] }, desc: 'Sits between P4 (5) and P5 (7) with sharp instability.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'fc-min-scale', deck: 'Scales', front: 'Natural Minor step formula', back: 'W – H – W – W – H – W – W', unlockedBy: { roadmap: ['rm-min-scale'] }, desc: 'Degrees: 1–2–♭3–4–5–♭6–♭7. On A: all white keys.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
  { id: 'fc-maj-scale', deck: 'Scales', front: 'Major Scale step formula', back: 'W – W – H – W – W – W – H', unlockedBy: { roadmap: ['rm-maj-scale'] }, desc: 'Top half step (7 → 1) is the magnetic leading tone.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
  { id: 'fc-pentatonic', deck: 'Scales', front: 'Minor Pentatonic degrees', back: '1 – ♭3 – 4 – 5 – ♭7  (5 notes)', preferFlats: true, unlockedBy: { roadmap: ['rm-pentatonic'] }, desc: 'Drops half-step clashes for fast hooks and solos.', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } },
  { id: 'fc-triple-compound', deck: 'Rhythm', front: '3/4 vs. 6/8 feel', back: '3/4: 2+2+2 (waltz) · 6/8: 3+3 (two-wave sway)', unlockedBy: { roadmap: ['rm-triple-compound'] }, desc: 'Same 6 eighths, totally different accent grouping.', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2, groups: [3, 3, 3, 3] } },
  { id: 'fc-half-time', deck: 'Rhythm', front: 'How does half-time drop feel heavier?', back: 'Snare moves from beats 2 & 4 to beat 3 only', unlockedBy: { roadmap: ['rm-half-time'] }, desc: 'Halves perceived groove weight at the exact same BPM.', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4] } },

  // Phase 3 — Chords, Progressions & Movement (10 cards)
  { id: 'fc-maj-min-triad', deck: 'Chords', front: 'Major vs. Minor Triad formula', back: 'Maj: 1–3–5 (4+3) · min: 1–♭3–5 (3+4)', preferFlats: true, unlockedBy: { roadmap: ['rm-maj-min-triad'], lab: ['ch-maj', 'ch-min'] }, desc: 'Keep the 1–5 frame locked; slide the 3rd by one half step.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67]] } },
  { id: 'fc-sus', deck: 'Chords', front: 'Sus2 and Sus4 formulas', back: 'sus2: 1–2–5 · sus4: 1–4–5  (no 3rd)', unlockedBy: { roadmap: ['rm-sus'], lab: ['ch-sus2', 'ch-sus4'] }, desc: 'Open, shimmering chords ideal for reverb and fuzz.', play: { kind: 'progression', chords: [[60, 62, 67], [60, 65, 67], [60, 64, 67]] } },
  { id: 'fc-diatonic', deck: 'Harmony', front: 'Diatonic chords in a Major key', back: 'I  ii  iii  IV  V  vi  vii°', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-diatonic'] }, desc: 'Major: I, IV, V · Minor: ii, iii, vi · Dim: vii°.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } },
  { id: 'fc-diatonic-min', deck: 'Harmony', front: 'Diatonic chords in a Minor key', back: 'i  ii°  ♭III  iv  v  ♭VI  ♭VII', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-diatonic-min'], lab: ['pr-minor-rock'] }, desc: 'Climbing i → ♭VI → ♭VII powers modern rock and indie.', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74], [57, 60, 64]] } },
  { id: 'fc-chord-function', deck: 'Harmony', front: 'Three harmonic gravity teams', back: 'Tonic (I, vi, iii) · Lift (IV, ii) · Pull (V, vii°)', unlockedBy: { roadmap: ['rm-chord-function'], lab: ['pr-145'] }, desc: 'Swap chords inside the same team for fresher color.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
  { id: 'fc-cadences', deck: 'Harmony', front: 'Authentic, Plagal & Half cadences', back: 'V → I (snap) · IV → I (sigh) · → V (open)', unlockedBy: { roadmap: ['rm-cadences'] }, desc: 'Harmonic punctuation marks for phrases and sections.', play: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] } },
  { id: 'fc-1564', deck: 'Harmony', front: 'I–V–vi–IV rotated to Minor', back: 'vi–IV–I–V  (i–♭VI–♭III–♭VII)', unlockedBy: { roadmap: ['rm-1564'], lab: ['pr-1564'] }, desc: 'Same 4 chords, darker home. Harmonic rhythm sets urgency.', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } },
  { id: 'fc-inversions', deck: 'Harmony', front: 'C Major triad inversions', back: 'Root: C–E–G · 1st: E–G–C · 2nd: G–C–E', unlockedBy: { roadmap: ['rm-inversions'] }, desc: 'Freeze shared notes for silky, jump-free voice leading.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } },
  { id: 'fc-slash', deck: 'Harmony', front: 'Reading a slash chord (G/B)', back: 'G major chord with B in the bass', unlockedBy: { roadmap: ['rm-slash'] }, desc: 'Drives walking bass lines or hypnotic pedal drones (G/C).', play: { kind: 'progression', chords: [[48, 60, 64, 67], [47, 59, 62, 67], [45, 60, 64, 69]] } },
  { id: 'fc-syncopation', deck: 'Rhythm', front: 'What is the “& of 4” push?', back: 'Hitting the next chord half a beat early', unlockedBy: { roadmap: ['rm-syncopation'] }, desc: 'Empty beat 4 followed by the “&” launches the bar forward.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2, groups: [2, 2, 2, 2] } },

  // Phase 4 — Color, Atmosphere & Vocal Melody (11 cards)
  { id: 'fc-maj7', deck: 'Chords', front: 'Major 7th (Maj7) formula', back: '1 – 3 – 5 – 7  (dreamy 7–1 rub)', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-maj7'], lab: ['ch-maj7'] }, desc: 'Glassy shoegaze & dream-pop shimmer.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'fc-min7', deck: 'Chords', front: 'Minor 7th (min7) formula', back: '1 – ♭3 – 5 – ♭7  (velvet warmth)', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-min7'], lab: ['ch-min7', 'int-m7'] }, desc: 'Softens stark minor triads into smooth warmth.', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
  { id: 'fc-add9', deck: 'Chords', front: 'Cadd9 vs. Csus2', back: 'add9 keeps 3rd (1–3–5–9) · sus2 drops 3rd', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-add9'], lab: ['ch-add9'] }, desc: 'Skips the 7th for clean indie shimmer.', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
  { id: 'fc-sixth-chords', deck: 'Chords', front: 'Major 6th vs. Minor 6th', back: '6: 1–3–5–6 (vintage) · m6: 1–♭3–5–6 (noir)', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-sixth-chords'], lab: ['int-M6'] }, desc: 'C6 shares identical notes with Am7 — bass picks mood.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 69], [45, 57, 60, 64, 66]] } },
  { id: 'fc-dom7', deck: 'Chords', front: 'Dominant 7th (7) formula', back: '1 – 3 – 5 – ♭7  (tritone magnet)', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-dom7'], lab: ['ch-dom7'] }, desc: 'B–F tritone inside G7 pulls straight into C.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
  { id: 'fc-deceptive', deck: 'Harmony', front: 'Deceptive cadence', back: 'V7 → vi  (or V7 → ♭VI twist)', unlockedBy: { roadmap: ['rm-deceptive'] }, desc: 'Am shares C & E with C, dodging home smoothly.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
  { id: 'fc-dim-chords', deck: 'Chords', front: 'Diminished ° and °7 formulas', back: '°: 1–♭3–♭5 · °7: 1–♭3–♭5–𝄫7 (3+3+3)', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-dim-chords'], lab: ['ch-dim', 'ch-dim7'] }, desc: 'Only 3 unique °7 chords exist across all 12 keys.', play: { kind: 'chord', midis: [60, 63, 66, 69] } },
  { id: 'fc-passing-dim', deck: 'Harmony', front: 'Passing diminished bridge', back: 'C → C♯°7 → Dm7  (half-step crawl)', hideFrontStaff: true, preferFlats: true, unlockedBy: { roadmap: ['rm-passing-dim'] }, desc: 'Bridges whole-step chord gaps with noir suspense.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69]] } },
  { id: 'fc-vocal-tones', deck: 'Harmony', front: 'Stable vs. aching vocal tones', back: 'Stable: 1, 3, 5 · Aching: 9, 4, ♭6', unlockedBy: { roadmap: ['rm-vocal-tones'] }, desc: 'Lean on 9, 4, or ♭6 and resolve stepwise.', play: { kind: 'progression', chords: [[60, 64, 67, 74], [60, 64, 67, 72]] } },
  { id: 'fc-form', deck: 'Harmony', front: 'Question → Answer vocal period', back: 'Question hangs on V · Answer closes on I', unlockedBy: { roadmap: ['rm-form'] }, desc: 'Save peak vocal register for the chorus hook.', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62, 60, 64, 67, 65, 64, 60] } },
  { id: 'fc-circle5', deck: 'Scales', front: 'Stepping clockwise on Circle of 5ths', back: 'Up a P5 (+7 semitones), adds 1 sharp', unlockedBy: { roadmap: ['rm-circle5'] }, desc: 'Transpose I–V–vi–IV to fit any vocalist’s range.', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } },

  // Phase 5 — Dark Modes, Chromatic Shifts & Modern Harmony (18 cards)
  { id: 'fc-modal-thinking', deck: 'Scales', front: 'Brightness Ladder (bright → dark)', back: 'Lyd · Ion · Mixo · Dor · Aeo · Phryg · Loc', unlockedBy: { roadmap: ['rm-modal-thinking'] }, desc: 'Audition every mode in parallel over one tonic drone.', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
  { id: 'fc-dorian', deck: 'Scales', front: 'What defines Dorian mode?', back: 'Natural minor with raised 6th (i7 → IV7)', unlockedBy: { roadmap: ['rm-dorian'] }, desc: 'Cool, hopeful indie & neo-soul minor groove.', play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65]] } },
  { id: 'fc-mixolydian', deck: 'Scales', front: 'What defines Mixolydian mode?', back: 'Major scale with lowered ♭7 (I → ♭VII → IV)', unlockedBy: { roadmap: ['rm-mixolydian'] }, desc: 'Open-highway rock and shoegaze anthem swagger.', play: { kind: 'progression', chords: [[50, 57, 62, 66], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 66]] } },
  { id: 'fc-lydian', deck: 'Scales', front: 'What defines Lydian mode?', back: 'Major scale with raised ♯4 (I → II/I)', unlockedBy: { roadmap: ['rm-lydian'] }, desc: 'Zero-gravity shoegaze shimmer and film wonder.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]] } },
  { id: 'fc-phrygian', deck: 'Scales', front: 'What defines Phrygian mode?', back: 'Natural minor with lowered ♭2 (i ↔ ♭II)', preferFlats: true, unlockedBy: { roadmap: ['rm-phrygian'], lab: ['pr-phrygian'] }, desc: 'Crushing half-step drop behind heavy alt-metal riffs.', play: { kind: 'progression', chords: [[40, 47, 52], [41, 48, 53], [40, 47, 52]] } },
  { id: 'fc-harm-min', deck: 'Scales', front: 'Harmonic Minor signature tweak', back: 'Raise 7th to ♮7 (creates V7 & F–G♯ leap)', unlockedBy: { roadmap: ['rm-harm-min'] }, desc: 'In A minor: G → G♯ powers gothic E7 → Am gravity.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
  { id: 'fc-modal-int', deck: 'Harmony', front: 'Borrowed minor iv cadence', back: 'IV → iv → I  (6 → ♭6 → 5 sigh)', preferFlats: true, unlockedBy: { roadmap: ['rm-modal-int'], lab: ['pr-borrowed-iv'] }, desc: 'Steals Fm from parallel C minor for bittersweet ache.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 56, 60, 65], [48, 60, 64, 67]] } },
  { id: 'fc-heroic-cadence', deck: 'Harmony', front: 'Heroic borrowed cadence & backdoor', back: '♭VI → ♭VII → I  ·  iv7 → ♭VII7 → Imaj7', preferFlats: true, unlockedBy: { roadmap: ['rm-heroic-cadence'] }, desc: 'Whole-step climb into bright major I.', play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] } },
  { id: 'fc-chrom-mediant', deck: 'Harmony', front: 'What is a chromatic mediant?', back: 'Same-quality chords a 3rd apart (1 common tone)', preferFlats: true, unlockedBy: { roadmap: ['rm-chrom-mediant'] }, desc: 'C → E♭ shares G; E → G shares B.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]] } },
  { id: 'fc-sec-dom', deck: 'Harmony', front: 'Secondary dominants in C Major', back: 'V/V: D7→G · V/vi: E7→Am · V/IV: C7→F', unlockedBy: { roadmap: ['rm-sec-dom'] }, desc: 'Temporary leading tone pulls hard into any target.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 56, 59, 62], [45, 57, 60, 64]] } },
  { id: 'fc-extensions', deck: 'Chords', front: 'Upper extensions: 9, 11, 13', back: '9 = 2nd · 11 = 4th · 13 = 6th (drop 5th first)', hideFrontStaff: true, unlockedBy: { roadmap: ['rm-extensions'] }, desc: 'Spread voicings wide out of the muddy low octave.', play: { kind: 'chord', midis: [48, 55, 59, 64, 74] } },
  { id: 'fc-guide-tones', deck: 'Harmony', front: 'Which two notes are guide tones?', back: '3rd and 7th (7 drops ½ step to next 3rd)', unlockedBy: { roadmap: ['rm-guide-tones'] }, desc: 'Carries full chord color while leaving vocal space.', play: { kind: 'progression', chords: [[50, 60, 65], [55, 59, 65], [48, 59, 64]] } },
  { id: 'fc-line-cliche', deck: 'Harmony', front: 'Minor line cliché & upper structures', back: 'Cm → Cm(maj7) → Cm7 → Cm6 · E♭/C = Cm7 · Gm/C = Cm9', preferFlats: true, unlockedBy: { roadmap: ['rm-line-cliche'] }, desc: 'Walk one inner note down C → B → B♭ → A over a static root.', play: { kind: 'progression', chords: [[48, 55, 60, 63], [48, 55, 59, 63], [48, 55, 58, 63], [48, 55, 57, 63]], preferFlats: true } },
  { id: 'fc-tritone-sub', deck: 'Harmony', front: 'Tritone substitute for G7', back: 'D♭7 (shares exact B–F tritone)', preferFlats: true, unlockedBy: { roadmap: ['rm-tritone-sub'] }, desc: 'Creates chromatic bass glide: Dm7 → D♭7 → Cmaj7.', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] } },
  { id: 'fc-modulation', deck: 'Harmony', front: 'Pivot chord modulation (C → G)', back: 'Am (vi in C = ii in G) → D7 → G', unlockedBy: { roadmap: ['rm-modulation'] }, desc: 'Shared chord bridges smoothly into a new home key.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67]] } },
  { id: 'fc-out-of-key', deck: 'Harmony', front: '3 out-of-key jobs: Borrow, Aim, Modulate', back: 'Borrow: shadow · V/x: slingshot · Modulate: new home', unlockedBy: { roadmap: ['rm-out-of-key'] }, desc: 'Check where tonic gravity sits two bars later.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
  { id: 'fc-counterpoint', deck: 'Harmony', front: 'Contrary motion vs. parallel 5ths', back: 'Contrary widens voices · 5ths fuse heavy riffs', unlockedBy: { roadmap: ['rm-counterpoint'] }, desc: 'Opposite motion opens mixes; 5ths roar under gain.', play: { kind: 'progression', chords: [[48, 67], [47, 69], [45, 71], [43, 72]] } },
  { id: 'fc-odd-meters', deck: 'Rhythm', front: 'Grouping 5/4 and 7/8 grooves', back: '5/4: 3+2 or 2+3 · 7/8: 2+2+3 or 3+2+2', unlockedBy: { roadmap: ['rm-odd-meters'] }, desc: 'Chant cell rhythms instead of counting digits.', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2, groups: [2, 2, 3, 2, 2, 3] } },
  { id: 'fc-polyrhythms', deck: 'Rhythm', front: '3:2 polyrhythm on a 6-step grid', back: '2-pulse: 1 & 4 · 3-pulse: 1, 3 & 5', unlockedBy: { roadmap: ['rm-polyrhythms'] }, desc: 'Dual-voice interlock: “Nice cup of tea.”', play: { kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6], layers: { low: [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0], high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0] } } },

  // Side-Track 1 — Reading Sheet Music (7 cards)
  { id: 'fc-treble', deck: 'Reading', front: 'Treble clef lines & spaces', back: 'Lines: E G B D F · Spaces: F A C E', unlockedBy: { roadmap: ['rm-treble'] }, desc: 'Spiral locks Line 2 as G4; C4 sits 1 ledger line below.', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
  { id: 'fc-bass-grand', deck: 'Reading', front: 'Bass clef lines & spaces', back: 'Lines: G B D F A · Spaces: A C E G', unlockedBy: { roadmap: ['rm-bass-grand'] }, desc: 'F-clef dots frame Line 4 as F3; C4 bridges both staves.', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } },
  { id: 'fc-note-values', deck: 'Reading', front: 'Half rest vs. Whole rest', back: 'Half sits ON line 3 (2) · Whole hangs BELOW line 4 (4)', unlockedBy: { roadmap: ['rm-note-values'] }, desc: 'Each note symbol halves the previous duration.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 96, subdivision: 2, groups: [2, 2, 2, 2] } },
  { id: 'fc-dots-ties-meters', deck: 'Reading', front: 'Augmentation dot & tie rules', back: 'Dot: +50% length · Tie: sustain same pitch', unlockedBy: { roadmap: ['rm-dots-ties-meters'] }, desc: 'Triplets squeeze 3 equal notes into the space of 2.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 0, 0, 2, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2, 2] } },
  { id: 'fc-key-sigs', deck: 'Reading', front: 'Order of sharps & flats', back: '♯: F C G D A E B · ♭: B E A D G C F', unlockedBy: { roadmap: ['rm-key-sigs'] }, desc: 'Last sharp + ½ step = Major key · 2nd-last flat = Major.', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
  { id: 'fc-lead-sheets', deck: 'Reading', front: 'What does N.C. mean on a chart?', back: 'No Chord — stop comping, leave air', unlockedBy: { roadmap: ['rm-lead-sheets'] }, desc: 'Read chord symbols left-to-right: Root → Quality → Color / Bass.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'fc-score-dynamics', deck: 'Reading', front: 'Staccato dot vs. rhythm dot', back: 'Above/below = short · Right side = +50% length', unlockedBy: { roadmap: ['rm-score-dynamics'] }, desc: 'pp → p → mp → mf → f → ff softest to loudest.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } },

  // Side-Track 2 — Songwriting & Arrangement (6 cards)
  { id: 'fc-sw-loop-to-song', deck: 'Songwriting', front: 'Subtractive arrangement workflow', back: 'Build full peak loop → mute layers for intro/verse', unlockedBy: { roadmap: ['rm-sw-loop-to-song'] }, desc: 'Turn 1 strong loop into a full song before adding parts.', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } },
  { id: 'fc-sw-contrast', deck: 'Songwriting', front: '4 Verse vs. Chorus contrast dials', back: 'Harmonic rhythm · Rotation · Register · Density', unlockedBy: { roadmap: ['rm-sw-contrast'] }, desc: 'Flip at least 2 dials so the chorus hits fresh.', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [48, 60, 64, 67, 72], [43, 59, 62, 67, 71]] } },
  { id: 'fc-sw-vocal-hooks', deck: 'Songwriting', front: '3 rules for sticky vocal hooks', back: 'Phrase + air · Off-beat entry · 9th/4th → chord tone', unlockedBy: { roadmap: ['rm-sw-vocal-hooks'] }, desc: 'Enter on the “& of 4” and leave breath space.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } },
  { id: 'fc-sw-riffs-pocket', deck: 'Songwriting', front: 'A–A–A–B riff formula', back: '3 anchor bars + 1 Bar-4 turnaround twist', unlockedBy: { roadmap: ['rm-sw-riffs-pocket'] }, desc: 'Locks memory while propelling cleanly back to Beat 1.', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } },
  { id: 'fc-sw-bridges', deck: 'Songwriting', front: 'Why avoid tonic (I) during a bridge?', back: 'Starves the ear so the final chorus explodes', unlockedBy: { roadmap: ['rm-sw-bridges'] }, desc: 'Pair with a half-time drop or deceptive shift.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } },
  { id: 'fc-sw-three-lanes', deck: 'Songwriting', front: 'The 3 Vertical Register Lanes', back: 'Low roots (<C3) · Mid bed (C3–C5) · Top hook (C4–C6)', unlockedBy: { roadmap: ['rm-sw-three-lanes'] }, desc: 'Clear mud by arrangement before touching plugins.', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } },

  // Side-Track 3 — Production & Mixing (6 cards)
  { id: 'fc-pm-bass-melody', deck: 'Production', front: 'Copy-paste bass & melody cheat code', back: 'Roots down 1–2 octaves (bass) · Chord tones + passing steps (melody)', unlockedBy: { roadmap: ['rm-pm-bass-melody'] }, desc: 'Your chords already contain the right bass and hook notes.', play: { kind: 'progression', chords: [[36, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [36, 60, 64, 67]] } },
  { id: 'fc-pm-human-groove', deck: 'Production', front: '3 moves to humanize stiff MIDI', back: 'Velocity dips · Ghost hits · 5–15 ms timing nudges', unlockedBy: { roadmap: ['rm-pm-human-groove'] }, desc: 'Break robotic grid lock so drums and keys breathe.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } },
  { id: 'fc-pm-gain-hpf', deck: 'Production', front: 'High-pass cutoff & master headroom rule', back: 'HPF non-bass below 100–150 Hz · Peak master around −6 dB', unlockedBy: { roadmap: ['rm-pm-gain-hpf'] }, desc: 'Cut invisible rumble and save loudness for mastering.', play: { kind: 'chord', midis: [48, 60, 64, 67, 74] } },
  { id: 'fc-pm-eq-mono', deck: 'Production', front: 'Mirror EQ & Mono low-end rule', back: 'Cut 60 Hz on bass for kick · Mono below 120–150 Hz', unlockedBy: { roadmap: ['rm-pm-eq-mono'] }, desc: 'Stop masking and phase cancellation on phones and clubs.', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } },
  { id: 'fc-pm-drops-sidechain', deck: 'Production', front: 'Pre-drop automation trio & sidechain', back: 'Narrow width · HPF 150–200 Hz · −1.5 to −2 dB | Duck 2–4 dB', unlockedBy: { roadmap: ['rm-pm-drops-sidechain'] }, desc: 'Shrink before the drop and duck bass 50–100 ms under the kick.', play: { kind: 'progression', chords: [[60, 67], [60, 67], [36, 60, 64, 67, 72], [41, 60, 65, 69, 72]] } },
  { id: 'fc-pm-saturation-parallel', deck: 'Production', front: 'Saturation vs. Parallel compression', back: 'Saturation adds harmonics · Parallel blends 15–25% squashed drums', unlockedBy: { roadmap: ['rm-pm-saturation-parallel'] }, desc: 'Sound bigger on small speakers without raising peak dB.', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } }
];

// =========================================================================
// 2. Drills — WaniKani-style Dependency Graph (27 items)
// =========================================================================
export const LAB_CURRICULUM = [
  // Intervals (12)
  { id: 'int-m2', type: 'interval', level: 1, symbol: 'm2', name: 'Minor 2nd', formula: '1 semitone', intervalId: 'm2', notes: [60, 61], story: 'The tightest step on the piano. Immediately creates suspense — think of the Jaws theme creeping closer.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'int-M2', type: 'interval', level: 1, symbol: 'M2', name: 'Major 2nd', formula: '2 semitones', intervalId: 'M2', notes: [60, 62], story: 'One whole step — smooth, natural motion between neighboring scale notes.', play: { kind: 'interval', midis: [60, 62] } },
  { id: 'int-m3', type: 'interval', level: 1, symbol: 'm3', name: 'Minor 3rd', formula: '3 semitones', intervalId: 'm3', preferFlats: true, notes: [60, 63], story: 'The emotional core of every minor chord. Wistful, calm, and deeply expressive.', play: { kind: 'interval', midis: [60, 63] } },
  { id: 'int-M3', type: 'interval', level: 1, symbol: 'M3', name: 'Major 3rd', formula: '4 semitones', intervalId: 'M3', notes: [60, 64], story: 'Warm sunlight in interval form — defines the bright smile of every major chord.', play: { kind: 'interval', midis: [60, 64] } },
  { id: 'int-P4', type: 'interval', level: 1, symbol: 'P4', name: 'Perfect 4th', formula: '5 semitones', intervalId: 'P4', notes: [60, 65], story: 'Open, expectant, and strong — core of sus4 chords.', play: { kind: 'interval', midis: [60, 65] } },
  { id: 'int-TT', type: 'interval', level: 1, symbol: 'TT', name: 'Tritone', formula: '6 semitones', intervalId: 'TT', notes: [60, 66], story: 'Splits the octave squarely in half. Creates magnetic pull inside dominant 7th chords.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'int-P5', type: 'interval', level: 1, symbol: 'P5', name: 'Perfect 5th', formula: '7 semitones', intervalId: 'P5', notes: [60, 67], story: 'Rock-solid pillar that powers power chords and stability.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'int-m6', type: 'interval', level: 1, symbol: 'm6', name: 'Minor 6th', formula: '8 semitones', intervalId: 'm6', preferFlats: true, notes: [60, 68], story: 'Longing, cinematic leap — inverted twin of a Major 3rd.', play: { kind: 'interval', midis: [60, 68] } },
  { id: 'int-M6', type: 'interval', level: 1, symbol: 'M6', name: 'Major 6th', formula: '9 semitones', intervalId: 'M6', notes: [60, 69], story: 'Sweet, soaring, and nostalgic — powers bright melodies and 6th chords.', play: { kind: 'interval', midis: [60, 69] } },
  { id: 'int-m7', type: 'interval', level: 1, symbol: 'm7', name: 'Minor 7th', formula: '10 semitones', intervalId: 'm7', preferFlats: true, notes: [60, 70], story: 'Relaxed, soulful, and bluesy.', play: { kind: 'interval', midis: [60, 70] } },
  { id: 'int-M7', type: 'interval', level: 1, symbol: 'M7', name: 'Major 7th', formula: '11 semitones', intervalId: 'M7', notes: [60, 71], story: 'Just one half step shy of the octave — shimmering nostalgia.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'int-P8', type: 'interval', level: 1, symbol: 'P8', name: 'Octave', formula: '12 semitones', intervalId: 'P8', notes: [60, 72], story: 'Pure unity — same note doubled higher.', play: { kind: 'interval', midis: [60, 72] } },

  // Triads (5)
  { id: 'ch-maj', type: 'chord', level: 1, symbol: 'C', name: 'Major Triad', formula: '1 – 3 – 5', chordId: 'maj', deps: ['int-M3', 'int-P5'], notes: [60, 64, 67], story: 'Sunny Major 3rd + solid Perfect 5th. Build C–E–G!', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'ch-min', type: 'chord', level: 1, symbol: 'Cm', name: 'Minor Triad', formula: '1 – ♭3 – 5', chordId: 'min', preferFlats: true, deps: ['int-m3', 'int-P5'], notes: [60, 63, 67], story: 'Wistful Minor 3rd + solid Perfect 5th.', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'ch-dim', type: 'chord', level: 2, symbol: 'C°', name: 'Diminished Triad', formula: '1 – ♭3 – ♭5', chordId: 'dim', preferFlats: true, deps: ['int-m3', 'int-TT'], notes: [60, 63, 66], story: 'Minor 3rd + tense Tritone. Squeezed noir suspense.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'ch-sus2', type: 'chord', level: 2, symbol: 'Csus2', name: 'Suspended 2nd', formula: '1 – 2 – 5', chordId: 'sus2', deps: ['int-M2', 'int-P5'], notes: [60, 62, 67], story: 'Replace the 3rd with a Major 2nd — airy and open.', play: { kind: 'chord', midis: [60, 62, 67] } },
  { id: 'ch-sus4', type: 'chord', level: 2, symbol: 'Csus4', name: 'Suspended 4th', formula: '1 – 4 – 5', chordId: 'sus4', deps: ['int-P4', 'int-P5'], notes: [60, 65, 67], story: 'Replace the 3rd with a Perfect 4th — yearning shimmer.', play: { kind: 'chord', midis: [60, 65, 67] } },

  // 7ths & Color (5)
  { id: 'ch-maj7', type: 'seventh', level: 2, symbol: 'Cmaj7', name: 'Major 7th', formula: '1 – 3 – 5 – 7', chordId: 'maj7', deps: ['ch-maj', 'int-M7'], notes: [60, 64, 67, 71], story: 'Major triad crowned with the dreamy Major 7th.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'ch-min7', type: 'seventh', level: 2, symbol: 'Cm7', name: 'Minor 7th', formula: '1 – ♭3 – 5 – ♭7', chordId: 'min7', preferFlats: true, deps: ['ch-min', 'int-m7'], notes: [60, 63, 67, 70], story: 'Velvet minor triad + relaxed Minor 7th.', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
  { id: 'ch-dom7', type: 'seventh', level: 2, symbol: 'C7', name: 'Dominant 7th', formula: '1 – 3 – 5 – ♭7', chordId: '7', preferFlats: true, deps: ['ch-maj', 'int-m7'], notes: [60, 64, 67, 70], story: 'Bright Major Triad + ♭7 tritone magnet pulling to F.', play: { kind: 'chord', midis: [60, 64, 67, 70] } },
  { id: 'ch-add9', type: 'seventh', level: 2, symbol: 'Cadd9', name: 'Add9 Shimmer', formula: '1 – 3 – 5 – 9', deps: ['ch-maj', 'int-M2'], notes: [60, 64, 67, 74], story: 'Keep the 3rd, float the 9th high — zero 7th.', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
  { id: 'ch-dim7', type: 'seventh', level: 3, symbol: 'C°7', name: 'Diminished 7th', formula: '1 – ♭3 – ♭5 – 𝄫7', chordId: 'dim7', preferFlats: true, deps: ['ch-dim', 'int-M6'], notes: [60, 63, 66, 69], story: 'Three stacked minor 3rds split the octave evenly.', play: { kind: 'chord', midis: [60, 63, 66, 69] } },

  // Progressions (5, anchored on root C)
  { id: 'pr-145', type: 'progression', level: 3, symbol: 'I–IV–V', name: 'Home, Lift & Pull', formula: 'C → F → G', deps: ['ch-maj'], notes: [60, 64, 67], chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]], story: 'Home (I), lift (IV), and pull (V).', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } },
  { id: 'pr-1564', type: 'progression', level: 3, symbol: 'I–V–vi–IV', name: '4-Chord Pop Loop', formula: 'C → G → Am → F', deps: ['ch-maj', 'ch-min'], notes: [60, 64, 67], chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], story: 'Major pillars balanced by emotional minor vi.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'pr-minor-rock', type: 'progression', level: 3, symbol: 'i–♭VI–♭VII', name: 'Alt-Rock Minor Lift', formula: 'Cm → A♭ → B♭', preferFlats: true, deps: ['ch-min', 'ch-maj'], notes: [60, 63, 67], chords: [[60, 63, 67], [56, 60, 63], [58, 62, 65]], story: 'Two major chords climbing straight back into minor home.', play: { kind: 'progression', chords: [[60, 63, 67], [56, 60, 63], [58, 62, 65]] } },
  { id: 'pr-borrowed-iv', type: 'progression', level: 3, symbol: 'I–IV–iv–I', name: 'Borrowed Minor iv', formula: 'C → F → Fm → C', preferFlats: true, deps: ['pr-145', 'ch-min'], notes: [60, 64, 67], chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]], story: 'Heartbreaking Fm sigh borrowed from parallel minor.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]] } },
  { id: 'pr-phrygian', type: 'progression', level: 3, symbol: 'i–♭II–i', name: 'Phrygian Crush', formula: 'Cm → D♭ → Cm', preferFlats: true, deps: ['ch-min', 'int-m2'], notes: [60, 63, 67], chords: [[60, 63, 67], [61, 65, 68], [60, 63, 67]], story: 'Crushing half-step drop into minor home.', play: { kind: 'progression', chords: [[60, 63, 67], [61, 65, 68], [60, 63, 67]] } }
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
// 3. v2.0 75-Lesson Micro-Step Roadmap
// =========================================================================
export const ROADMAP_LEVEL_XP = { L1: 25, L2: 35, L3: 50, LR: 25, LS: 35, LP: 35 };

export const ROADMAP_CHAPTERS = [
  {
    id: 'p1-pulse', level: 'L1', title: 'Phase 1 · Pulse, Space & The 12 Notes',
    items: [
      { id: 'rm-pulse', title: 'Pulse & The 4-Count Grid', form: '1 – 2 – 3 – 4 (backbeat on 2 & 4)', desc: 'Feel the steady downbeat and rock/indie snare backbeat.', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 100, subdivision: 1, groups: [4, 4] } },
      { id: 'rm-subdivisions', title: 'Subdivisions & Silence', form: 'Quarters (1) · Eighths (½) · Rests', desc: 'Split beats into crisp grooves and use silence as tension.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2, 2] } },
      { id: 'rm-notes', title: 'The 12-Note Map', form: '2-black & 3-black landmarks · A–G', desc: 'Navigate the keyboard instantly using black-key groups.', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } },
      { id: 'rm-half-whole', title: 'Half Steps & Whole Steps', form: 'H = 1 stair · W = 2 stairs', desc: 'Master the two step sizes and the white-key E–F trap.', play: { kind: 'interval', midis: [64, 66] } },
      { id: 'rm-sharps-flats', title: 'Sharps (♯), Flats (♭) & Black Keys', form: '♯ up 1 key · ♭ down 1 key (C♯ = D♭)', desc: 'Name every black key cleanly by direction.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-octaves', title: 'Octaves & Register', form: 'Same letter, 12 semitones apart', desc: 'Place bass weight, vocal body, and high shimmer cleanly.', play: { kind: 'interval', midis: [48, 60] } },
      { id: 'rm-dynamics', title: 'Dynamics & Texture', form: 'Quiet vs. loud · swells · thin vs. thick', desc: 'Shape quiet-verse / explosive-chorus contrast.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
    ]
  },
  {
    id: 'p2-intervals', level: 'L1', title: 'Phase 2 · Intervals, Power & First Scales',
    items: [
      { id: 'rm-interval-steps', title: 'Step Intervals: Minor 2nd & Major 2nd', form: 'm2 = 1 semitone · M2 = 2 semitones', desc: 'Hear raw half-step pull vs. smooth whole-step motion.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-power-5th', title: 'The Power Interval: Perfect 5th', form: 'Root + 5th (7 semitones · power chord)', desc: 'The distortion-friendly backbone of rock and alt-metal.', play: { kind: 'chord', midis: [48, 55, 60] } },
      { id: 'rm-thirds', title: 'The Mood Makers: Major & Minor 3rds', form: 'm3 = 3 semitones · M3 = 4 semitones', desc: 'One semitone flips bright daylight into shadow.', play: { kind: 'interval', midis: [60, 63] } },
      { id: 'rm-intervals-core', title: 'Consonance, Tension & The Tritone', form: 'P4 (5) · TT (6) · P5 (7) · M7 (11)', desc: 'Feel rest vs. unstable crunch and dreamy M7 shimmer.', play: { kind: 'interval', midis: [60, 66] } },
      { id: 'rm-min-scale', title: 'The Natural Minor Scale', form: 'W – H – W – W – H – W – W', desc: 'Home palette of moody alt-rock, indie, and heavy riffs.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
      { id: 'rm-maj-scale', title: 'The Major Scale & Leading Tone', form: 'W – W – H – W – W – W – H (7 → 1)', desc: 'Bright major contrasted against minor plus leading-tone pull.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
      { id: 'rm-pentatonic', title: 'Pentatonics: Singing & Improvising Fast', form: '5 notes (half-steps removed)', desc: 'Instant vocal melodies and riffs over any backing chord.', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } },
      { id: 'rm-triple-compound', title: 'Waltzes & Sway: 3/4 vs. 6/8', form: '3/4: 2+2+2 · 6/8: 3+3 two-wave sway', desc: 'Feel the pendulum difference despite both holding 6 eighths.', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2, groups: [3, 3, 3, 3] } },
      { id: 'rm-half-time', title: 'Half-Time & Double-Time Weight', form: 'Half-time: snare on beat 3 only', desc: 'Double the sludge weight without touching the BPM.', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4] } }
    ]
  },
  {
    id: 'p3-harmony', level: 'L2', title: 'Phase 3 · Chords, Progressions & Movement',
    items: [
      { id: 'rm-maj-min-triad', title: 'Major & Minor Triads', form: '1–3–5 (4+3)  vs.  1–♭3–5 (3+4)', desc: 'Flip neutral power chords bright or dark with one finger.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67]] } },
      { id: 'rm-sus', title: 'Open & Airy: Sus2 & Sus4 Chords', form: 'sus2: 1–2–5 · sus4: 1–4–5', desc: 'Strip out the 3rd for shimmering walls of sound.', play: { kind: 'progression', chords: [[60, 62, 67], [60, 65, 67], [60, 64, 67]] } },
      { id: 'rm-diatonic', title: 'Keys & Diatonic Chords (Major)', form: 'I  ii  iii  IV  V  vi  vii°', desc: 'The 7 chords naturally built inside every Major key.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } },
      { id: 'rm-diatonic-min', title: 'Keys & Diatonic Chords (Minor)', form: 'i  ii°  ♭III  iv  v  ♭VI  ♭VII', desc: 'Moody chord palette powering rock, metal, and indie.', play: { kind: 'progression', chords: [[57, 60, 64], [59, 62, 65], [60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74]] } },
      { id: 'rm-chord-function', title: 'Harmonic Gravity: Tonic, Lift & Pull', form: 'Tonic (I, vi, iii) · Lift (IV, ii) · Pull (V, vii°)', desc: 'Group chords by emotional gravity and substitute cleanly.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-cadences', title: 'Cadences: Authentic, Plagal & Half', form: 'V → I (snap) · IV → I (sigh) · → V (open)', desc: 'Master the punctuation marks that finish phrases.', play: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] } },
      { id: 'rm-1564', title: 'Core 4-Chord Loops, Rotations & Harmonic Rhythm', form: 'I–V–vi–IV · vi–IV–I–V · chord speed', desc: 'Rotate start chords and speed to reshape entire moods.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
      { id: 'rm-inversions', title: 'Inversions & Smooth Voice Leading', form: 'Root (C–E–G) · 1st (E–G–C) · 2nd (G–C–E)', desc: 'Freeze common tones so chords glide with zero leaps.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } },
      { id: 'rm-slash', title: 'Slash Chords & Pedal Bass', form: 'C/E · G/B · Pedal bass (F/C, G/C)', desc: 'Create walking basslines or hypnotic low drones.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 60, 65, 69], [48, 62, 67, 71], [48, 60, 64, 67]] } },
      { id: 'rm-syncopation', title: 'Syncopation, Anticipation & Push', form: 'Offbeat hits & the “& of 4” push', desc: 'Launch chord changes half a beat early.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2, groups: [2, 2, 2, 2] } }
    ]
  },
  {
    id: 'p4-color', level: 'L2', title: 'Phase 4 · Color, Atmosphere & Vocal Melody',
    items: [
      { id: 'rm-maj7', title: 'Major 7th (Maj7): Dreamy Shoegaze Glow', form: '1 – 3 – 5 – 7 (7–1 half-step rub)', desc: 'Unlock glassy nostalgia for shoegaze and dream-pop.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
      { id: 'rm-min7', title: 'Minor 7th (min7): Velvet & Nocturnal Warmth', form: '1 – ♭3 – 5 – ♭7', desc: 'Smooth stark minor triads into warm late-night velvet.', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
      { id: 'rm-add9', title: 'Add9 Chords: Clean Indie Shimmer', form: '1 – 3 – 5 – 9 (no 7th)', desc: 'Float silver sparkle atop clean arpeggios and strums.', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
      { id: 'rm-sixth-chords', title: '6th & Minor 6th Chords: Vintage & Noir', form: '6: 1–3–5–6 · m6: 1–♭3–5–6', desc: 'Add vintage warmth or brooding noir tension.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 69], [45, 57, 60, 64, 66]] } },
      { id: 'rm-dom7', title: 'Dominant 7th (7) & The Tritone Magnet', form: '1 – 3 – 5 – ♭7 (internal tritone)', desc: 'Harness the magnetic pull driving V7 straight to I.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
      { id: 'rm-deceptive', title: 'Deceptive Cadences & Emotional Twists', form: 'V7 → vi  ·  V7 → ♭VI', desc: 'Dodge expectation for bittersweet plot twists.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
      { id: 'rm-dim-chords', title: 'Diminished Chords (° & °7): Noir Tension', form: '°: 1–♭3–♭5 · °7: 1–♭3–♭5–𝄫7', desc: 'Stack tight minor 3rds for eerie symmetrical tension.', play: { kind: 'chord', midis: [60, 63, 66, 69] } },
      { id: 'rm-passing-dim', title: 'Chromatic Passing Chords (C → C♯°7 → Dm7)', form: 'C → C♯°7 → Dm7 (half-step spine)', desc: 'Glue whole-step chord gaps with creeping suspense.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69]] } },
      { id: 'rm-vocal-tones', title: 'Vocal Melody 1: Chord Tones vs. Tension', form: 'Stable (1–3–5) vs. aching (9, 4, ♭6)', desc: 'Lean on tension notes and resolve stepwise for hooks.', play: { kind: 'progression', chords: [[60, 64, 67, 74], [60, 64, 67, 72]] } },
      { id: 'rm-form', title: 'Vocal Melody 2: Contour, Motifs & Contrast', form: 'Question → Answer · Verse vs. Chorus lift', desc: 'Shape memorable hooks using register and motifs.', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
      { id: 'rm-circle5', title: 'The Circle of Fifths & Transposing', form: 'C → G → D → A (fit your voice)', desc: 'Shift any progression cleanly into your best vocal key.', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }
    ]
  },
  {
    id: 'p5-modes', level: 'L3', title: 'Phase 5 · Dark Modes, Chromatic Shifts & Modern Harmony',
    items: [
      { id: 'rm-modal-thinking', title: 'Modal Thinking: The Parallel Brightness Ladder', form: 'Lyd → Ion → Mixo → Dor → Aeo → Phryg → Loc', desc: 'Compare modes from one tonic drone to hear every shade.', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
      { id: 'rm-dorian', title: 'Dorian Mode (Minor + ♮6)', form: 'Minor + raised 6th (i7 → IV7)', desc: 'Lift heavy minor into cool indie & neo-soul groove.', play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65]] } },
      { id: 'rm-mixolydian', title: 'Mixolydian Mode: Anthem & Swagger', form: 'Major + lowered ♭7 (I → ♭VII → IV)', desc: 'Wide-open rock swagger without stiff leading-tone stops.', play: { kind: 'progression', chords: [[40, 52, 56, 59], [50, 57, 62, 66], [45, 57, 61, 64], [40, 52, 56, 59]] } },
      { id: 'rm-lydian', title: 'Lydian Mode: Weightless Shoegaze & Film', form: 'Major + ♯4 (I → II/I · Maj7♯11)', desc: 'Ethereal, gravity-free brightness for dream-pop swells.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]] } },
      { id: 'rm-phrygian', title: 'Phrygian & Heavy Riffs', form: 'Minor + ♭2 (i ↔ ♭II half-step crush)', desc: 'Crushing half-step drop behind heavy alt-metal riffs.', play: { kind: 'progression', chords: [[40, 47, 52], [41, 48, 53], [40, 47, 52]] } },
      { id: 'rm-harm-min', title: 'Harmonic Minor & The Gothic Pull', form: 'Minor + raised 7th (V7 → i)', desc: 'Dramatic gothic pull and the exotic F–G♯ leap.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
      { id: 'rm-modal-int', title: 'Modal Interchange: The Borrowed Minor iv', form: 'IV → iv → I  (6 → ♭6 → 5)', desc: 'Steal parallel minor heartbreak inside major keys.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 56, 60, 65], [48, 60, 64, 67]] } },
      { id: 'rm-heroic-cadence', title: 'Epic Borrowed Lifts: ♭VI–♭VII–I & Backdoor', form: '♭VI → ♭VII → I · iv7 → ♭VII7 → Imaj7', desc: 'Stadium whole-step lifts and velvet backdoor resolves.', play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] } },
      { id: 'rm-chrom-mediant', title: 'Chromatic Mediants: Non-Diatonic Portals', form: 'C → E♭ · Am → C♯m · E → G', desc: 'Slide chords by 3rds across keys via 1 common tone.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]] } },
      { id: 'rm-sec-dom', title: 'Secondary Dominants (V/V, V/vi, V/IV)', form: 'V/V (D7→G) · V/vi (E7→Am) · V/IV (C7→F)', desc: 'Aim dominant slingshots at any chord in the key.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
      { id: 'rm-extensions', title: 'Extended Voicings (9ths, 11ths, 13ths) & Spreads', form: 'Wide spreads · drop 5th first', desc: 'Stack lush upper tones cleanly without low-end mud.', play: { kind: 'chord', midis: [48, 55, 59, 64, 74] } },
      { id: 'rm-guide-tones', title: 'Guide-Tone Voice Leading (3rds & 7ths)', form: 'Root + 3rd + 7th (7 → 3 half steps)', desc: 'Minimalist shells that leave wide vocal breathing room.', play: { kind: 'progression', chords: [[50, 60, 65], [55, 59, 65], [48, 59, 64]] } },
      { id: 'rm-line-cliche', title: 'Line Cliché & Minor Upper Structures', form: 'Cm→Cm(maj7)→Cm7→Cm6 · E♭/C · Gm/C', desc: 'Chromatic inner voice lines, V/iv in minor, and hybrid slashes.', play: { kind: 'progression', chords: [[48, 55, 60, 63], [48, 55, 59, 63], [48, 55, 58, 63], [48, 55, 57, 63]], preferFlats: true } },
      { id: 'rm-tritone-sub', title: 'Tritone Substitution (Dm7 → D♭7 → Cmaj7)', form: 'D♭7 replaces G7 (shared B–F tritone)', desc: 'Silky chromatic bass glide down by half steps.', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] } },
      { id: 'rm-modulation', title: 'Modulation & Dramatic Key Changes', form: 'Pivot · Common-tone · Half-step lift', desc: 'Shift tonal center cleanly for final-chorus payoff.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67]] } },
      { id: 'rm-out-of-key', title: 'Outside the Key: Borrow, Aim, or Modulate', form: 'Borrow · V/x · Modulate', desc: 'Distinguish all three out-of-key moves instantly by ear.', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
      { id: 'rm-counterpoint', title: 'Counter-Melodies & Arrangement Space', form: 'Contrary motion · Pocket · Parallel 5ths', desc: 'Separate voices or fuse heavy power-chord walls.', play: { kind: 'progression', chords: [[48, 67], [47, 69], [45, 71], [43, 72]] } },
      { id: 'rm-odd-meters', title: 'Odd Meters: Feeling 5/4 & 7/8 in 2s & 3s', form: '5/4 (3+2) · 7/8 (2+2+3)', desc: 'Feel asymmetric grooves as simple dances of 2s and 3s.', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2, groups: [2, 2, 3, 2, 2, 3] } },
      { id: 'rm-polyrhythms', title: 'Polyrhythms & Metric Shifting (3:2)', form: 'Low 2 (1,4) + High 3 (1,3,5) on 6-grid', desc: 'Lock dual-voice polyrhythms and metric shifts.', play: { kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6], layers: { low: [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0], high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0] } } }
    ]
  },
  {
    id: 'lr-reading', level: 'LR', title: 'Side-Track · Reading Sheet Music (Optional)',
    subtitle: 'Optional sight-reading track — unlockable right after Phase 1.',
    items: [
      { id: 'rm-treble', title: 'The Staff & Treble Clef', form: 'Lines: E G B D F · Spaces: F A C E', desc: 'Read upper-register melodies visually using steps and skips.', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
      { id: 'rm-bass-grand', title: 'Bass Clef & The Grand Staff', form: 'Lines: G B D F A · Spaces: A C E G', desc: 'Read low riffs and full piano parts across the Grand Staff.', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } },
      { id: 'rm-note-values', title: 'Reading Note Values & Rests', form: 'Whole (4) · Half (2) · Quarter (1) · Eighth (½)', desc: 'Translate beats and silence into crisp inline notation.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 96, subdivision: 2, groups: [2, 2, 2, 2] } },
      { id: 'rm-dots-ties-meters', title: 'Dots, Ties, Time Signatures & Triplets', form: 'Dot (+50%) · Ties · 4/4, 3/4, 6/8 · Triplets', desc: 'Read sustained rhythms, odd meters, and 3-in-2 triplets.', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 0, 0, 2, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2, 2] } },
      { id: 'rm-key-sigs', title: 'Key Signatures & Accidentals', form: '♯: F C G D A E B · ♭: B E A D G C F', desc: 'Decode sharps and flats at the start of any chart fast.', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
      { id: 'rm-lead-sheets', title: 'Reading Chords & Lead Sheets', form: 'Cmaj7 · Am7/G · Fadd9 · ||: repeat :||', desc: 'Read real-world chord charts and gig sheets effortlessly.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [55, 57, 60, 64], [53, 57, 60, 67]] } },
      { id: 'rm-score-dynamics', title: 'Score Dynamics & Articulation Symbols', form: 'pp–ff · crescendo · staccato · slur · fermata', desc: 'Spot expressive performance markings on written scores.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
    ]
  },
  {
    id: 'ls-songwriting', level: 'LS', title: 'Side-Track · Songwriting & Arrangement (Optional)',
    subtitle: 'Optional applied track — turn chords, riffs, and grooves into full songs. Best after Phase 3.',
    items: [
      { id: 'rm-sw-loop-to-song', title: 'Loop to Song (Subtractive Arrangement)', form: 'Build peak → Mute layers → Intro · Verse · Chorus', desc: 'Turn one strong 4-bar loop into a full song by removing layers.', play: { kind: 'progression', chords: [[45, 55, 60, 64, 71], [41, 53, 57, 60, 67], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } },
      { id: 'rm-sw-contrast', title: 'Verse vs. Chorus Contrast', form: 'Harmonic Rhythm · Register · Rotation · Density', desc: 'Flip two contrast dials so the chorus hits like a new chapter.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]] } },
      { id: 'rm-sw-vocal-hooks', title: 'Writing Vocal Hooks Over Chords', form: 'Breath space · & of 4 · 9th/4th → 1/3/5', desc: 'Craft catchy, emotionally aching vocal lines that breathe.', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } },
      { id: 'rm-sw-riffs-pocket', title: 'Riffs, Motifs & The Bar-4 Break', form: 'A – A – A – B (3× Lock + 1× Twist)', desc: 'Make 1-bar riffs hypnotic instead of repetitive.', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } },
      { id: 'rm-sw-bridges', title: 'Bridges, Breakdowns & Payoffs', form: 'Starve tonic · Half-Time Drop · Modal Shift', desc: 'Reset the ear so the final chorus feels earned.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] } },
      { id: 'rm-sw-three-lanes', title: 'The 3-Lane Arrangement Rule', form: 'Low Foundation · Mid Chord Bed · Top Hook', desc: 'Separate parts vertically to kill mud before mixing.', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
    ]
  },
  {
    id: 'lp-production', level: 'LP', title: 'Side-Track · Production & Mixing (Optional)',
    subtitle: 'Optional DAW & mixing track — groove, headroom, EQ carving, drops, and perceived loudness.',
    items: [
      { id: 'rm-pm-bass-melody', title: 'Chord-to-Bass & Melody Workflow', form: 'Root −1/−2 octaves · Chord tones + passing steps', desc: 'Copy bass roots and lead hooks straight from your chords.', play: { kind: 'progression', chords: [[36, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [36, 60, 64, 67]] } },
      { id: 'rm-pm-human-groove', title: 'Velocity, Ghost Notes & Micro-Timing', form: 'Velocity dips · Ghost hits · 5–15 ms nudges', desc: 'Turn stiff quantized MIDI into breathing human pocket.', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } },
      { id: 'rm-pm-gain-hpf', title: 'Gain Staging & High-Pass Filtering', form: 'HPF 100–150 Hz · −6 dB master headroom', desc: 'Cut invisible low-end rumble and keep mixes out of the red.', play: { kind: 'chord', midis: [48, 60, 64, 67, 74] } },
      { id: 'rm-pm-eq-mono', title: 'Frequency Carve-Out & Mono Low-End', form: 'Octave lanes · Mirror EQ · Mono <120–150 Hz', desc: 'Eliminate masking and phone/club phase cancellation.', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } },
      { id: 'rm-pm-drops-sidechain', title: 'Pre-Drop Automation & Sidechain Pumping', form: 'Narrow · HPF 150–200 Hz · −2 dB · 2–4 dB duck', desc: 'Maximize drop impact and kick-bass breathing glue.', play: { kind: 'progression', chords: [[60, 67], [60, 67], [36, 60, 64, 67, 72], [41, 60, 65, 69, 72]] } },
      { id: 'rm-pm-saturation-parallel', title: 'Saturation & Parallel Compression', form: 'Upper harmonics · 15–25% wet squashed drums', desc: 'Add perceived loudness and phone-speaker clarity cleanly.', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } }
    ]
  }
];

export const ALL_ROADMAP_ITEMS = ROADMAP_CHAPTERS.flatMap(ch =>
  ch.items.map(item => ({ ...item, level: ch.level, chapterId: ch.id }))
);
export const ROADMAP_BY_ID = new Map(ALL_ROADMAP_ITEMS.map(i => [i.id, i]));
