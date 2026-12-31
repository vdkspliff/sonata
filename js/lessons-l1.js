/**
 * Sonata v2.0 — Foundations (L1) Micro-Step Lessons (16 handcrafted lessons: L01–L16)
 * Strict <=40 words/screen, 100% blind functional Check 1, zero concept leaks, zero staff visuals.
 *
 * Phase 1 (Pulse, Space & The 12 Notes — 7 lessons):
 *   L01 rm-pulse, L02 rm-subdivisions, L03 rm-notes, L04 rm-half-whole,
 *   L05 rm-sharps-flats, L06 rm-octaves, L07 rm-dynamics
 *
 * Phase 2 (Intervals, Power & First Scales — 9 lessons):
 *   L08 rm-interval-steps, L09 rm-power-5th, L10 rm-thirds, L11 rm-intervals-core,
 *   L12 rm-min-scale, L13 rm-maj-scale, L14 rm-pentatonic,
 *   L15 rm-triple-compound, L16 rm-half-time
 */

export const LESSONS_L1 = {
  /* =========================================================================
   * PHASE 1 — PULSE, SPACE & THE 12 NOTES
   * ========================================================================= */

  'rm-pulse': {
    duration: '4 min',
    slides: [
      {
        title: 'Feel the floor move',
        body: 'Close your eyes and press play. Notice where your head nods — that steady throb underneath every song is the <strong>pulse</strong>.',
        audio: [
          { label: '♪ Steady 4-count pulse', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 96, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'The 4-count grid',
        body: '<strong>Beat 1 (downbeat)</strong> pulls you home. <strong>Beats 2 &amp; 4 (backbeat)</strong> carry the cracking rock and indie snare snap.',
        audio: [
          { label: '♪ 1 (home) · 2 & 4 (backbeat)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2], bpm: 100, subdivision: 1, groups: [4] } }
        ]
      },
      {
        title: 'Flat clicks vs. living gravity',
        body: 'Same notes, only the weight changed — suddenly the loop breathes like a drummer.',
        compareMode: true,
        audio: [
          { label: 'A: Flat clicks (no home)', play: { kind: 'rhythm', pattern: [1, 1, 1, 1, 1, 1, 1, 1], bpm: 104, subdivision: 1, groups: [4, 4] } },
          { label: 'B: Weighted backbeat (2 & 4)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 104, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'Clap on 2 & 4',
        body: 'Tap along with the loop: count aloud <em>“ONE, two, THREE, four”</em> and clap strictly on <strong>2 and 4</strong>.',
        audio: [
          { label: '♪ Practice loop (clap 2 & 4)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 92, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'Vocalist pocket trick',
        body: 'When a vocal line feels rushed, lean its stressed syllable slightly <em>behind</em> beat 2 or 4 instead of lunging straight at beat 1.',
        tip: 'The backbeat carries forward energy so your voice can relax and glide.'
      },
      {
        title: 'March vs. rock backbeat',
        body: 'Hear how moving the medium accent from <strong>3</strong> to <strong>2 &amp; 4</strong> flips a stiff march into a pocket.',
        compareMode: true,
        audio: [
          { label: 'A: March (1 & 3)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 104, subdivision: 1, groups: [4] } },
          { label: 'B: Rock backbeat (2 & 4)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2], bpm: 104, subdivision: 1, groups: [4] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 98, subdivision: 1, groups: [4, 4] } }
        ],
        quiz: {
          prompt: 'Which beats carry the cracking snare snap?',
          options: ['Beats 1 & 2', 'Beats 1 & 3', 'Beats 2 & 4', 'Beats 3 & 4'],
          answer: 2,
          explain: 'Beats 2 and 4 form the rock and indie backbeat.'
        }
      },
      {
        title: 'Check 2: Home base',
        quiz: {
          prompt: 'Which beat in a 4-count bar resets gravity back to home?',
          options: ['Beat 1 (downbeat)', 'Beat 2', 'Beat 3', 'Beat 4'],
          answer: 0,
          explain: 'Beat 1 is the downbeat that anchors the 1–2–3–4 cycle.'
        }
      }
    ]
  },

  'rm-subdivisions': {
    duration: '4 min',
    slides: [
      {
        title: 'Between the beats',
        body: 'Split each beat in half to turn a stomp into a driving guitar chug: <strong>1 &amp; 2 &amp; 3 &amp; 4 &amp;</strong>.',
        audio: [
          { label: '♪ Straight eighth-note chug', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 112, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Eighths and active rests',
        body: 'Each beat holds two equal halves (<strong>eighths</strong>). Leaving any slot empty creates a <strong>rest</strong> — silence that makes hits punch harder.',
        audio: [
          { label: '♪ Carved pocket with rests', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 0, 1, 2, 0], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Full wall vs. carved pocket',
        body: 'Mute just two tiny slots and the relentless chug suddenly leans and breathes.',
        compareMode: true,
        audio: [
          { label: 'A: Full wall (no gaps)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: Carved pocket (rests)', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 0, 1, 2, 0], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Whisper the rests',
        body: 'Press play and follow the hollow rest slots. Speak every number aloud, and whisper the silent gaps.',
        audio: [
          { label: '♪ Practice pocket @100 BPM', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 0], bpm: 100, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Stop-start alt-rock riff',
        body: 'If a riff feels cluttered, never add another layer — erase one hit and let the empty air punch.',
        audio: [
          { label: '♪ Alt-rock stop-start', play: { kind: 'rhythm', pattern: [3, 1, 0, 2, 0, 0, 3, 0], bpm: 104, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Quarters vs. eighths',
        body: 'One bar holds either <strong>4 quarter beats</strong> or <strong>8 equal eighth slots</strong>.',
        compareMode: true,
        audio: [
          { label: 'A: 4 quarters (1 2 3 4)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 100, subdivision: 1, groups: [4] } },
          { label: 'B: 8 eighths (1&2&3&4&)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 100, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 106, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'What did you hear?',
          options: ['Wall-to-wall hits', 'Pocket with carved rests', 'Steady quarter notes', 'Complete silence'],
          answer: 1,
          explain: 'Empty rest slots carve space between hits to build bounce and punch.'
        }
      },
      {
        title: 'Check 2: Count the grid',
        quiz: {
          prompt: 'How many equal eighth-note slots fill one 4-count bar?',
          options: ['4 slots', '6 slots', '8 slots', '12 slots'],
          answer: 2,
          explain: 'Four main beats split into two halves each equal 8 slots.'
        }
      }
    ]
  },

  'rm-notes': {
    duration: '5 min',
    slides: [
      {
        title: 'Just 12 repeating keys',
        body: 'Every melody you’ve ever hummed borrows from a repeating loop of just <strong>12 pitches</strong>. Watch them climb from C to its twin above.',
        audio: [
          { label: '♪ All 12 keys (C → C)', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } }
        ]
      },
      {
        title: 'Black-key 2s and 3s GPS',
        body: '<strong>C</strong> sits directly left of <strong>2 black keys</strong>. <strong>F</strong> sits left of <strong>3 black keys</strong>. White keys cycle A–G; E–F and B–C touch directly.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 65], rootMidi: 60 }
      },
      {
        title: 'White keys vs. black keys',
        body: 'Hear the bright, familiar white keys against the glassy, floating five black keys.',
        compareMode: true,
        audio: [
          { label: 'A: 7 white keys (C → B)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71] } },
          { label: 'B: 5 black keys', play: { kind: 'scale', midis: [61, 63, 66, 68, 70] } }
        ]
      },
      {
        title: 'Find C without labels',
        guidedTouch: {
          instruction: 'Spot the group of <strong>2 black keys</strong> and tap <strong>C</strong> directly to its left.',
          heldMidis: [],
          targetMidi: 60,
          hideLabels: true,
          onSuccessAudio: { kind: 'scale', midis: [60] },
          successText: 'Locked in — C always sits just left of the 2-black-key pair.'
        }
      },
      {
        title: 'Now find F',
        guidedTouch: {
          instruction: 'Spot the group of <strong>3 black keys</strong> and tap <strong>F</strong> directly to its left.',
          heldMidis: [],
          targetMidi: 65,
          hideLabels: true,
          onSuccessAudio: { kind: 'scale', midis: [65] },
          successText: 'Perfect — F always anchors the left side of the 3-black-key group.'
        }
      },
      {
        title: 'Two octaves at a glance',
        body: 'The exact same 2-and-3 compass repeats across the whole keyboard — C3, F3, C4, F4.',
        piano: { startMidi: 48, endMidi: 72, highlights: [48, 53, 60, 65], rootMidi: 60 },
        audio: [
          { label: '♪ C3 → F3 → C4 → F4', play: { kind: 'scale', midis: [48, 53, 60, 65] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [61, 63, 66, 68, 70] } }
        ],
        quiz: {
          prompt: 'Did that glassy scale use the 5 black keys or all 7 white keys?',
          options: ['5 black keys', '7 white keys', 'Only 2 notes'],
          answer: 0,
          explain: 'The 5 black keys form an open, floating pentatonic shimmer.'
        }
      },
      {
        title: 'Check 2: Landmark hunt',
        pianoQuiz: {
          prompt: 'Without labels, tap both landmarks: <strong>C</strong> (left of 2) and <strong>F</strong> (left of 3).',
          target: [60, 65],
          hideLabels: true,
          explain: 'C sits left of the 2 black keys; F sits left of the 3 black keys.'
        }
      }
    ]
  },

  'rm-half-whole': {
    duration: '4 min',
    slides: [
      {
        title: 'Two distances rule the keys',
        body: 'Treat every single key (white or black) as one stair. Stepping next door feels tight; skipping one key feels open.',
        audio: [
          { label: '♪ 1 stair vs. 2 stairs', play: { kind: 'scale', midis: [60, 61, 60, 62] } }
        ]
      },
      {
        title: 'Half steps (H) & whole steps (W)',
        body: '<strong>Half step (H)</strong> = next adjacent key (1 stair / 1 fret). <strong>Whole step (W)</strong> = skip one key (2 stairs / 2 frets).',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 61, 62], rootMidi: 60 },
        tip: 'DAW / Guitar: 1 half step = 1 semitone / 1 fret; 1 whole step = 2 semitones / 2 frets.'
      },
      {
        title: 'The white-key trap: E → F',
        body: 'With no black key between E and F, walking white-to-white is only a <strong>half step</strong>. A true whole step skips onto the black key.',
        compareMode: true,
        audio: [
          { label: 'A: E → F (half step!)', play: { kind: 'scale', midis: [64, 65], accentMidis: [65] } },
          { label: 'B: E → black key (whole step)', play: { kind: 'scale', midis: [64, 66], accentMidis: [66] } }
        ]
      },
      {
        title: 'Walk one whole step above E',
        guidedTouch: {
          instruction: 'E to F has no black key between them. Tap the key <strong>2 stairs (1 whole step)</strong> above E.',
          heldMidis: [64],
          targetMidi: 66,
          onSuccessAudio: { kind: 'scale', midis: [64, 66] },
          successText: 'Nailed it — skipping F lands one true whole step above E.'
        }
      },
      {
        title: 'Sing the pull',
        body: 'Hum a tight half step and hold it — notice how hard it wants to lean back. A whole step feels calm and conversational.',
        audio: [
          { label: '♪ Tight half-step creep (E → F → E)', play: { kind: 'scale', midis: [64, 65, 64] } }
        ]
      },
      {
        title: 'Creep vs. glide',
        body: 'Hear how half steps create suspense while whole steps open smooth melodies.',
        compareMode: true,
        audio: [
          { label: 'A: Half-step creep', play: { kind: 'scale', midis: [64, 65, 64] } },
          { label: 'B: Whole-step glide', play: { kind: 'scale', midis: [60, 62, 64] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [62, 63], melodic: true } }
        ],
        quiz: {
          prompt: 'Did you hear a <strong>half step (1 stair)</strong> or a <strong>whole step (2 stairs)</strong>?',
          options: ['Half step (1 stair)', 'Whole step (2 stairs)', 'Octave (12 stairs)'],
          answer: 0,
          explain: 'That tight, tense pull spans just one half step (D to E♭/D♯).'
        }
      },
      {
        title: 'Check 2: Build a whole step',
        pianoQuiz: {
          prompt: 'Tap <strong>E</strong> and the key <strong>1 whole step (2 stairs)</strong> above it.',
          target: [64, 66],
          explain: 'E to F is only 1 stair, so 2 stairs lands on the black key F♯.'
        }
      }
    ]
  },

  'rm-sharps-flats': {
    duration: '4 min',
    slides: [
      {
        title: 'Naming keys by direction',
        body: 'Sharps and flats tell you which direction to nudge a note by <strong>one half step</strong> — up or down.',
        audio: [
          { label: '♪ Nudge up, then back home', play: { kind: 'scale', midis: [60, 61, 60] } }
        ]
      },
      {
        title: 'Same key, two names',
        body: '<strong>Sharp (♯)</strong> nudges UP one key (C → C♯). <strong>Flat (♭)</strong> nudges DOWN one key (D → D♭). Both land on the exact same physical key.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 61, 62], accentMidis: [61], rootMidi: 60 }
      },
      {
        title: 'Up as C♯ vs. down as D♭',
        body: 'Listen to the exact same black key approached from below versus from above.',
        compareMode: true,
        audio: [
          { label: 'A: C → C♯ (up 1 half step)', play: { kind: 'scale', midis: [60, 61], accentMidis: [61] } },
          { label: 'B: D → D♭ (down 1 half step)', play: { kind: 'scale', midis: [62, 61], accentMidis: [61], preferFlats: true } }
        ]
      },
      {
        title: 'Build C♯ yourself',
        guidedTouch: {
          instruction: 'C is held. Nudge it <strong>up one half step</strong> to play <strong>C♯</strong>.',
          heldMidis: [60],
          targetMidi: 61,
          onSuccessAudio: { kind: 'scale', midis: [60, 61] },
          successText: 'Up one stair from C lands cleanly on C♯ (also called D♭).'
        }
      },
      {
        title: 'Sharp keys vs. flat keys',
        body: 'You’ll soon see bright keys leaning on sharps (♯) and dark minor keys favoring flats (♭) so every letter stays neat.',
        tip: 'Sharp = right (higher). Flat = left (lower).'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [60, 61], melodic: true } }
        ],
        quiz: {
          prompt: 'Did the second note nudge <strong>UP one key (sharp)</strong> or <strong>DOWN one key (flat)</strong>?',
          options: ['Nudged UP (sharp)', 'Nudged DOWN (flat)', 'Stayed on the same note'],
          answer: 0,
          explain: 'Rising one half step from C nudges up to C♯.'
        }
      },
      {
        title: 'Check 2: Find A♭',
        pianoQuiz: {
          prompt: 'Tap <strong>A♭ / G♯</strong> — the black key one half step below A.',
          target: [68],
          preferFlats: true,
          explain: 'A♭ sits right in the middle of the 3-black-key cluster, one stair left of A.'
        }
      }
    ]
  },

  'rm-octaves': {
    duration: '4 min',
    slides: [
      {
        title: 'Same soul, different altitude',
        body: 'Hit both notes and hear them fuse like one wider voice. That twin sound is an <strong>octave</strong> — 12 half steps apart.',
        audio: [
          { label: '♪ Low C → High C', play: { kind: 'scale', midis: [48, 60] } }
        ]
      },
      {
        title: 'Registers carve song space',
        body: '<strong>Low</strong> brings weight and rumble. <strong>Mid</strong> carries vocals and guitar body. <strong>High</strong> adds air and glassy shimmer.',
        piano: { startMidi: 36, endMidi: 72, highlights: [36, 48, 60], rootMidi: 60 }
      },
      {
        title: 'Low rumble vs. high shimmer',
        body: 'The exact same riff plays a completely different job depending on its octave.',
        compareMode: true,
        audio: [
          { label: 'A: Low rumble', play: { kind: 'scale', midis: [48, 50, 52, 55] } },
          { label: 'B: High glassy shimmer', play: { kind: 'scale', midis: [72, 74, 76, 79] } }
        ]
      },
      {
        title: 'Lock in the twin C',
        guidedTouch: {
          instruction: 'C3 is held. Tap <strong>C4 (12 keys higher)</strong> to fuse both notes into one wide voice.',
          heldMidis: [48],
          targetMidi: 60,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'interval', midis: [48, 60], melodic: false },
          successText: 'Hear how smoothly they lock together? Same note name, one octave up.'
        }
      },
      {
        title: 'Chorus octave-lift hack',
        body: 'Don’t write new notes for a chorus lift — jump your synth or lead guitar up <strong>one octave</strong> while bass drops low.',
        audio: [
          { label: '♪ Three octaves of C blooming', play: { kind: 'chord', midis: [48, 60, 72] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [55, 67], melodic: false } }
        ],
        quiz: {
          prompt: 'What did you hear?',
          options: ['Fused octave (same letter)', 'Clashing adjacent neighbors', 'Silent rest'],
          answer: 0,
          explain: 'G3 and G4 sit 12 semitones apart, blending cleanly as an octave.'
        }
      },
      {
        title: 'Check 2: Spot both C keys',
        pianoQuiz: {
          prompt: 'Tap both <strong>C keys</strong> one octave apart.',
          target: [60, 72],
          gradingMode: 'exactMidi',
          explain: 'Both keys sit directly left of 2 black keys, 12 half steps apart.'
        }
      }
    ]
  },

  'rm-dynamics': {
    duration: '4 min',
    slides: [
      {
        title: 'Volume is drama',
        body: 'Compare a fragile whisper against a slow build rolling toward impact. Those shifts are <strong>dynamics</strong>.',
        audio: [
          { label: '♪ Whispered feel (soft)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], velocity: 0.32 } },
          { label: '♪ Rising swell (crescendo)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72], crescendo: true } }
        ]
      },
      {
        title: 'Soft vs. loud & thin vs. thick',
        body: 'Shape impact with two dials: <strong>volume</strong> (soft to loud, or swelling gradually via <strong>crescendo</strong>) and <strong>texture</strong> (one voice vs. stacked wall).',
        audio: [
          { label: '♪ Stacked thick wall', play: { kind: 'chord', midis: [48, 55, 60, 67], velocity: 0.92 } }
        ]
      },
      {
        title: 'Flat line vs. crescendo swell',
        body: 'Same notes, totally different nervous-system tension when volume climbs.',
        compareMode: true,
        audio: [
          { label: 'A: Flat strength', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69], velocity: 0.72 } },
          { label: 'B: Crescendo swell', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69], crescendo: true } }
        ]
      },
      {
        title: 'Thin whisper vs. thick impact',
        body: 'Hear how dropping density in a verse makes a wide chord feel massive.',
        compareMode: true,
        audio: [
          { label: 'A: Thin single line', play: { kind: 'scale', midis: [64, 67, 69, 71], velocity: 0.38 } },
          { label: 'B: Thick stacked wall', play: { kind: 'chord', midis: [48, 55, 60, 67], velocity: 0.92 } }
        ]
      },
      {
        title: 'Loud-quiet-loud blueprint',
        body: 'Strip verses soft and sparse, swell in the last bar, then slam everything in on beat 1 — the secret behind Pixies, Nirvana, and Deftones.',
        audio: [
          { label: '♪ Pre-chorus rising swell', play: { kind: 'scale', midis: [52, 55, 59, 62, 64, 67, 71], crescendo: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69], crescendo: true } }
        ],
        quiz: {
          prompt: 'What dynamic shape did you just hear?',
          options: ['Flat quiet', 'Flat loud', 'Crescendo swell', 'Sudden drop'],
          answer: 2,
          explain: 'Gradually building from soft to loud is a crescendo swell.'
        }
      },
      {
        title: 'Check 2: Bigger chorus',
        quiz: {
          prompt: 'How do you make a chorus hit harder without turning up the master knob?',
          options: [
            'Play verse and chorus equally loud',
            'Drop the verse softer and thinner first',
            'Remove Beat 1 from the chorus',
            'Use only high notes'
          ],
          answer: 1,
          explain: 'Dynamic and textural contrast makes the loud chorus feel twice as huge.'
        }
      },
      {
        title: 'Fix the flat loop (DAW transfer)',
        audio: [
          { label: '♪ Flat equal-velocity phrase', play: { kind: 'scale', midis: [60, 62, 64, 67, 69] } }
        ],
        quiz: {
          prompt: 'This MIDI line sits flat at 100% velocity before your chorus drop. Which fix makes Beat 1 hit hardest?',
          options: ['Push every note to 127 velocity', 'Dip pre-chorus notes soft, then swell up', 'Duplicate the track at 100% volume'],
          answer: 1,
          explain: 'Pulling energy down right before a section lets the chorus jump out without clipping.'
        }
      }
    ]
  },

  /* =========================================================================
   * PHASE 2 — INTERVALS, POWER & FIRST SCALES
   * ========================================================================= */

  'rm-interval-steps': {
    duration: '4 min',
    slides: [
      {
        title: 'Felt distance between two notes',
        body: 'An <strong>interval</strong> is the felt distance between two pitches — tight and magnetic, or calm and open.',
        audio: [
          { label: '♪ Tight pull (m2) vs. open step (M2)', play: { kind: 'scale', midis: [60, 61, 60, 62] } }
        ]
      },
      {
        title: 'Minor 2nd (m2) vs. Major 2nd (M2)',
        body: '<strong>m2 = 1 half step</strong>: urgent, scraping heavy-riff pull. <strong>M2 = 2 half steps</strong>: smooth, natural storytelling step.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 61, 62], rootMidi: 60 },
        tip: 'DAW / Guitar: m2 = +1 semitone (1 fret); M2 = +2 semitones (2 frets).'
      },
      {
        title: 'Crushed m2 vs. warm M2',
        body: 'Played together, a minor 2nd physically wobbles in the air — pure shoegaze and alt-metal friction.',
        compareMode: true,
        audio: [
          { label: 'A: m2 (razor friction)', play: { kind: 'interval', midis: [60, 61], melodic: false, accentMidis: [61] } },
          { label: 'B: M2 (warm crunch)', play: { kind: 'interval', midis: [60, 62], melodic: false, accentMidis: [62] } }
        ]
      },
      {
        title: 'Feel the buzzing m2 scrape',
        guidedTouch: {
          instruction: 'E is held. Tap <strong>F</strong> directly beside it to hear the tight minor 2nd friction.',
          heldMidis: [64],
          targetMidi: 65,
          onSuccessAudio: { kind: 'interval', midis: [64, 65], melodic: false },
          successText: 'That razor-sharp buzz is the minor 2nd — one half step apart.'
        }
      },
      {
        title: 'Riff creep vs. vocal climb',
        body: 'Drop a half step back to home for menace; climb whole steps for open hooks.',
        compareMode: true,
        audio: [
          { label: 'A: E → F → E (m2 creep)', play: { kind: 'scale', midis: [64, 65, 64] } },
          { label: 'B: C → D → E (M2 climb)', play: { kind: 'scale', midis: [60, 62, 64] } }
        ]
      },
      {
        title: 'Quick ear anchors',
        body: '<strong>m2</strong> opens the <em>Jaws</em> theme. <strong>M2</strong> opens <em>Happy Birthday</em>. Hum either one to check by ear.',
        tip: 'Lock intervals to feelings and melodies, never just numbers.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [62, 63], melodic: true } }
        ],
        quiz: {
          prompt: 'Which interval did you just hear?',
          options: ['Minor 2nd (m2)', 'Major 2nd (M2)', 'Octave', 'Unison (same note)'],
          answer: 0,
          explain: 'D up 1 half step to E♭/D♯ is a tense minor 2nd.'
        }
      },
      {
        title: 'Check 2: Build a Major 2nd',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and the note a <strong>Major 2nd (2 half steps)</strong> above it.',
          target: [60, 62],
          explain: 'C to D skips C♯, creating a smooth Major 2nd.'
        }
      }
    ]
  },

  'rm-power-5th': {
    duration: '5 min',
    slides: [
      {
        title: 'The sound that built heavy music',
        body: 'No sweetness, no sadness — just concrete. Stack a root with its <strong>Perfect 5th</strong> to build a <strong>power chord</strong>.',
        audio: [
          { label: '♪ E5 power chord', play: { kind: 'chord', midis: [52, 59], velocity: 0.9 } }
        ]
      },
      {
        title: '7 half steps up = Perfect 5th',
        body: 'From any root, count <strong>7 half steps</strong> to its Perfect 5th (<strong>1–5</strong>). Add the octave on top (<strong>1–5–8</strong>) for extra weight.',
        piano: { startMidi: 48, endMidi: 65, highlights: [48, 55, 60], rootMidi: 48 },
        tip: 'DAW / Guitar: Perfect 5th = +7 semitones (or 1 string up & 2 frets higher in standard tuning).'
      },
      {
        title: 'Clash vs. locked power',
        body: 'Distortion turns messy notes into mud, but a Perfect 5th locks together cleanly and roars.',
        compareMode: true,
        audio: [
          { label: 'A: Clashing m2 (E + F)', play: { kind: 'interval', midis: [52, 53], melodic: false } },
          { label: 'B: Locked E5 (E + B)', play: { kind: 'chord', midis: [52, 59], velocity: 0.88 } }
        ]
      },
      {
        title: 'Build C5 yourself',
        guidedTouch: {
          instruction: 'C is held. Count <strong>7 keys up</strong> and tap <strong>G</strong> to lock in a C5 power chord.',
          heldMidis: [60],
          targetMidi: 67,
          onSuccessAudio: { kind: 'chord', midis: [60, 67], velocity: 0.9 },
          successText: 'Solid — C + G is the clean, heavy C5 power chord.'
        }
      },
      {
        title: 'Slide the shape, own the riff',
        body: 'Slide that exact 1–5 shape across roots (<strong>E5 → G5 → A5 → D5</strong>). The open chord leaves the mood wide open for your voice.',
        audio: [
          { label: '♪ E5 → G5 → A5 → D5', play: { kind: 'progression', chords: [[40, 47, 52], [43, 50, 55], [45, 52, 57], [50, 57, 62]], beat: 0.72 } }
        ]
      },
      {
        title: 'Heroic ear anchor',
        body: 'Hear the Perfect 5th played one note at a time — the bold opening leap of the <em>Star Wars</em> theme.',
        audio: [
          { label: '♪ Melodic P5 leap (C → G)', play: { kind: 'interval', midis: [48, 55], melodic: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [57, 64], melodic: false } }
        ],
        quiz: {
          prompt: 'Which interval did you just hear?',
          options: ['Locked Perfect 5th (power chord)', 'Clashing minor 2nd', 'Unison'],
          answer: 0,
          explain: 'A + E sits 7 semitones apart — a solid Perfect 5th.'
        }
      },
      {
        title: 'Check 2: Build C5',
        pianoQuiz: {
          prompt: 'Build a <strong>C5 power chord</strong>: tap <strong>C</strong> and its <strong>Perfect 5th (G)</strong>.',
          target: [60, 67],
          explain: 'C + G (7 half steps) builds C5.'
        }
      }
    ]
  },

  'rm-thirds': {
    duration: '5 min',
    slides: [
      {
        title: 'One note paints the mood',
        body: 'Compare these two 2-note intervals from C. One casts a shadow; the other lets sunlight pour in.',
        compareMode: true,
        audio: [
          { label: 'A: Minor 3rd (shadow)', play: { kind: 'interval', midis: [60, 63], melodic: false, accentMidis: [63], preferFlats: true } },
          { label: 'B: Major 3rd (sunlight)', play: { kind: 'interval', midis: [60, 64], melodic: false, accentMidis: [64] } }
        ]
      },
      {
        title: 'Minor 3rd (3) vs. Major 3rd (4)',
        body: '<strong>m3 = 3 half steps</strong> (dark, wistful: C → E♭). <strong>M3 = 4 half steps</strong> (bright, settled: C → E). Just one key apart.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 63, 64], rootMidi: 60, preferFlats: true },
        tip: 'DAW / Guitar: Minor 3rd = +3 semitones (3 frets); Major 3rd = +4 semitones (4 frets).'
      },
      {
        title: 'Same root, opposite light',
        body: 'Hear both 3rds starting from <strong>A</strong> — brooding A→C versus sunlit A→C♯.',
        compareMode: true,
        audio: [
          { label: 'A: A → C (m3)', play: { kind: 'interval', midis: [57, 60], melodic: true, accentMidis: [60] } },
          { label: 'B: A → C♯ (M3)', play: { kind: 'interval', midis: [57, 61], melodic: true, accentMidis: [61] } }
        ]
      },
      {
        title: 'Pull the mood dark',
        guidedTouch: {
          instruction: 'C is held. Tap <strong>E♭</strong> (3 keys above C) to pull the mood dark.',
          heldMidis: [60],
          targetMidi: 63,
          preferFlats: true,
          onSuccessAudio: { kind: 'interval', midis: [60, 63], melodic: false },
          successText: 'That shadowed pull is the minor 3rd (3 half steps).'
        }
      },
      {
        title: 'Vocalist bending m3 → M3',
        body: 'Sing the 3rd over a single held root note to flip an alt-rock hook dark or bright on a dime.',
        audio: [
          { label: '♪ Drone flip: C+E♭ → C+E', play: { kind: 'progression', chords: [[60, 63], [60, 64]] } }
        ]
      },
      {
        title: 'Now open the light',
        guidedTouch: {
          instruction: 'Tap <strong>E</strong> (one half step higher than E♭) to brighten the exact same root.',
          heldMidis: [60],
          targetMidi: 64,
          onSuccessAudio: { kind: 'interval', midis: [60, 64], melodic: false },
          successText: 'One single half step flips dark minor 3rd straight into sunlit Major 3rd.'
        }
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [55, 58], melodic: false } }
        ],
        quiz: {
          prompt: 'Which interval did you just hear?',
          options: ['Minor 3rd (m3)', 'Major 3rd (M3)', 'Major 2nd (M2)', 'Perfect 5th (P5)'],
          answer: 0,
          explain: 'G + B♭ spans 3 semitones — a dark minor 3rd.'
        }
      },
      {
        title: 'Check 2: Build a minor 3rd',
        pianoQuiz: {
          prompt: 'From <strong>C</strong>, tap <strong>C</strong> and its <strong>minor 3rd (E♭)</strong>.',
          target: [60, 63],
          preferFlats: true,
          explain: 'C up 3 half steps lands on E♭.'
        }
      }
    ]
  },

  'rm-intervals-core': {
    duration: '5 min',
    slides: [
      {
        title: 'Peace vs. alarm',
        body: 'Songs ride the pull between <strong>consonance</strong> (rest) and <strong>tension</strong> (unrest). Hear open P4/P5 against the haunted tritone.',
        audio: [
          { label: '♪ P4 & P5 vs. Tritone', play: { kind: 'scale', midis: [60, 65, 60, 67] } },
          { label: '♪ Haunted tritone (C + F♯)', play: { kind: 'interval', midis: [60, 66], melodic: false } }
        ]
      },
      {
        title: 'Your neighboring tension map',
        body: '<strong>P4 (5)</strong> = open anthem · <strong>Tritone / TT (6)</strong> = splits octave in half · <strong>P5 (7)</strong> = ground · <strong>M7 (11)</strong> = dreamy ache.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 65, 66, 67, 71], rootMidi: 60 }
      },
      {
        title: 'Tritone dread vs. P5 ground',
        body: 'Just one key separates the restless tritone from the rock-solid Perfect 5th.',
        compareMode: true,
        audio: [
          { label: 'A: Tritone (6 semitones)', play: { kind: 'interval', midis: [60, 66], melodic: false, accentMidis: [66] } },
          { label: 'B: Perfect 5th (7 semitones)', play: { kind: 'interval', midis: [60, 67], melodic: false, accentMidis: [67] } }
        ]
      },
      {
        title: 'Drop into the tritone',
        guidedTouch: {
          instruction: 'C is held. Tap <strong>F♯</strong> (one key below G) to feel the floor drop into a tritone.',
          heldMidis: [60],
          targetMidi: 66,
          onSuccessAudio: { kind: 'interval', midis: [60, 66], melodic: false },
          successText: 'That uneasy mid-octave split is the tritone (6 half steps).'
        }
      },
      {
        title: 'Shoegaze haze vs. doom drop',
        body: 'Float a glassy <strong>M7</strong> high above a root, or drop a low <strong>TT</strong> between heavy riffs.',
        compareMode: true,
        audio: [
          { label: 'A: Dreamy M7 (C + B)', play: { kind: 'interval', midis: [60, 71], melodic: true } },
          { label: 'B: Doom TT (C + F♯)', play: { kind: 'interval', midis: [48, 54], melodic: true } }
        ]
      },
      {
        title: 'Hear M7 stacked',
        body: 'Just one half step shy of the octave, M7 shimmers with nostalgic tension.',
        audio: [
          { label: '♪ M7 harmonic (C + B)', play: { kind: 'interval', midis: [60, 71], melodic: false } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [62, 68], melodic: false } }
        ],
        quiz: {
          prompt: 'Which interval did you just hear?',
          options: ['Perfect 4th (P4)', 'Tritone (TT)', 'Perfect 5th (P5)', 'Major 7th (M7)'],
          answer: 1,
          explain: 'D + G♯ spans 6 half steps — the unstable tritone.'
        }
      },
      {
        title: 'Check 2: Build the dreamy M7',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and its <strong>Major 7th (B)</strong> — one key below high C.',
          target: [60, 71],
          explain: 'C + B spans 11 half steps.'
        }
      }
    ]
  },

  'rm-min-scale': {
    duration: '5 min',
    slides: [
      {
        title: 'Home in the dark',
        body: 'Sad, brooding, defiant — <strong>Natural Minor</strong> is the home palette of alt-rock, post-punk, and heavy riffs. Start on <strong>A</strong>, all white keys.',
        audio: [
          { label: '♪ A Natural Minor', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } }
        ]
      },
      {
        title: 'W – H – W – W – H – W – W',
        body: 'Degrees: <strong>1 – 2 – ♭3 – 4 – 5 – ♭6 – ♭7</strong>. That early half step (B → C) builds the dark minor 3rd immediately.',
        piano: { startMidi: 57, endMidi: 71, highlights: [57, 59, 60, 62, 64, 65, 67, 69], accentMidis: [60], rootMidi: 57 }
      },
      {
        title: 'A minor vs. E minor',
        body: 'Slide the exact same recipe to <strong>E</strong> (lowest guitar string) and add just one black key: <strong>F♯</strong>.',
        compareMode: true,
        audio: [
          { label: 'A: A minor (0 sharps)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
          { label: 'B: E minor (1 sharp: F♯)', play: { kind: 'scale', midis: [52, 54, 55, 57, 59, 60, 62, 64], accentMidis: [54] } }
        ]
      },
      {
        title: 'Tap minor’s dark signature step',
        guidedTouch: {
          instruction: 'A is held. Tap <strong>C (the ♭3)</strong> to hear A minor’s brooding color.',
          heldMidis: [57],
          targetMidi: 60,
          onSuccessAudio: { kind: 'interval', midis: [57, 60], melodic: false },
          successText: 'That early minor 3rd anchors Natural Minor’s dark weight.'
        }
      },
      {
        title: '10-second post-punk phrase',
        body: 'Keep your thumb on <strong>A</strong>, bounce to <strong>C</strong>, and fall through <strong>G → F → E</strong>.',
        audio: [
          { label: '♪ A–C–G–F–E–A', play: { kind: 'scale', midis: [57, 60, 55, 53, 52, 57] } }
        ]
      },
      {
        title: 'Why E minor needs F♯',
        body: 'E → F is only a half step, so stepping onto <strong>F♯</strong> keeps the opening whole step intact.',
        piano: { startMidi: 52, endMidi: 64, highlights: [52, 54, 55], accentMidis: [54], rootMidi: 52 }
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 68, 70, 72], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Which scale did you just hear?',
          options: ['Natural Minor', 'Major Scale', 'Major Pentatonic', 'Chromatic climb'],
          answer: 0,
          explain: 'C Natural Minor carries the lowered ♭3 (E♭), ♭6 (A♭), and ♭7 (B♭).'
        }
      },
      {
        title: 'Check 2: E minor’s one sharp',
        pianoQuiz: {
          prompt: 'In E minor, tap the root <strong>E</strong> and its <strong>one black key (F♯)</strong>.',
          target: [64, 66],
          explain: 'E to F♯ supplies the opening whole step of E Natural Minor.'
        }
      }
    ]
  },

  'rm-maj-scale': {
    duration: '5 min',
    slides: [
      {
        title: 'Home in the light',
        body: 'Clear skies, open windows, anthemic choruses — <strong>Major</strong> hits like sunlight breaking through storm clouds.',
        audio: [
          { label: '♪ C Major (all white keys)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }
        ]
      },
      {
        title: 'W – W – H – W – W – W – H',
        body: 'Degrees: <strong>1 – 2 – 3 – 4 – 5 – 6 – 7</strong>. The final half step (<strong>7 → 1</strong>) acts like a magnet called the <strong>leading tone</strong>.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 62, 64, 65, 67, 69, 71, 72], accentMidis: [71], rootMidi: 60 }
      },
      {
        title: 'Same 7 keys, opposite worlds',
        body: 'A Minor and C Major share the exact same white keys — only the home note changes.',
        compareMode: true,
        audio: [
          { label: 'A: A Minor (home = A)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
          { label: 'B: C Major (home = C)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }
        ]
      },
      {
        title: 'Snap the magnet home',
        guidedTouch: {
          instruction: 'The scale froze on <strong>B (the leading tone)</strong>. Tap <strong>C</strong> to snap home.',
          heldMidis: [71],
          targetMidi: 72,
          onSuccessAudio: { kind: 'scale', midis: [67, 69, 71, 72] },
          successText: 'That half-step pull from 7 → 1 gives Major its triumphant resolution.'
        }
      },
      {
        title: 'The shoegaze hang on B',
        body: 'Compare stopping floating on <strong>B</strong> versus resolving cleanly home to <strong>C</strong>.',
        compareMode: true,
        audio: [
          { label: 'A: Freeze on B (floating)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71], accentMidis: [71] } },
          { label: 'B: Resolve to C (home)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72], accentMidis: [72] } }
        ]
      },
      {
        title: 'G major preview',
        body: 'Start Major on <strong>G</strong> and notice the leading tone one half step below G is <strong>F♯</strong>.',
        audio: [
          { label: '♪ G Major (leading tone F♯)', play: { kind: 'scale', midis: [67, 69, 71, 72, 74, 76, 78, 79], accentMidis: [78] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } }
        ],
        quiz: {
          prompt: 'Which scale did you just hear?',
          options: ['Major Scale', 'Natural Minor', 'Chromatic climb', 'Octave leap'],
          answer: 0,
          explain: 'D Major carries the bright Major 3rd (F♯) and C♯ → D leading tone.'
        }
      },
      {
        title: 'Check 2: G major’s leading tone',
        pianoQuiz: {
          prompt: 'Tap <strong>G major’s leading tone</strong> — one half step below G.',
          target: [66],
          explain: 'F♯ sits one half step below G and pulls straight home.'
        }
      }
    ]
  },

  'rm-pentatonic': {
    duration: '4 min',
    slides: [
      {
        title: 'Five notes that resist clashing',
        body: 'Cut two notes from a 7-note scale and instantly unlock effortless vocal hooks and guitar solos.',
        audio: [
          { label: '♪ A Minor Pentatonic', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } }
        ]
      },
      {
        title: 'Drop the half-step friction',
        body: '<strong>Minor Pentatonic:</strong> 1 – ♭3 – 4 – 5 – ♭7. <strong>Major Pentatonic:</strong> 1 – 2 – 3 – 5 – 6. Clean open space in every direction.',
        piano: { startMidi: 57, endMidi: 71, highlights: [57, 60, 62, 64, 67, 69], rootMidi: 57 }
      },
      {
        title: 'Moody vs. bright pentatonic',
        body: 'Same five-note simplicity wearing two totally different emotional jackets.',
        compareMode: true,
        audio: [
          { label: 'A: A Minor Pentatonic', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } },
          { label: 'B: C Major Pentatonic', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } }
        ]
      },
      {
        title: 'Jump into the box',
        guidedTouch: {
          instruction: 'A is held. Skip B and tap <strong>C</strong> to open the minor pentatonic shape.',
          heldMidis: [57],
          targetMidi: 60,
          onSuccessAudio: { kind: 'scale', midis: [57, 60, 62, 64, 67] },
          successText: 'Removing B cuts the half-step clash against C — pure vocal freedom.'
        }
      },
      {
        title: 'The 5 black-key hack',
        body: 'All 5 black keys form <strong>G♭/F♯ Major Pentatonic</strong>. Tap them in any order with rests for an instant synth riff.',
        piano: { startMidi: 60, endMidi: 72, highlights: [61, 63, 66, 68, 70], rootMidi: 66 },
        audio: [
          { label: '♪ G♭/F♯ black-key phrase', play: { kind: 'scale', midis: [66, 68, 70, 68, 66, 61, 66] } }
        ]
      },
      {
        title: 'Cutting through fuzz',
        body: 'Short 3-note pentatonic phrases plus a beat of air cut cleanly right through dense shoegaze and rock guitars.',
        tip: 'Leave one beat of silence after every 3-note hook.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [62, 65, 67, 69, 72, 74] } }
        ],
        quiz: {
          prompt: 'Which pentatonic flavor did you just hear?',
          options: ['Minor Pentatonic', 'Major Pentatonic', 'Natural Minor', 'Major Scale'],
          answer: 0,
          explain: 'Listen for the minor 3rd jump (D → F): D Minor Pentatonic (D–F–G–A–C–D).'
        }
      },
      {
        title: 'Check 2: Build A Minor Pentatonic',
        pianoQuiz: {
          prompt: 'Tap the first three notes of <strong>A minor pentatonic</strong>: <strong>A, C, and D</strong>.',
          target: [57, 60, 62],
          explain: 'A – C – D opens the classic minor pentatonic box.'
        }
      }
    ]
  },

  'rm-triple-compound': {
    duration: '4 min',
    slides: [
      {
        title: 'Break out of the 4-count box',
        body: 'Your body stops marching and starts <strong>swaying</strong> like a pendulum when pulses group into threes.',
        audio: [
          { label: '♪ 3-pulse pendulum sway', play: { kind: 'rhythm', pattern: [3, 1, 1, 3, 1, 1], bpm: 108, subdivision: 1, groups: [3, 3] } }
        ]
      },
      {
        title: '3/4 waltz vs. 6/8 rolling sway',
        body: '<strong>3/4</strong> = 3 crisp beats (ONE-two-three). <strong>6/8</strong> = 2 big waves of 3 (ONE-2-3 FOUR-5-6).',
        audio: [
          { label: '♪ 6/8 two-wave sweep', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Same 6 eighths, opposite feel',
        body: 'Watch the grouped bars change between <strong>3 groups of 2</strong> and <strong>2 groups of 3</strong>.',
        compareMode: true,
        audio: [
          { label: 'A: 3/4 (2 + 2 + 2)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2] } },
          { label: 'B: 6/8 (3 + 3)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 102, subdivision: 2, groups: [3, 3] } }
        ]
      },
      {
        title: 'Feel Beat 4 as the second wave',
        body: 'Count <em>“ONE-two-three, FOUR-five-six”</em> along with the grouped visualizer bars.',
        rhythmTap: {
          prompt: 'Tap the two rolling wave accents in 6/8:',
          slots: 6,
          groups: [3, 3],
          labels: ['1', '2', '3', '4', '5', '6'],
          targetIndices: [0, 3],
          explain: 'Accents on 1 & 4 create the two-wave 6/8 sway.'
        },
        audio: [
          { label: '♪ Grouped 6/8 practice @92', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 92, subdivision: 2, groups: [3, 3] } }
        ]
      },
      {
        title: 'Towering slow-burn ballads',
        body: '6/8 creates that huge, swaying wave underneath indie, post-rock, and slow-burn alt-rock choruses.',
        tip: 'If Beat 4 feels like a warm second lift, you’re in 6/8.'
      },
      {
        title: 'Two full bars of 6/8',
        body: 'Lock your shoulders side to side across both full bars.',
        audio: [
          { label: '♪ 2-bar 6/8 sweep', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 90, subdivision: 2, groups: [3, 3, 3, 3] } }
        ],
        quiz: {
          prompt: 'Which feel did you just hear?',
          options: ['3/4 Waltz', '6/8 Sway', '4/4 Straight'],
          answer: 1,
          explain: 'Two rolling waves of three (“ONE-2-3 FOUR-5-6”) define 6/8.'
        }
      },
      {
        title: 'Check 2: Why they differ',
        quiz: {
          prompt: 'Both 3/4 and 6/8 hold 6 eighth notes. Why do they feel different?',
          options: [
            '6/8 plays only half as many beats',
            '3/4 groups them 2+2+2 while 6/8 groups them 3+3',
            '3/4 removes Beat 1',
            '6/8 has no accents'
          ],
          answer: 1,
          explain: 'Accent grouping — 3 groups of 2 vs. 2 groups of 3 — completely flips the sway.'
        }
      }
    ]
  },

  'rm-half-time': {
    duration: '4 min',
    slides: [
      {
        title: 'Same BPM, twice the sludge',
        body: 'Keep the tempo identical and move the snare from 2 &amp; 4 to <strong>beat 3 only</strong>. Instant Deftones <em>Passenger</em> / heavy breakdown weight.',
        audio: [
          { label: '♪ Half-time snare on 3', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'Standard vs. half-time vs. double-time',
        body: 'Standard 4/4 snaps on <strong>2 &amp; 4</strong>. <strong>Half-time</strong> drops to <strong>3 only</strong>. <strong>Double-time</strong> doubles perceived drive without changing chords.',
        audio: [
          { label: '♪ Double-time drive @120', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1, 3, 1, 2, 1, 3, 1, 2, 1], bpm: 120, subdivision: 2, groups: [4, 4, 4, 4] } }
        ],
        tip: 'Think of Violent Vira’s <em>I Don’t Care</em> shifting between heavy pocket and driving urgency.'
      },
      {
        title: 'Standard 4/4 vs. half-time drop',
        body: 'Exact same 120 BPM — hear the floor suddenly open into slow motion.',
        compareMode: true,
        audio: [
          { label: 'A: Standard 4/4 (snare 2 & 4)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 120, subdivision: 1, groups: [4, 4] } },
          { label: 'B: Half-time (snare 3 only)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'Hear the live breakdown switch',
        body: 'Two bars of standard drive slam straight into two bars of half-time weight on Bar 3.',
        rhythmTap: {
          prompt: 'Tap the single beat where the half-time snare drops:',
          slots: 4,
          groups: [4],
          labels: ['1', '2', '3', '4'],
          targetIndices: [2],
          explain: 'Dropping the snare to beat 3 cuts the perceived backbeat speed in half.'
        },
        audio: [
          { label: '♪ 4-bar transition @120', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2, 3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4, 4, 4] } }
        ]
      },
      {
        title: 'Bridge & breakdown move',
        body: 'Keep your guitar riff moving at the exact same speed while dropping the drums into half-time for massive contrast.',
        tip: 'Zero tempo automation required.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4] } }
        ],
        quiz: {
          prompt: 'Which feel did you just hear?',
          options: ['Standard 4/4 backbeat', 'Half-time drop', '3/4 waltz', '6/8 sway'],
          answer: 1,
          explain: 'Snare hitting once on beat 3 cuts the perceived backbeat speed in half.'
        }
      },
      {
        title: 'Check 2: Heavy breakdown trick',
        quiz: {
          prompt: 'How do you make a breakdown feel twice as heavy at the exact same BPM?',
          options: [
            'Drop the main snare hit to beat 3 only',
            'Add more notes on every sixteenth',
            'Remove beat 1 entirely',
            'Play everything an octave higher'
          ],
          answer: 0,
          explain: 'Half-time puts the snare on beat 3, creating massive open space and sludge weight.'
        }
      }
    ]
  },

  'rm-sixths-m7': {
    duration: '4 min',
    slides: [
      {
        title: 'Wide, singing leaps',
        body: 'Beyond the 5th lie the emotional melody leaps: <strong>m6</strong> (8), <strong>M6</strong> (9), and <strong>m7</strong> (10 semitones).',
        audio: [
          { label: '♪ m6 (C → A♭)', play: { kind: 'interval', midis: [60, 68], preferFlats: true } },
          { label: '♪ M6 (C → A)', play: { kind: 'interval', midis: [60, 69] } },
          { label: '♪ m7 (C → B♭)', play: { kind: 'interval', midis: [60, 70], preferFlats: true } }
        ]
      },
      {
        title: 'Three interval anchors',
        body: '<strong>m6</strong> (8) longs cinematically; <strong>M6</strong> (9) feels sweet and nostalgic; <strong>m7</strong> (10) opens bluesy and soulful.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 68, 69, 70], rootMidi: 60, preferFlats: true },
        tip: 'Note: M6 shares the same piano key as 𝄫7 inside diminished 7th chords.'
      },
      {
        title: 'Longing m6 vs. nostalgic M6',
        body: 'One single half step turns dramatic yearning into warm, soaring melody.',
        compareMode: true,
        audio: [
          { label: 'A: Minor 6th (C → A♭)', play: { kind: 'interval', midis: [60, 68], preferFlats: true } },
          { label: 'B: Major 6th (C → A)', play: { kind: 'interval', midis: [60, 69] } }
        ]
      },
      {
        title: 'Reach up to a Major 6th',
        guidedTouch: {
          instruction: 'C4 is held. Tap <strong>A4</strong> (9 semitones up) to hear the sweet Major 6th.',
          heldMidis: [60],
          targetMidi: 69,
          onSuccessAudio: { kind: 'interval', midis: [60, 69] },
          successText: 'That open, nostalgic leap is the Major 6th — same key as B𝄫 in C°7.'
        }
      },
      {
        title: 'Soulful minor 7th (m7)',
        body: 'Two half steps shy of the octave, <strong>m7</strong> softens the edge of M7 into relaxed warmth.',
        audio: [
          { label: '♪ Minor 7th (C → B♭)', play: { kind: 'interval', midis: [60, 70], preferFlats: true } }
        ]
      },
      {
        title: '6ths inside real chords',
        body: 'Hear how m6 colors bittersweet minor progressions while m7 crowns velvety 7th chords.',
        audio: [
          { label: '♪ C → Fm → C7 → F', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 56, 60, 65], [48, 58, 64, 67], [53, 57, 60, 65]], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'interval', midis: [60, 69] } }
        ],
        quiz: {
          prompt: 'Which wide interval did you just hear?',
          options: ['Minor 6th (8 st)', 'Major 6th (9 st)', 'Minor 7th (10 st)', 'Octave (12 st)'],
          answer: 1,
          explain: 'C → A spans 9 semitones — the bright, soaring Major 6th.'
        }
      },
      {
        title: 'Check 2: Build Minor 7th (m7)',
        pianoQuiz: {
          prompt: 'Tap <strong>C4 – B♭4</strong> (10 semitones) to build a Minor 7th.',
          target: [60, 70],
          preferFlats: true,
          explain: 'B♭ sits two half steps below C5, giving m7 its relaxed bluesy pull.'
        }
      }
    ]
  },

  'rm-sixteenths': {
    duration: '4 min',
    slides: [
      {
        title: 'Split every beat into four',
        body: '<strong>16th notes</strong> slice each quarter beat into four equal slots: <strong>1 e &amp; a</strong> — 16 slots per 4/4 bar.',
        audio: [
          { label: '♪ Straight 16th pulse', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1, 3, 1, 1, 1, 2, 1, 1, 1], bpm: 92, subdivision: 4, groups: [4, 4, 4, 4] } }
        ]
      },
      {
        title: 'Why 16ths unlock real DAW pockets',
        body: 'Hi-hat rolls, funk basslines, and true <strong>ghost snares</strong> live on the “e” and “a” slots between eighth notes.',
        tip: 'Count “1-e-&-a, 2-e-&-a, 3-e-&-a, 4-e-&-a” out loud.'
      },
      {
        title: 'Straight 8ths vs. 16th ghost groove',
        body: 'Adding subtle ghost hits on the “a” slots launches the beat smoothly into the next downbeat.',
        compareMode: true,
        audio: [
          { label: 'A: Plain 8ths (no ghost notes)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 1, 0, 3, 0, 1, 0, 2, 0, 1, 0], bpm: 92, subdivision: 4, groups: [4, 4, 4, 4] } },
          { label: 'B: 16th ghost groove (“a” pickups)', play: { kind: 'rhythm', pattern: [3, 0, { voice: 'hat', vel: 0.45 }, 0, { voice: 'snare', vel: 0.84, offsetMs: 6 }, 0, 0, { voice: 'snare', vel: 0.32 }, 3, 0, { voice: 'hat', vel: 0.45 }, 0, { voice: 'snare', vel: 0.84, offsetMs: 6 }, 0, 0, { voice: 'snare', vel: 0.34 }], bpm: 92, subdivision: 4, groups: [4, 4, 4, 4], swing: 0.54 } }
        ]
      },
      {
        title: 'Tap a 16th-note ghost pocket',
        body: 'Place main kicks on <strong>1</strong> &amp; <strong>3</strong>, snares on <strong>2</strong> &amp; <strong>4</strong>, and ghost pickups on <strong>a of 2</strong> &amp; <strong>a of 4</strong>.',
        rhythmTap: {
          slots: 16,
          groups: [4, 4, 4, 4],
          labels: ['1', 'e', '&', 'a', '2', 'e', '&', 'a', '3', 'e', '&', 'a', '4', 'e', '&', 'a'],
          targetIndices: [0, 4, 7, 8, 12, 15],
          prompt: 'Tap <strong>1</strong>, <strong>2</strong>, <strong>a of 2</strong>, <strong>3</strong>, <strong>4</strong>, and <strong>a of 4</strong>.'
        }
      },
      {
        title: 'Anticipated bass & funk skips',
        body: 'Drop a kick or bass note onto <strong>“a” of 4</strong> right before beat 1 to pull the entire track forward.',
        audio: [
          { label: '♪ Funky 16th kick anticipation', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 2, 0, 1, 0, 3, 0, 1, 0, 2, 0, 0, 1], bpm: 96, subdivision: 4, groups: [4, 4, 4, 4] } }
        ]
      },
      {
        title: 'Keep ghost hits quiet',
        body: 'In your piano roll, pull ghost snare velocity down to <strong>25–45%</strong> so they glue the pocket without stealing the backbeat.',
        tip: 'Soft ghost notes make simple grooves feel pro immediately.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1, 3, 0, 1, 1, 2, 0, 1, 1], bpm: 92, subdivision: 4, groups: [4, 4, 4, 4] } }
        ],
        quiz: {
          prompt: 'Which subdivision grid powers this brisk chattering hi-hat pocket?',
          options: ['Half notes (2 slots)', 'Quarter notes (4 slots)', 'Eighth notes (8 slots)', 'Sixteenth notes (16 slots)'],
          answer: 3,
          explain: 'Four subdivisions per beat across four beats gives a 16-slot sixteenth-note grid.'
        }
      },
      {
        title: 'Check 2: Counting 16th slots',
        quiz: {
          prompt: 'How do you count the four equal 16th slots inside a single beat?',
          options: ['1 – & – 2 – &', '1 – e – & – a', '1 – trip – let', '1 – 2 – 3'],
          answer: 1,
          explain: '“1 e & a” divides one quarter beat cleanly into four equal sixteenth slots.'
        }
      }
    ]
  },

  'rm-swing-triplets': {
    duration: '4 min',
    slides: [
      {
        title: 'Bend the straight grid',
        body: '<strong>Swing</strong> delays every off-beat slightly toward the next beat, turning stiff marches into head-nodding bounce.',
        audio: [
          { label: '♪ Triplet shuffle feel', play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 0, 1, 3, 0, 1, 2, 0, 1], bpm: 98, subdivision: 3, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Triplets (3 per beat)',
        body: 'A triplet divides one beat into <strong>three equal slots</strong> (<em>1-trip-let</em>). Skipping the middle slot creates classic <strong>swing / shuffle</strong>.',
        tip: 'In your DAW piano roll, switch snap to 1/8T or 1/16T for true triplet bounce.'
      },
      {
        title: 'Straight 8ths vs. triplet shuffle',
        body: 'Hear the exact same beat transform from stiff equality into relaxed blues/lo-fi sway.',
        compareMode: true,
        audio: [
          { label: 'A: Straight 8ths (50% even)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1], bpm: 98, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: Swung shuffle (~66% triplet)', play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 0, 1, 3, 0, 1, 2, 0, 1], bpm: 98, subdivision: 3, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Skip the middle triplet slot',
        body: 'Tap the <strong>long–short</strong> shuffle hits: beat 1, “let” of 1, beat 2, and “let” of 2.',
        rhythmTap: {
          slots: 6,
          groups: [3, 3],
          labels: ['1', 'trip', 'let', '2', 'trip', 'let'],
          targetIndices: [0, 2, 3, 5],
          prompt: 'Tap <strong>1</strong>, <strong>let</strong>, <strong>2</strong>, and <strong>let</strong> to lock the swung shuffle.'
        }
      },
      {
        title: 'DAW swing percentages (54%–66%)',
        body: '<strong>50%</strong> is perfectly straight. <strong>54–58%</strong> gives subtle boom-bap/house pocket; <strong>66%</strong> locks into full triplet shuffle.',
        audio: [
          { label: '♪ Subtle 57% pocket swing', play: { kind: 'rhythm', pattern: [3, { voice: 'hat', vel: 0.42 }, { voice: 'snare', vel: 0.82, offsetMs: 6 }, { voice: 'hat', vel: 0.44 }, 3, { voice: 'hat', vel: 0.42 }, { voice: 'snare', vel: 0.82, offsetMs: 6 }, { voice: 'hat', vel: 0.44 }], bpm: 98, subdivision: 2, groups: [2, 2, 2, 2], swing: 0.57 } }
        ],
        tip: 'Apply swing to hi-hats and chords while leaving heavy kicks straight if you want drag.'
      },
      {
        title: 'Flowing triplet fills',
        body: 'Filling all three triplet slots on snares or hats creates rushing momentum right before beat 1.',
        audio: [
          { label: '♪ Full triplet roll (3-3-3-3)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 100, subdivision: 3, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 0, 1, 3, 0, 1, 2, 0, 1], bpm: 98, subdivision: 3, groups: [3, 3, 3, 3] } }
        ],
        quiz: {
          prompt: 'Which feel did you just hear?',
          options: ['Straight 4/4 pulse', 'Swung triplet shuffle', '5/4 odd meter', 'Double-time punk beat'],
          answer: 1,
          explain: 'Skipping the middle slot of each triplet creates the long–short shuffle lilt.'
        }
      },
      {
        title: 'Check 2: DAW swing sweet spot',
        quiz: {
          prompt: 'Which swing percentage gives a classic subtle boom-bap or house pocket?',
          options: ['50% (completely straight)', '54–58% (subtle bounce)', '100% (all notes stacked)', '0% (off)'],
          answer: 1,
          explain: '54–58% nudges off-beats gently without flipping into a full 66% triplet shuffle.'
        }
      },
      {
        title: 'Fix the stiff loop (DAW transfer)',
        audio: [
          { label: '♪ Stiff 4-bar march', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1], bpm: 98, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'Your lo-fi loop feels stiff in the piano roll. Which quick edit turns it into a head-nodding pocket?',
          options: ['Add 54–58% swing & soften off-beat velocities', 'Boost kick velocity to 127 on every hit', 'Snap everything tighter to 50% straight'],
          answer: 0,
          explain: 'Light swing plus softer off-beats adds human bounce instantly without rewriting notes.'
        }
      }
    ]
  }
};
