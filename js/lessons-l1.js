/**
 * Sonata — Foundations (L1) Interactive Lessons (18 handcrafted lessons)
 */

export const LESSONS_L1 = {
  'rm-notes': {
    duration: '3 min',
    slides: [
      {
        title: 'There are only 12 notes in music',
        body: 'Everything you have ever heard — classical symphonies, lo-fi beats, rock anthems — is built from just <strong>12 repeating pitches</strong>. On the piano, they are the <strong>7 white keys</strong> (A–G) plus the <strong>5 black keys</strong> sitting in groups of 2 and 3.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 65, 67, 69, 71], rootMidi: 60 },
        audio: [{ label: '♪ Hear all 12 notes', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } }],
        tip: 'Notice the black-key gaps: there is NO black key between <strong>E–F</strong> or <strong>B–C</strong>. That’s how you always find C instantly — look directly left of any group of 2 black keys.'
      },
      {
        title: 'Sharps (♯) and Flats (♭)',
        body: 'Each black key has two names depending on which neighbor you moved from. Moving <strong>up</strong> one key adds a sharp (♯). Moving <strong>down</strong> one key adds a flat (♭). So <strong>C♯</strong> and <strong>D♭</strong> are the exact same physical key!',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 63, 66, 68, 70], rootMidi: 60 },
        audio: [
          { label: '♪ C', play: { kind: 'interval', midis: [60] } },
          { label: '♪ C♯ / D♭', play: { kind: 'interval', midis: [61] } },
          { label: '♪ D', play: { kind: 'interval', midis: [62] } }
        ]
      },
      {
        title: 'Octaves: the same note, higher',
        body: 'When you climb all 12 keys, you land back on the same letter — an <strong>octave</strong> higher (double the frequency). Both keys are called C, and together they sound perfectly blended.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 72], rootMidi: 60 },
        audio: [{ label: '♪ Hear C4 + C5 octave', play: { kind: 'interval', midis: [60, 72] } }],
        staff: { midis: [60, 72], stacked: false }
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which two white-key pairs have NO black key between them?',
          options: ['C–D and F–G', 'E–F and B–C', 'D–E and A–B', 'G–A and B–C'],
          answer: 1,
          explain: 'Correct! E–F and B–C are natural half-steps with no black key in between.'
        }
      }
    ]
  },

  'rm-half-whole': {
    duration: '2 min',
    slides: [
      {
        title: 'Measuring distance in steps',
        body: 'Think of the piano like a staircase where <em>every single key</em> (white or black) is one stair. Moving to the very next key is a <strong>Half Step (H / 1 semitone)</strong>. Skipping one key is a <strong>Whole Step (W / 2 semitones)</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ Half step (C → C♯)', play: { kind: 'interval', midis: [60, 61] } },
          { label: '♪ Whole step (C → D)', play: { kind: 'interval', midis: [60, 62] } }
        ]
      },
      {
        title: 'Half steps between white keys',
        body: 'Because there is no black key between E–F and B–C, stepping directly from E to F (or B to C) is only a <strong>half step</strong>, even though both keys are white!',
        piano: { startMidi: 60, octaves: 2, highlights: [64, 65, 71, 72], rootMidi: 64 },
        audio: [
          { label: '♪ E → F (half step)', play: { kind: 'interval', midis: [64, 65] } },
          { label: '♪ B → C (half step)', play: { kind: 'interval', midis: [71, 72] } }
        ]
      },
      {
        title: 'Quick check',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and the note <strong>one whole step (2 keys) above C</strong>.',
          target: [60, 62],
          explain: 'C → D skips C♯, so it is exactly one whole step (2 semitones).'
        }
      }
    ]
  },

  'rm-treble': {
    duration: '3 min',
    slides: [
      {
        title: 'Reading the Treble Staff',
        body: 'The staff has <strong>5 lines and 4 spaces</strong>. Each line or space moves up one white-key letter (C–D–E–F–G–A–B). The treble clef (𝄞) curls around the second line from the bottom, marking it as <strong>G</strong>.',
        staff: { midis: [64, 67, 71, 74, 77], stacked: false },
        audio: [{ label: '♪ Lines: E – G – B – D – F', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } }],
        tip: 'Memory trick — Lines (bottom to top): <strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine.'
      },
      {
        title: 'Spaces spell F – A – C – E',
        body: 'The four spaces sitting between the lines spell a single easy word from bottom to top: <strong>F – A – C – E</strong>. And Middle C (C4) sits on its own little <strong>ledger line</strong> just below the bottom line.',
        staff: { midis: [60, 65, 69, 72, 76], stacked: false },
        audio: [{ label: '♪ Middle C + F A C E', play: { kind: 'scale', midis: [60, 65, 69, 72, 76] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What word do the 4 spaces of the treble clef spell (bottom to top)?',
          options: ['CAFE', 'FACE', 'EGBD', 'BEAD'],
          answer: 1,
          explain: 'From bottom to top, the treble spaces spell F – A – C – E.'
        }
      }
    ]
  },

  'rm-bass-grand': {
    duration: '3 min',
    slides: [
      {
        title: 'The Bass Clef (𝄢) for low notes',
        body: 'The treble clef covers higher melodies, while the <strong>bass clef</strong> covers basslines, cellos, and left-hand piano chords. Its two dots hug the fourth line from the bottom — marking it as <strong>F3</strong>.',
        staff: { midis: [43, 47, 50, 53, 57], stacked: false, clef: 'bass' },
        audio: [{ label: '♪ Bass lines: G – B – D – F – A', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }],
        tip: 'Memory tricks — Lines: <strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways · Spaces: <strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass.'
      },
      {
        title: 'Joining both: The Grand Staff',
        body: 'Piano and full scores link the treble and bass staves together into the <strong>Grand Staff</strong>. <strong>Middle C (C4)</strong> sits neatly on the invisible bridge right between the two staves — one ledger line below treble, or one ledger line above bass!',
        staff: { midis: [48, 55, 60, 64, 67], stacked: true, clef: 'grand' },
        audio: [{ label: '♪ C3 + G3 + C4 + E4 + G4', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which note do the two dots of the bass clef wrap around?',
          options: ['G3', 'F3', 'Middle C (C4)', 'D3'],
          answer: 1,
          explain: 'The bass clef is also called the F clef because its two dots surround the F3 line.'
        }
      }
    ]
  },

  'rm-meters': {
    duration: '2 min',
    slides: [
      {
        title: 'Time signatures count the pulse',
        body: 'A time signature stacks two numbers. The <strong>top number</strong> tells you how many beats fit in one measure. The <strong>bottom number</strong> tells you which note value gets one beat (4 = quarter note, 8 = eighth note).',
        tip: '<strong>4/4</strong> = 1–2–3–4 (pop, rock, hip-hop). <strong>3/4</strong> = 1–2–3 (waltz feel). <strong>6/8</strong> = ONE-two-three, FOUR-two-three (rolling ballad sway).'
      },
      {
        title: 'Strong vs. weak beats',
        body: 'Beat 1 is almost always the strongest anchor. In 4/4, beat 3 gets a gentle secondary accent while beats 2 and 4 are the classic <strong>backbeat</strong> where snares and claps usually land.',
        audio: [
          { label: '♪ 4/4 pulse', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 100 } },
          { label: '♪ 3/4 waltz pulse', play: { kind: 'rhythm', pattern: [3, 1, 1], bpm: 104 } },
          { label: '♪ 6/8 rolling pulse', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 108, subdivision: 2 } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which time signature gives music a classic 1–2–3 waltz sway?',
          options: ['4/4', '3/4', '2/2', '5/4'],
          answer: 1,
          explain: '3/4 groups beats into threes: ONE–two–three, ONE–two–three.'
        }
      }
    ]
  },

  'rm-note-values': {
    duration: '3 min',
    slides: [
      {
        title: 'Splitting time in half',
        body: 'In 4/4 time: a <strong>Whole note</strong> lasts 4 beats, a <strong>Half note</strong> lasts 2 beats, a <strong>Quarter note</strong> lasts 1 beat, an <strong>Eighth note</strong> lasts ½ beat, and a <strong>Sixteenth note</strong> lasts ¼ beat. Every symbol has a matching <strong>rest</strong> for silence.',
        audio: [
          { label: '♪ Quarter pulse (1–2–3–4)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 96 } },
          { label: '♪ Eighth notes (1 & 2 & 3 & 4 &)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 2 } }
        ]
      },
      {
        title: 'Dots & Ties stretch notes',
        body: 'A <strong>dot</strong> placed after a note adds <em>half</em> of its own value (a dotted half = 2 + 1 = <strong>3 beats</strong>). A <strong>tie</strong> glues two notes of the same pitch together so you hold the sound smoothly across beats or bar lines.',
        audio: [{ label: '♪ Dotted rhythm (LONG–short)', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 2, 0, 0, 1], bpm: 108, subdivision: 2 } }],
        tip: 'Practice counting subdivisions aloud (“1 & 2 & 3 & 4 &”) — rhythm research shows vocalizing & tapping locks timing in far faster than reading alone.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In 4/4 time, how many beats does a dotted quarter note last?',
          options: ['1 beat', '1.5 beats', '2 beats', '3 beats'],
          answer: 1,
          explain: 'A quarter note (1) plus half of its value (0.5) equals 1.5 beats.'
        }
      }
    ]
  },

  'rm-syncopation': {
    duration: '3 min',
    slides: [
      {
        title: 'Syncopation: groove on the offbeat',
        body: 'When you accent weak beats or the “<strong>&</strong>” between beats, you create <strong>syncopation</strong>. That tiny surprise pulls your body forward — it’s the secret engine behind funk, reggae, hip-hop, and modern pop.',
        audio: [
          { label: '♪ Straight beats', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 1, 0], bpm: 104, subdivision: 2 } },
          { label: '♪ Syncopated offbeat', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 0, 1, 0, 1], bpm: 104, subdivision: 2 } }
        ]
      },
      {
        title: 'Triplets & Swing feel',
        body: 'A <strong>triplet</strong> fits <strong>3 even notes</strong> into the space of 2 (“tri-pl-et”). <strong>Swing</strong> softens straight eighth notes into a lilting long–short triplet feel: “ONE – (two) – a, TWO – (two) – a”.',
        audio: [{ label: '♪ Triplet pulse (3 per beat)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 84, subdivision: 3 } }],
        tip: 'Try the new <strong>Rhythm</strong> tab inside Ear Training to tap grooves back directly on your phone!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What does syncopation do in a rhythm?',
          options: ['Removes all rests', 'Accents weak beats or offbeats', 'Speeds up the tempo', 'Only uses whole notes'],
          answer: 1,
          explain: 'Syncopation places emphasis where listeners least expect it — on offbeats or weak beats.'
        }
      }
    ]
  },

  'rm-dynamics': {
    duration: '2 min',
    slides: [
      {
        title: 'Dynamics shape emotion',
        body: 'Two identical chords can feel completely different depending on volume. Musicians use Italian markings: <strong>p</strong> (piano, soft), <strong>mf</strong> (mezzo-forte, medium loud), <strong>f</strong> (forte, loud), plus <strong>crescendo</strong> (gradually louder) and <strong>decrescendo</strong> (gradually softer).',
        audio: [
          { label: '♪ Soft (p)', play: { kind: 'chord', midis: [60, 64, 67], velocity: 0.30 } },
          { label: '♪ Loud (f)', play: { kind: 'chord', midis: [60, 64, 67], velocity: 0.94 } },
          { label: '♪ Warm rise (crescendo)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67], crescendo: true } }
        ]
      },
      {
        title: 'Tempo & Articulation',
        body: '<strong>Tempo (BPM)</strong> sets the speed: Adagio (~70), Andante (~90), Allegro (~130). <strong>Articulation</strong> shapes how notes connect: <em>legato</em> (smooth & connected) vs. <em>staccato</em> (short & crisp).',
        tip: 'Great phrasing breathes like speech — lean softly into the tension note and relax slightly on the resolution.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What does “staccato” tell you to do?',
          options: ['Play smoothly connected', 'Play short and detached', 'Play gradually louder', 'Hold notes twice as long'],
          answer: 1,
          explain: 'Staccato notes are clipped short with crisp tiny gaps between them.'
        }
      }
    ]
  },

  'rm-maj-scale': {
    duration: '3 min',
    slides: [
      {
        title: 'The blueprint for every Major scale',
        body: 'Every major scale — no matter which note you start on — follows the exact same step formula: <strong>W – W – H – W – W – W – H</strong>. Starting on C happens to use only white keys!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 71, 72], rootMidi: 60 },
        audio: [{ label: '♪ Play C Major Scale', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }]
      },
      {
        title: 'Scale degrees give notes a job',
        body: 'Musicians number the notes of a scale <strong>1 to 7</strong>. Degree <strong>1 (Tonic)</strong> feels like home. Degree <strong>7 (Leading Tone)</strong> sits one half-step below home and pulls irresistibly back up to 1.',
        staff: { midis: [60, 62, 64, 65, 67, 69, 71, 72], stacked: false },
        audio: [{ label: '♪ Feel 7 pull home to 1 (B → C)', play: { kind: 'interval', midis: [71, 72] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What is the step formula of a Major scale?',
          options: ['W–H–W–W–H–W–W', 'W–W–H–W–W–W–H', 'W–W–W–H–W–W–H', 'H–W–W–H–W–W–W'],
          answer: 1,
          explain: 'W–W–H–W–W–W–H produces the bright major scale from any starting note.'
        }
      }
    ]
  },

  'rm-min-scale': {
    duration: '3 min',
    slides: [
      {
        title: 'Major vs. Natural Minor mood',
        body: 'The natural minor scale uses the formula <strong>W – H – W – W – H – W – W</strong>. Compare it directly against major — lowering degrees <strong>3, 6, and 7</strong> transforms sunny brightness into reflective calm.',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 59, 60, 62, 64, 65, 67, 69], rootMidi: 57 },
        audio: [
          { label: '♪ C Major', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ A Natural Minor', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } }
        ]
      },
      {
        title: 'Relative keys share all the same notes',
        body: 'Notice that <strong>A Natural Minor</strong> uses the exact same white keys as <strong>C Major</strong> — just starting on degree 6 (A)! To find any major key’s relative minor, count down 3 half steps.',
        tip: '<strong>C Major</strong> ⇄ <strong>A minor</strong> · <strong>G Major</strong> ⇄ <strong>E minor</strong> · <strong>F Major</strong> ⇄ <strong>D minor</strong>.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which minor key shares the exact same notes as C Major?',
          options: ['C minor', 'D minor', 'A minor', 'E minor'],
          answer: 2,
          explain: 'A is 3 semitones below C (degree 6), so A minor is the relative minor of C Major.'
        }
      }
    ]
  },

  'rm-pentatonic': {
    duration: '2 min',
    slides: [
      {
        title: 'Five notes that never clash',
        body: 'Take the Major scale and remove degrees <strong>4 and 7</strong> (the two notes involved in tense half-steps). What remains is the <strong>Major Pentatonic (1–2–3–5–6)</strong> — pure, effortless melody used across folk, pop, and classical traditions worldwide.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 67, 69, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major Pentatonic', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } },
          { label: '♪ A Minor Pentatonic', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } }
        ]
      },
      {
        title: 'Minor Pentatonic for blues & rock',
        body: 'The exact same 5 white keys starting on A give you <strong>A Minor Pentatonic (1–♭3–4–5–♭7)</strong> — the go-to soloing vocabulary of blues, rock, and R&B.',
        tip: 'Shortcut: Every black key on the piano forms an instant F♯ Major / D♯ Minor pentatonic scale!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which two degrees are dropped from the Major scale to build Major Pentatonic?',
          options: ['2 and 6', '3 and 5', '4 and 7', '1 and 5'],
          answer: 2,
          explain: 'Dropping 4 and 7 removes the tritone and both half-steps, leaving 5 consonant notes.'
        }
      }
    ]
  },

  'rm-intervals-core': {
    duration: '3 min',
    slides: [
      {
        title: 'Consonance feels at rest',
        body: 'Intervals describe the distance and emotional friction between two pitches. <strong>Octaves, Perfect 5ths, Perfect 4ths, and 3rds/6ths</strong> sound smooth and blended — acoustic waves that reinforce each other cleanly.',
        audio: [
          { label: '♪ Perfect 5th (C–G)', play: { kind: 'interval', midis: [60, 67] } },
          { label: '♪ Major 3rd (C–E)', play: { kind: 'interval', midis: [60, 64] } }
        ]
      },
      {
        title: 'Dissonance drives motion',
        body: '<strong>Minor 2nds (1 semitone), Tritones (6 semitones), and Major 7ths (11 semitones)</strong> buzz with acoustic tension. Music needs dissonance — it creates the urge to move forward toward resolution!',
        audio: [
          { label: '♪ Minor 2nd (C–C♯)', play: { kind: 'interval', midis: [60, 61] } },
          { label: '♪ Tritone (C–F♯)', play: { kind: 'interval', midis: [60, 66] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which interval is considered the most unstable tension split exactly halfway across an octave?',
          options: ['Perfect 5th', 'Major 3rd', 'Tritone (6 semitones)', 'Octave'],
          answer: 2,
          explain: 'The tritone sits 6 semitones from the root — exactly half of the 12-semitone octave.'
        }
      }
    ]
  },

  'rm-maj-min-triad': {
    duration: '3 min',
    slides: [
      {
        title: 'A chord is stacked intervals',
        body: 'Start on any note (the <strong>Root</strong>), skip a letter to add the <strong>3rd</strong>, and skip another letter to add the <strong>5th</strong>. That three-note stack is a <strong>triad</strong>.',
        staff: { midis: [60, 64, 67], stacked: true },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67], rootMidi: 60 },
        audio: [{ label: '♪ Hear C Major (C–E–G)', play: { kind: 'chord', midis: [60, 64, 67] } }]
      },
      {
        title: 'The 3rd decides happy vs. sad',
        body: 'Lower ONLY the middle note (the 3rd) by one half-step — from E to E♭ — and the entire chord shifts from bright <strong>Major</strong> to wistful <strong>Minor</strong>. The outer 5th (C–G) never moves!',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 67], rootMidi: 60 },
        audio: [
          { label: '♪ C Major (1–3–5)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ C Minor (1–♭3–5)', play: { kind: 'chord', midis: [60, 63, 67] } }
        ]
      },
      {
        title: 'Quick check: Build C Minor',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C Minor triad (C – E♭ – G)</strong>.',
          target: [60, 63, 67],
          preferFlats: true,
          explain: 'C (root), E♭ (minor 3rd, 3 semitones up), and G (perfect 5th, 7 semitones up).'
        }
      }
    ]
  },

  'rm-aug-dim': {
    duration: '3 min',
    slides: [
      {
        title: 'Squeezing vs. stretching the 5th',
        body: 'Major & minor keep a steady Perfect 5th. Changing that 5th creates two dramatic colors:<br>• <strong>Diminished (°)</strong>: minor 3rd + minor 3rd (<strong>1–♭3–♭5</strong>) — tight, anxious, pulls inward.<br>• <strong>Augmented (+)</strong>: major 3rd + major 3rd (<strong>1–3–♯5</strong>) — dreamy, floating, expands outward.',
        audio: [
          { label: '♪ C Diminished (C–E♭–G♭)', play: { kind: 'chord', midis: [60, 63, 66] } },
          { label: '♪ C Augmented (C–E–G♯)', play: { kind: 'chord', midis: [60, 64, 68] } }
        ]
      },
      {
        title: 'Quick check: Build C Augmented',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C Augmented triad (C – E – G♯)</strong>.',
          target: [60, 64, 68],
          explain: 'C (0) + E (4 semitones) + G♯ (8 semitones): two equal major 3rds stacked!'
        }
      }
    ]
  },

  'rm-diatonic': {
    duration: '4 min',
    slides: [
      {
        title: 'Every scale creates 7 built-in chords',
        body: 'If you pick a white key in C Major and play every other white key above it (1–3–5), you naturally get a family of 7 chords that <em>all belong together</em> — called <strong>diatonic chords</strong>.',
        audio: [{ label: '♪ Hear I – ii – iii – IV – V – vi – vii°', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } }],
        tip: '<strong>Uppercase = Major</strong> (I, IV, V) · <strong>lowercase = minor</strong> (ii, iii, vi) · <strong>° = diminished</strong> (vii°).'
      },
      {
        title: 'The 3 jobs of chords',
        body: '<strong>Tonic (I, vi, iii)</strong> feels like resting at home. <strong>Subdominant (IV, ii)</strong> drifts away to explore. <strong>Dominant (V, vii°)</strong> builds tension that pulls you strongly back to home!',
        audio: [
          { label: '♪ Home → Away → Tension → Home (I–IV–V–I)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In any Major key, which three Roman numerals are MAJOR chords?',
          options: ['ii, iii, vi', 'I, IV, V', 'I, ii, V', 'iii, IV, vii°'],
          answer: 1,
          explain: 'I, IV, and V are always major; ii, iii, vi are minor; vii° is diminished.'
        }
      }
    ]
  },

  'rm-circle5': {
    duration: '3 min',
    slides: [
      {
        title: 'The map of all 12 keys',
        body: 'Imagine a clock face of keys. Stepping <strong>clockwise by a Perfect 5th</strong> (C → G → D → A → E → B) adds <strong>one sharp (♯)</strong> each time. Stepping <strong>counter-clockwise by a Perfect 4th</strong> (C → F → B♭ → E♭ → A♭) adds <strong>one flat (♭)</strong>.',
        audio: [{ label: '♪ Climb by 5ths (C → G → D → A)', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }],
        tip: 'Neighboring keys on the Circle share <strong>6 out of 7 notes</strong> — which is why moving between I, IV, and V feels effortlessly smooth!'
      },
      {
        title: 'Finding IV and V instantly',
        body: 'Pick ANY key on the clock. Its <strong>V chord</strong> is always one step clockwise; its <strong>IV chord</strong> is one step counter-clockwise. In C: F (left) – C (center) – G (right)!',
        tip: 'Order of sharps: <strong>F C G D A E B</strong> (“Father Charles Goes Down And Ends Battle”). Reverse it for flats.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Moving one step clockwise from C on the Circle of Fifths lands on which key?',
          options: ['F Major (1 flat)', 'G Major (1 sharp)', 'D Major (2 sharps)', 'A minor'],
          answer: 1,
          explain: 'A perfect 5th above C is G, so G Major adds the first sharp (F♯).'
        }
      }
    ]
  },

  'rm-key-sigs': {
    duration: '3 min',
    slides: [
      {
        title: 'Same formula, all 12 keys',
        body: 'A <strong>key signature</strong> places the needed sharps or flats once at the start of the staff so you don’t have to repeat them on every measure. Apply <strong>W–W–H–W–W–W–H</strong> starting on D, and you automatically need <strong>F♯ and C♯</strong>.',
        piano: { startMidi: 60, octaves: 2, highlights: [62, 64, 66, 67, 69, 71, 73, 74], rootMidi: 62 },
        audio: [
          { label: '♪ C Major (0 sharps)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ D Major (F♯, C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } }
        ]
      },
      {
        title: 'Transposition builds real fluency',
        body: 'Learning a chord or melody only in C locks you to white keys. <strong>Transposing</strong> shifts every note by the same number of semitones — the intervals and emotion stay identical!',
        tip: 'Turn on <strong>All 12 Keys</strong> inside Ear Training to practice recognizing intervals and degrees beyond C major.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How many sharps are in the key of D Major?',
          options: ['0 sharps', '1 sharp (F♯)', '2 sharps (F♯, C♯)', '3 sharps (F♯, C♯, G♯)'],
          answer: 2,
          explain: 'C (0) → G (1: F♯) → D (2: F♯, C♯).'
        }
      }
    ]
  },

  'rm-inversions': {
    duration: '3 min',
    slides: [
      {
        title: 'Same chord, different bass note',
        body: 'A triad has 3 notes, so it can sit in 3 positions:<br>• <strong>Root position (I)</strong>: root on bottom (C–E–G)<br>• <strong>1st inversion (I6 / C/E)</strong>: 3rd on bottom (E–G–C)<br>• <strong>2nd inversion (I64 / C/G)</strong>: 5th on bottom (G–C–E)',
        piano: { startMidi: 60, octaves: 2, highlights: [64, 67, 72], rootMidi: 64 },
        audio: [{ label: '♪ Root → 1st → 2nd inversion', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }]
      },
      {
        title: 'Why musicians invert chords',
        body: 'Jumping between root-position chords sounds clunky. Inverting chords lets your hand move minimally and creates smooth, singing bass lines like <strong>C → G/B → Am → F</strong>.',
        audio: [{ label: '♪ Walking bass (C → G/B → Am)', play: { kind: 'progression', chords: [[60, 64, 67], [59, 62, 67], [57, 60, 64]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a C/E chord (first inversion of C Major), which note is played lowest in the bass?',
          options: ['C', 'E', 'G', 'B'],
          answer: 1,
          explain: 'In slash-chord notation, the letter after the slash is the bass note (the 3rd, E).'
        }
      }
    ]
  }
};
