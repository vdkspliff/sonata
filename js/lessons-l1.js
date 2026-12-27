/**
 * Sonata — Foundations (L1) Interactive Lessons (18 handcrafted lessons)
 * Conservatory-level explanations written ear-first, with side-by-side audio,
 * visual piano/staff examples, practical keyboard drills, and active recall.
 */

export const LESSONS_L1 = {
  /* =========================================================================
   * MODULE 1 — PITCH & NOTATION (l1-pitch)
   * ========================================================================= */

  'rm-notes': {
    duration: '5 min',
    slides: [
      {
        title: 'Listen: 12 pitches build all of music',
        body: 'Before reading a single symbol, let your ears notice how small our musical alphabet really is. From a Beethoven symphony to a modern pop hook, Western music uses just <strong>12 distinct pitches</strong> that repeat higher and lower across the keyboard.<br><br>Play the sound below and count the steps as you climb from low C to high C — every key, white and black, is one equal step apart.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 65, 67, 69, 71], rootMidi: 60 },
        audio: [
          { label: '♪ Hear all 12 chromatic notes (C → C)', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } }
        ],
        tip: '<strong>Keyboard landmark:</strong> Find any group of <em>2 black keys</em> — the white key immediately to its left is always <strong>C</strong>. Left of any group of <em>3 black keys</em> is always <strong>F</strong>.'
      },
      {
        title: 'The 7 letters & the 5 black keys',
        body: 'The white keys carry the first seven letters of the alphabet: <strong>A – B – C – D – E – F – G</strong>, then loop back to A. The 5 black keys sit in alternating groups of <strong>2 and 3</strong>, acting as the stepping-stones between certain white keys.<br><br>Look closely at where the black keys are <em>missing</em>: there is no black key between <strong>E–F</strong> or between <strong>B–C</strong>. That asymmetrical pattern is your visual compass — without it, a piano would look like an unreadable row of identical teeth.',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 63, 66, 68, 70], rootMidi: 60 },
        audio: [
          { label: '♪ Only the 5 black keys', play: { kind: 'scale', midis: [61, 63, 66, 68, 70] } },
          { label: '♪ Only the 7 white keys (C → B)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71] } }
        ]
      },
      {
        title: 'Sharps (♯), Flats (♭) & Enharmonics',
        body: 'Every black key has two legal names depending on the direction you moved to reach it:<br>• <strong>Sharp (♯)</strong> raises a note by one key (C → <strong>C♯</strong>).<br>• <strong>Flat (♭)</strong> lowers a note by one key (D → <strong>D♭</strong>).<br><br>Two names for the exact same sounding pitch are called <strong>enharmonic equivalents</strong>. Compare C, C♯/D♭, and D by ear — notice how the black key sits cleanly between them.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ C', play: { kind: 'degree', rootMidi: 60, semitones: 0 } },
          { label: '♪ C♯ / D♭ (same key)', play: { kind: 'degree', rootMidi: 60, semitones: 1 } },
          { label: '♪ D', play: { kind: 'degree', rootMidi: 60, semitones: 2 } }
        ]
      },
      {
        title: 'Octaves: double the frequency, same name',
        body: 'When you climb all 12 keys, you land back on the same letter an <strong>octave</strong> higher. Acoustically, an octave <em>doubles the vibration frequency</em> (for example, A4 = 440 Hz and A5 = 880 Hz), which is why our brains perceive both pitches as the same note family.<br><br><strong>Practice drill:</strong> Close your eyes, touch any group of 2 black keys, play C, and then sing it. Find every C on your keyboard from lowest to highest.<br><br><strong>Common trap:</strong> Assuming “sharps are always black keys.” Not quite! E♯ sounds identical to F, and C♭ sounds identical to B — a sharp or flat simply means <em>one key up or down</em>.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 72], rootMidi: 60 },
        staff: { midis: [60, 72], stacked: false },
        audio: [
          { label: '♪ C4 → C5 melodic', play: { kind: 'interval', midis: [60, 72], melodic: true } },
          { label: '♪ C4 + C5 together (octave)', play: { kind: 'interval', midis: [60, 72], melodic: false } }
        ],
        tip: 'Notice how C4 and C5 blend almost like a single richer voice when played together. That seamless fusion is called <strong>octave equivalence</strong>.'
      },
      {
        title: 'Check 1: Keyboard geography',
        quiz: {
          prompt: 'Which two white-key pairs have NO black key sitting between them?',
          options: ['C–D and F–G', 'E–F and B–C', 'D–E and A–B', 'G–A and B–C'],
          answer: 1,
          explain: 'Exactly right! E–F and B–C are natural adjacent keys with no black key between them, which gives the piano its repeating groups of 2 and 3 black keys.'
        }
      },
      {
        title: 'Check 2: Enharmonic spelling',
        pianoQuiz: {
          prompt: 'Find and tap the black key that is called both <strong>G♯</strong> and <strong>A♭</strong>.',
          target: [68],
          preferFlats: true,
          explain: 'A♭ / G♯ sits right between G (67) and A (69) — the middle black key inside any group of three.'
        }
      }
    ]
  },

  'rm-half-whole': {
    duration: '4 min',
    slides: [
      {
        title: 'Listen to the smallest step in Western music',
        body: 'Imagine the keyboard as a staircase where <em>every single key</em> — white or black — counts as one stair. Stepping to the very next key (with zero keys skipped) is a <strong>half step (H / 1 semitone)</strong>. Skipping exactly one key gives you a <strong>whole step (W / 2 semitones)</strong>.<br><br>Play both examples and feel the difference: the half step leans tightly with tension, while the whole step feels open and conversational.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ Half step: C → C♯ (tight)', play: { kind: 'interval', midis: [60, 61], melodic: true } },
          { label: '♪ Whole step: C → D (open)', play: { kind: 'interval', midis: [60, 62], melodic: true } }
        ],
        tip: '<strong>Ear cue:</strong> The first two notes of the <em>Jaws</em> theme are a half step. The first two notes of <em>Happy Birthday</em> are a whole step.'
      },
      {
        title: 'Counting semitones without guessing',
        body: 'To measure any distance accurately, count <em>moves</em> from your starting key — never count the key you are already standing on.<br>• <strong>Half step = 1 move</strong> (e.g., D → D♯, or F → E going down).<br>• <strong>Whole step = 2 moves</strong> (e.g., E → F♯, or B♭ → C).<br><br>Because black keys aren’t everywhere, a whole step can look like white-to-white (C → D), black-to-black (F♯ → G♯), white-to-black (E → F♯), or black-to-white (B♭ → C).',
        piano: { startMidi: 60, octaves: 1, highlights: [64, 66, 70, 72], rootMidi: 64 },
        audio: [
          { label: '♪ E → F♯ (whole step)', play: { kind: 'interval', midis: [64, 66], melodic: true } },
          { label: '♪ B♭ → C (whole step)', play: { kind: 'interval', midis: [70, 72], melodic: true } }
        ]
      },
      {
        title: 'The two “natural” white-key half steps',
        body: 'Because there is no black key between <strong>E–F</strong> or <strong>B–C</strong>, stepping directly from E to F or from B to C is only a <strong>half step</strong> — even though both keys are white!<br><br>Watch those two pairs glow across two octaves below, and compare how tightly they resolve when played side by side.',
        piano: { startMidi: 60, octaves: 2, highlights: [64, 65, 71, 72], rootMidi: 64 },
        staff: { midis: [64, 65, 71, 72], stacked: false },
        audio: [
          { label: '♪ E → F (natural half step)', play: { kind: 'interval', midis: [64, 65], melodic: true } },
          { label: '♪ B → C (natural half step)', play: { kind: 'interval', midis: [71, 72], melodic: true } }
        ]
      },
      {
        title: 'At the keyboard & common traps',
        body: '<strong>Practice drill:</strong> Pick any white key and alternate playing a whole step up, then a half step up, naming the destination note aloud every time (e.g., “E up a half step is F; E up a whole step is F♯”).<br><br><strong>Common trap:</strong> Assuming “whole step from E is F” because both are adjacent white keys. Always check the black-key row near the back of the keyboard — E to F has nothing between them, so you <em>must</em> step to F♯ for a whole step.',
        audio: [
          { label: '♪ Compare: E → F (H) then E → F♯ (W)', play: { kind: 'scale', midis: [64, 65, 64, 66] } },
          { label: '♪ Whole-tone ladder (C–D–E–F♯–G♯)', play: { kind: 'scale', midis: [60, 62, 64, 66, 68] } }
        ],
        tip: 'Scales, chords, and intervals are all built from half and whole steps. Mastering this one ruler unlocks every single lesson that follows.'
      },
      {
        title: 'Check 1: Whole step from C',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and the note <strong>one whole step (2 semitones) above C</strong>.',
          target: [60, 62],
          explain: 'C → D skips C♯, so it moves exactly 2 semitones (one whole step).'
        }
      },
      {
        title: 'Check 2: Watch the missing black key',
        quiz: {
          prompt: 'Which note is exactly <strong>one whole step above E</strong>?',
          options: ['F', 'F♯', 'G', 'E♭'],
          answer: 1,
          explain: 'Because E → F is already a half step (1 semitone), you need one more half step to reach F♯ (2 semitones total).'
        }
      }
    ]
  },

  'rm-treble': {
    duration: '5 min',
    slides: [
      {
        title: 'A musical map for higher melodies',
        body: 'The <strong>staff</strong> is simply a vertical ruler made of <strong>5 horizontal lines and 4 spaces</strong>. As a notehead climbs from a line to the next space to the next line, the pitch moves up one white-key letter.<br><br>At the far left sits the <strong>treble clef (𝄞)</strong> — also called the <em>G clef</em> because its big spiral wraps squarely around the <strong>second line from the bottom</strong>, locking it as <strong>G4</strong>.',
        staff: { midis: [64, 67, 71, 74, 77], stacked: false },
        audio: [
          { label: '♪ Treble lines: E4 – G4 – B4 – D5 – F5', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } }
        ],
        tip: 'Lines (bottom to top): <strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine. Always count lines from the <em>bottom up</em>.'
      },
      {
        title: 'Spaces spell F – A – C – E',
        body: 'Sitting snugly between those five lines are four spaces that spell one effortless word from bottom to top: <strong>F – A – C – E</strong> (F4, A4, C5, E5).<br><br>And what happens when a melody dips below the bottom E4 line? Musicians draw tiny floating shelves called <strong>ledger lines</strong>. One ledger line below the treble staff gives you the most famous landmark in music: <strong>Middle C (C4)</strong>.',
        staff: { midis: [60, 62, 65, 69, 72, 76], stacked: false },
        audio: [
          { label: '♪ Middle C, D4, then F – A – C – E', play: { kind: 'scale', midis: [60, 62, 65, 69, 72, 76] } }
        ]
      },
      {
        title: 'Hearing steps vs. skips on the staff',
        body: 'Fluent sight-readers don’t spell every single note from scratch — they read <strong>shape and distance</strong>:<br>• <strong>Step (line → space or space → line)</strong>: adjacent letter, like G4 → A4.<br>• <strong>Skip (line → line or space → space)</strong>: jumps one letter, like E4 → G4.<br><br>Listen to both patterns side by side so your eyes immediately translate staff spacing into sound.',
        staff: { midis: [64, 65, 67, 69, 71], stacked: false },
        audio: [
          { label: '♪ Stepwise (C–D–E–F–G)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67] } },
          { label: '♪ Skipping by 3rds (E–G–B)', play: { kind: 'chord', midis: [64, 67, 71] } }
        ]
      },
      {
        title: 'Guide-note reading & beginner traps',
        body: '<strong>Practice drill:</strong> Memorize just three visual anchors — <strong>Middle C (C4)</strong> on its ledger line, <strong>Treble G (G4)</strong> on line 2, and <strong>Treble C (C5)</strong> in space 3. Every other note is only 1 or 2 steps away from an anchor!<br><br><strong>Common trap:</strong> Counting lines from the top down. Both lines and spaces are <em>always</em> numbered from the bottom up (line 1 = E4, line 5 = F5).',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 67, 72], rootMidi: 60 },
        audio: [
          { label: '♪ Three treble anchors: C4 – G4 – C5', play: { kind: 'scale', midis: [60, 67, 72] } }
        ],
        tip: 'Notice D4 hangs right beneath line 1 (E4) with no ledger line needed — it sits in the “under-space” connecting Middle C up to E4.'
      },
      {
        title: 'Check 1: Treble spaces',
        quiz: {
          prompt: 'From bottom to top, what word do the 4 spaces of the treble staff spell?',
          options: ['CAFE', 'FACE', 'EGBD', 'BEAD'],
          answer: 1,
          explain: 'The four treble spaces spell F – A – C – E from bottom to top (F4, A4, C5, E5).'
        }
      },
      {
        title: 'Check 2: Find the clef anchor',
        quiz: {
          prompt: 'Which note sits on the <strong>second line from the bottom</strong> — the exact line wrapped by the treble clef spiral?',
          options: ['E4', 'F4', 'G4', 'B4'],
          answer: 2,
          explain: 'That is why the treble clef is also called the G clef: its curl centers around G4 on line 2.'
        }
      }
    ]
  },

  'rm-bass-grand': {
    duration: '5 min',
    slides: [
      {
        title: 'The Bass Clef (𝄢) opens the low register',
        body: 'If you tried to write a cello line or left-hand piano accompaniment in treble clef, you’d drown in tiny ledger lines. The <strong>bass clef (𝄢)</strong> shifts the staff down into the warm, resonant low register.<br><br>It is also called the <em>F clef</em> because its two dots hug the <strong>fourth line from the bottom</strong>, anchoring it as <strong>F3</strong>.',
        staff: { midis: [43, 47, 50, 53, 57], stacked: false, clef: 'bass' },
        audio: [
          { label: '♪ Bass lines: G2 – B2 – D3 – F3 – A3', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }
        ],
        tip: 'Lines (bottom to top): <strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways · Spaces: <strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass.'
      },
      {
        title: 'Bass spaces: A – C – E – G',
        body: 'The four spaces of the bass clef are <strong>A2 – C3 – E3 – G3</strong>. Notice how <strong>Bass C (C3)</strong> sits cleanly in space 2 — it mirrors how Treble C (C5) sits in space 3 from the bottom (or space 2 from the top)!<br><br>Hear how rich and grounded those low spaces sound compared with the brighter treble clef.',
        staff: { midis: [45, 48, 52, 55], stacked: false, clef: 'bass' },
        audio: [
          { label: '♪ Bass spaces: A2 – C3 – E3 – G3', play: { kind: 'scale', midis: [45, 48, 52, 55] } },
          { label: '♪ Compare: Treble spaces (F4–A4–C5–E5)', play: { kind: 'scale', midis: [65, 69, 72, 76] } }
        ]
      },
      {
        title: 'The Grand Staff: one continuous staircase',
        body: 'Piano, harp, and choir scores connect treble and bass staves with a vertical bracket called the <strong>Grand Staff</strong>. There is no gap between them — they form <strong>one unbroken musical ladder</strong>.<br><br><strong>Middle C (C4)</strong> is the golden bridge in the middle: one ledger line <em>below</em> the treble staff, or one ledger line <em>above</em> the bass staff. Both notations point to the exact same key on your piano!',
        staff: { midis: [48, 55, 60, 64, 67], stacked: true, clef: 'grand' },
        audio: [
          { label: '♪ Grand staff chord: C3–G3–C4–E4–G4', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } },
          { label: '♪ Arpeggiated bottom to top', play: { kind: 'scale', midis: [48, 55, 60, 64, 67] } }
        ]
      },
      {
        title: 'Mirror symmetry & beginner traps',
        body: '<strong>Practice drill:</strong> Play your three symmetrical C landmarks on the piano: <strong>C3</strong> (bass space 2), <strong>C4</strong> (Middle C bridge), and <strong>C5</strong> (treble space 3). Then place F3 (bass line 4) and G4 (treble line 2) beside them.<br><br><strong>Common trap:</strong> Reading bass clef using treble letter names. Remember the bass clef sits <em>one line/space shifted down</em> relative to treble (for instance, what looks like “E” on treble line 1 is actually <strong>G2</strong> in bass).',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 53, 60, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Bass F3 (line 4) & Treble G4 (line 2)', play: { kind: 'interval', midis: [53, 67], melodic: true } }
        ],
        tip: 'Visual trick: F3 sits 5 white keys <em>below</em> Middle C, and G4 sits 5 white keys <em>above</em> Middle C — perfect mirror symmetry!'
      },
      {
        title: 'Check 1: The F-clef anchor',
        quiz: {
          prompt: 'Which note do the two dots of the bass clef wrap around?',
          options: ['G2', 'F3', 'Middle C (C4)', 'D3'],
          answer: 1,
          explain: 'The bass clef is also called the F clef because its two dots surround the F3 line (fourth line from the bottom).'
        }
      },
      {
        title: 'Check 2: Reading across the Grand Staff',
        quiz: {
          prompt: 'In the Grand Staff, how is <strong>Middle C (C4)</strong> written when shown in the bass clef?',
          options: ['In the second space from the bottom', 'On the bottom line', 'On one ledger line above the top line', 'Between the fourth and fifth lines'],
          answer: 2,
          explain: 'Middle C bridges the two staves: one ledger line above the bass staff is the exact same pitch as one ledger line below the treble staff.'
        }
      }
    ]
  },

  /* =========================================================================
   * MODULE 2 — RHYTHM & EXPRESSION (l1-rhythm)
   * ========================================================================= */

  'rm-meters': {
    duration: '5 min',
    slides: [
      {
        title: 'Time signatures organize the heartbeat',
        body: 'Rhythm starts with a steady pulse — like footsteps or a heartbeat. Musicians group those pulses into repeating containers called <strong>measures (bars)</strong>, guided by two stacked numbers at the start of the piece:<br>• <strong>Top number</strong> = how many beats fit in one measure.<br>• <strong>Bottom number</strong> = which note value gets one beat (<strong>4</strong> = quarter note, <strong>8</strong> = eighth note).',
        audio: [
          { label: '♪ Feel a steady 4/4 groove', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 98 } }
        ],
        tip: 'Think of the top number as <em>“how many?”</em> and the bottom number as <em>“of what?”</em> — so <strong>3/4</strong> literally means “three quarter-note beats per bar.”'
      },
      {
        title: 'Strong vs. weak beats shape the feel',
        body: 'Not all beats weigh the same. Beat <strong>1</strong> (the downbeat) carries the heaviest accent — it’s where gravity lands. Compare three classic meters right now and sway your shoulders to feel how each bar breathes:<br>• <strong>4/4</strong>: ONE – two – <em>three</em> – four (beat 3 gets a gentle secondary lift).<br>• <strong>3/4</strong>: ONE – two – three (classic waltz sway).<br>• <strong>6/8</strong>: ONE–two–three, <em>FOUR</em>–five–six (rolling compound ballad feel).',
        audio: [
          { label: '♪ 4/4 common time', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 100 } },
          { label: '♪ 3/4 waltz pulse', play: { kind: 'rhythm', pattern: [3, 1, 1], bpm: 104 } },
          { label: '♪ 6/8 rolling pulse', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 108, subdivision: 2 } }
        ]
      },
      {
        title: 'Simple vs. compound meter',
        body: 'The real difference between <strong>3/4</strong> and <strong>6/8</strong> isn’t math — it’s how each beat divides! Both hold six eighth notes total, yet they sound like two completely different dances:<br>• In <strong>3/4</strong>, you feel <strong>3 groups of 2</strong> (<em>ONE-and, TWO-and, THREE-and</em>).<br>• In <strong>6/8</strong>, you feel <strong>2 groups of 3</strong> (<em>ONE-two-three, TWO-two-three</em>).<br><br>Play them back-to-back and notice how the accent pattern transforms the groove instantly.',
        audio: [
          { label: '♪ 3/4: three groups of 2', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1], bpm: 102, subdivision: 2 } },
          { label: '♪ 6/8: two groups of 3', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 102, subdivision: 2 } }
        ]
      },
      {
        title: 'Conducting, counting & common traps',
        body: '<strong>Practice drill:</strong> Put on any favorite song and nod on beat 1. Then try counting “1–2–3–4” against “1–2–3” until one locks in effortlessly. Pop and hip-hop are overwhelmingly in 4/4; slow rock ballads often sway in 6/8.<br><br><strong>Common trap:</strong> Thinking the bottom number “4” means “four beats per measure.” That’s the top number’s job! The bottom number <em>only</em> names the note value equal to one beat.',
        audio: [
          { label: '♪ Odd meter taste: 5/4 (3 + 2)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1], bpm: 112 } }
        ],
        tip: 'In 4/4 pop and funk, beats <strong>2 and 4</strong> are called the <strong>backbeat</strong> — that’s where the snare drum or handclap cracks to make you move.'
      },
      {
        title: 'Check 1: Hearing meter feel',
        quiz: {
          prompt: 'Which time signature gives music a classic <strong>1 – 2 – 3</strong> waltz sway?',
          options: ['4/4', '3/4', '2/2', '6/8'],
          answer: 1,
          explain: '3/4 groups three quarter-note beats per measure: ONE–two–three, ONE–two–three.'
        }
      },
      {
        title: 'Check 2: Reading the numbers',
        quiz: {
          prompt: 'How do <strong>3/4</strong> and <strong>6/8</strong> feel different even though both contain six eighth notes per bar?',
          options: [
            '3/4 is always played faster than 6/8',
            '3/4 feels like 3 groups of 2, while 6/8 feels like 2 groups of 3',
            '6/8 has no strong downbeat',
            '3/4 uses only half notes'
          ],
          answer: 1,
          explain: '3/4 is simple triple (three beats of two eighths), whereas 6/8 is compound duple (two rolling beats of three eighths).'
        }
      }
    ]
  },

  'rm-note-values': {
    duration: '5 min',
    slides: [
      {
        title: 'Subdividing time into equal slices',
        body: 'Imagine one measure of 4/4 time as a whole pie. Every note value simply slices that pie in half — and every note has a matching <strong>rest</strong> that tells you to stay silent for the exact same duration:<br>• <strong>Whole note</strong> = 4 beats (fills the entire bar).<br>• <strong>Half note</strong> = 2 beats.<br>• <strong>Quarter note</strong> = 1 beat.<br>• <strong>Eighth note</strong> = ½ beat.<br>• <strong>Sixteenth note</strong> = ¼ beat.',
        audio: [
          { label: '♪ Half-note pace (1 … 3 …)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0], bpm: 96 } },
          { label: '♪ Quarter notes (1 – 2 – 3 – 4)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 96 } },
          { label: '♪ Eighth notes (1 & 2 & 3 & 4 &)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 2 } }
        ]
      },
      {
        title: 'Comparing subdivisions against one pulse',
        body: 'The secret to rock-solid timing is keeping a steady internal beat while changing how many notes fit <em>inside</em> each beat. Hear the exact same tempo (96 BPM) move from 1 note per beat (quarters) to 2 (eighths) to 4 (sixteenths).',
        audio: [
          { label: '♪ Quarters (1 per beat)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 96 } },
          { label: '♪ Eighths (2 per beat)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 2 } },
          { label: '♪ Sixteenths (4 per beat)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 4 } }
        ],
        tip: '<strong>Vocal counting syllables:</strong> Quarters = “1 2 3 4” · Eighths = “1 & 2 & 3 & 4 &” · Sixteenths = “1 e & a 2 e & a”.'
      },
      {
        title: 'Dots & Ties stretch durations smoothly',
        body: 'What if you want a note lasting <strong>1½</strong> or <strong>3 beats</strong>? Two markings solve it:<br>• <strong>Augmentation dot</strong>: adds <em>half</em> of the note’s own value. A dotted half = 2 + 1 = <strong>3 beats</strong>. A dotted quarter = 1 + ½ = <strong>1½ beats</strong>.<br>• <strong>Tie</strong>: a curved line connecting two notes of the <em>same pitch</em> so you hold them as one unbroken sound across beats or bar lines.',
        audio: [
          { label: '♪ Dotted quarter + eighth (LONG–short)', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 2, 0, 0, 1], bpm: 108, subdivision: 2 } }
        ]
      },
      {
        title: 'Rests make melodies breathe',
        body: 'Beginners treat rests as “empty space to skip over.” Great musicians play rests with the same energy as notes — silence creates phrasing, anticipation, and punch.<br><br><strong>Practice drill:</strong> Clap a steady quarter-note beat with your foot, and alternate speaking one bar of eighths (“1 & 2 & 3 & 4 &”) with one bar of dotted quarter + eighth (“1–&–2 & 3–&–4 &”).<br><br><strong>Common trap:</strong> Assuming a dot always adds “half a beat.” False! A dot always adds <em>half of whatever note it sits beside</em> (a dotted whole note gets 4 + 2 = 6 beats).',
        audio: [
          { label: '♪ Call with rests (breath between hits)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 1, 0, 0], bpm: 100, subdivision: 2 } }
        ],
        tip: 'Vocalizing subdivisions aloud locks rhythm into your body dramatically faster than reading silently.'
      },
      {
        title: 'Check 1: Dotted note math',
        quiz: {
          prompt: 'In 4/4 time, how many beats does a <strong>dotted quarter note</strong> last?',
          options: ['1 beat', '1.5 beats', '2 beats', '3 beats'],
          answer: 1,
          explain: 'A quarter note (1 beat) plus half of its value (0.5 beat) equals 1.5 beats.'
        }
      },
      {
        title: 'Check 2: Ties vs. dots',
        quiz: {
          prompt: 'In 4/4 time, how do you hold a single pitch across the bar line from beat 4 into beat 1 of the next measure?',
          options: ['Add a staccato dot', 'Connect the two same-pitch notes with a tie', 'Write a quarter rest', 'Switch to 3/4 time'],
          answer: 1,
          explain: 'A tie merges two notes of the same pitch into one continuous duration, even across a bar line.'
        }
      }
    ]
  },

  'rm-syncopation': {
    duration: '5 min',
    slides: [
      {
        title: 'Syncopation: the surprise that makes you move',
        body: 'Once your ear expects heavy accents on beats 1 and 3, shifting an accent onto a weak beat — or onto the <strong>“&”</strong> right <em>between</em> beats — creates an electric little tug called <strong>syncopation</strong>.<br><br>It is the rhythmic engine behind funk, reggae, bossa nova, hip-hop, and almost every modern pop chorus. Listen to the exact same tempo flip from polite and straight to forward-leaning.',
        audio: [
          { label: '♪ Straight on-beat pulse', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 1, 0], bpm: 104, subdivision: 2 } },
          { label: '♪ Syncopated offbeat groove', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 0, 1, 0, 1], bpm: 104, subdivision: 2 } }
        ]
      },
      {
        title: 'Anticipations pull the harmony early',
        body: 'One of the most expressive syncopations is the <strong>anticipation</strong>: playing a chord or melody note one half-beat <em>before</em> the downbeat (on the “& of 4”) and holding it straight across beat 1.<br><br>Compare landing squarely on the beat versus jumping in on the “&”. Notice how the offbeat entry feels impatient and joyful.',
        audio: [
          { label: '♪ Square landing (1 – 3)', play: { kind: 'rhythm', pattern: [3, 0, 0, 0, 2, 0, 0, 0], bpm: 106, subdivision: 2 } },
          { label: '♪ Anticipated (1 – & of 2 – 4)', play: { kind: 'rhythm', pattern: [3, 0, 0, 2, 0, 0, 2, 0], bpm: 106, subdivision: 2 } }
        ],
        tip: '<strong>Golden rule:</strong> Syncopation only grooves when an <em>unseen straight pulse</em> stays rock solid underneath it. Tap your foot strictly on 1–2–3–4 while clapping the offbeats!'
      },
      {
        title: 'Triplets & the lilt of swing',
        body: 'Normal subdivisions split beats into 2 or 4. A <strong>triplet</strong> squeezes <strong>3 equal notes</strong> into the space of 2 (“tri-pl-et, tri-pl-et”).<br><br>When jazz and blues musicians play <strong>swing</strong>, they soften straight eighth notes toward a relaxed triplet feel: holding the first note slightly longer (2/3 of the beat) and lightly tossing the “&” into the last third.',
        audio: [
          { label: '♪ Straight eighths (2 per beat)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 92, subdivision: 2 } },
          { label: '♪ Triplets (3 per beat)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 84, subdivision: 3 } },
          { label: '♪ Swung feel (long – short)', play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 0, 1], bpm: 84, subdivision: 3 } }
        ]
      },
      {
        title: 'Practice drill & common traps',
        body: '<strong>Practice drill:</strong> Put on a steady metronome (90 BPM). Tap your foot on the clicks, and say aloud “1 <strong>&</strong> 2 <strong>&</strong> 3 <strong>&</strong> 4 <strong>&</strong>”. First clap strictly on the numbers; then clap strictly on the “&”s while keeping your foot locked on the numbers.<br><br><strong>Common trap:</strong> Speeding up during syncopated passages. Because an offbeat feels urgent, beginners rush straight toward the next downbeat — breathe and let the silent space do the work.',
        tip: 'Try the <strong>Rhythm</strong> tab in Ear Training after this lesson to tap syncopated patterns and triplets back directly.'
      },
      {
        title: 'Check 1: Defining syncopation',
        quiz: {
          prompt: 'What creates <strong>syncopation</strong> in a musical phrase?',
          options: ['Removing all rests from the measure', 'Accenting weak beats or offbeats between the pulse', 'Playing only whole notes', 'Doubling the tempo every bar'],
          answer: 1,
          explain: 'Syncopation places emphasis where listeners least expect it — on weak beats or the “&” subdivisions between main beats.'
        }
      },
      {
        title: 'Check 2: Triplet subdivision',
        quiz: {
          prompt: 'How many even notes does an eighth-note <strong>triplet</strong> fit into the space of one quarter-note beat?',
          options: ['2 even notes', '3 even notes', '4 even notes', '6 even notes'],
          answer: 1,
          explain: 'A triplet divides a beat into 3 equal parts (“tri-pl-et”), giving rise to waltzes, shuffles, and swing.'
        }
      }
    ]
  },

  'rm-dynamics': {
    duration: '4 min',
    slides: [
      {
        title: 'Volume turns identical notes into emotion',
        body: 'Play the exact same C Major chord softly, then loudly, then gradually rising. Nothing about the pitch changed — yet the emotional story shifted from an intimate whisper to a triumphant arrival.<br><br>Musicians mark volume using Italian abbreviations:<br>• <strong>p</strong> (<em>piano</em>) = soft · <strong>pp</strong> = very soft.<br>• <strong>mf</strong> (<em>mezzo-forte</em>) = medium loud.<br>• <strong>f</strong> (<em>forte</em>) = loud · <strong>ff</strong> = very loud.',
        audio: [
          { label: '♪ Soft (p)', play: { kind: 'chord', midis: [60, 64, 67], velocity: 0.30 } },
          { label: '♪ Loud (f)', play: { kind: 'chord', midis: [60, 64, 67], velocity: 0.94 } },
          { label: '♪ Warm rise (crescendo)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67], crescendo: true } }
        ]
      },
      {
        title: 'Gradual shapes: crescendo & decrescendo',
        body: 'Real musical phrases rarely stay stuck on a single flat volume like a light switch. Instead, they swell and relax like breathing:<br>• <strong>Crescendo</strong> (<em>cresc.</em> / opening hairpin &lt;) = gradually grow louder.<br>• <strong>Decrescendo</strong> or <strong>diminuendo</strong> (<em>dim.</em> / closing hairpin &gt;) = gradually grow softer.<br><br>Usually, a rising melody naturally invites a gentle crescendo, and a falling resolution relaxes softly.',
        audio: [
          { label: '♪ Rising phrase with crescendo', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72], crescendo: true } },
          { label: '♪ Gentle landing chord (p)', play: { kind: 'chord', midis: [60, 64, 67], velocity: 0.32 } }
        ]
      },
      {
        title: 'Tempo & articulation: speed and touch',
        body: 'Two other expression tools sit right beside dynamics:<br>• <strong>Tempo (BPM)</strong> sets the heartbeat: <em>Adagio</em> (~65–75, slow), <em>Andante</em> (~85–100, walking pace), <em>Allegro</em> (~120–140, brisk and lively).<br>• <strong>Articulation</strong> shapes how each note starts and connects: <em>legato</em> (smoothly connected), <em>staccato</em> (short and detached), and <em>accent</em> (<strong>&gt;</strong> extra punch on one note).',
        audio: [
          { label: '♪ Slow pulse (Adagio, 70 BPM)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 70 } },
          { label: '♪ Brisk pulse (Allegro, 130 BPM)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 130 } }
        ]
      },
      {
        title: 'Musical phrasing & common traps',
        body: '<strong>Practice drill:</strong> Play a simple 5-note C Major scale (C–D–E–F–G) three times: first entirely <em>p</em>, then entirely <em>f</em>, then starting <em>p</em> and blossoming into <em>f</em> at the top.<br><br><strong>Common trap:</strong> Playing everything at a constant <em>mf</em>. Listeners stop paying attention when volume never moves — even dropping slightly softer before a big chorus makes the arrival feel twice as huge!',
        tip: 'Think of great phrasing like speaking a sentence: you lean warmly toward the most important word and let the final syllable taper softly.'
      },
      {
        title: 'Check 1: Articulation markings',
        quiz: {
          prompt: 'What does a <strong>staccato</strong> marking tell you to do?',
          options: ['Play smoothly connected with no gaps', 'Play short and crisply detached', 'Grow gradually louder', 'Hold the note twice as long'],
          answer: 1,
          explain: 'Staccato (indicated by a small dot above or below the notehead) trims each note short with crisp daylight between pitches.'
        }
      },
      {
        title: 'Check 2: Shaping volume over time',
        quiz: {
          prompt: 'Which Italian term means “gradually grow louder”?',
          options: ['Diminuendo', 'Legato', 'Crescendo', 'Andante'],
          answer: 2,
          explain: 'Crescendo (cresc. or an opening hairpin) directs the player to build volume steadily toward a peak.'
        }
      }
    ]
  },

  /* =========================================================================
   * MODULE 3 — SCALES & INTERVALS (l1-scales)
   * ========================================================================= */

  'rm-maj-scale': {
    duration: '5 min',
    slides: [
      {
        title: 'Hear the sound of “home”',
        body: 'Play the C Major scale slowly and notice how effortlessly familiar it sounds — like climbing a staircase and arriving safely on the landing. Every major scale in music (no matter which note it starts on) produces that exact same bright, resolved feeling because it follows one unbreakable blueprint of whole and half steps.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 71, 72], rootMidi: 60 },
        audio: [
          { label: '♪ Play C Major Scale (C → C)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }
        ],
        tip: '<strong>Sing it:</strong> “Do – Re – Mi – Fa – Sol – La – Ti – Do.” That timeless ladder is the Major scale.'
      },
      {
        title: 'The universal formula: W – W – H – W – W – W – H',
        body: 'Memorize this telephone number of music theory: <strong>W – W – H – W – W – W – H</strong>.<br><br>Starting on C gives you all white keys purely because the two half steps naturally land on <strong>E → F</strong> (3→4) and <strong>B → C</strong> (7→8):<br>C <em>(W)</em> D <em>(W)</em> E <em>(H)</em> F <em>(W)</em> G <em>(W)</em> A <em>(W)</em> B <em>(H)</em> C.',
        staff: { midis: [60, 62, 64, 65, 67, 69, 71, 72], stacked: false },
        audio: [
          { label: '♪ Feel the two half steps: E→F and B→C', play: { kind: 'scale', midis: [64, 65, 71, 72] } }
        ]
      },
      {
        title: 'Same formula from a new starting note',
        body: 'Start on <strong>G</strong> and obey the exact same <strong>W–W–H–W–W–W–H</strong> rule. Everything stays white until degree 7 — where E to F is only a half step, so you <em>must</em> raise F to <strong>F♯</strong> to keep the signature pull back to G!<br><br>Compare C Major and G Major side by side: they are different pitches, yet identical emotional color.',
        piano: { startMidi: 60, octaves: 2, highlights: [67, 69, 71, 72, 74, 76, 78, 79], rootMidi: 67 },
        audio: [
          { label: '♪ C Major (0 sharps)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ G Major (F♯)', play: { kind: 'scale', midis: [67, 69, 71, 72, 74, 76, 78, 79] } }
        ]
      },
      {
        title: 'Scale degrees give every note a job',
        body: 'Musicians number the seven notes <strong>1 through 7</strong> so melodies work in any key:<br>• <strong>1 (Tonic)</strong>: home base, total rest.<br>• <strong>5 (Dominant)</strong>: bright pillar that balances the tonic.<br>• <strong>7 (Leading Tone)</strong>: sits just a half step beneath 1 and pulls upward irresistibly.<br><br><strong>Common trap:</strong> Trying to force only white keys when starting on a note other than C. Every major scale gets <em>one of each letter name</em> (A–G) — never skip or repeat a letter!',
        audio: [
          { label: '♪ Feel degree 7 pull home to 1 (B → C)', play: { kind: 'interval', midis: [71, 72], melodic: true } },
          { label: '♪ Hear 1 → 5 → 1 anchor (C → G → C)', play: { kind: 'scale', midis: [60, 67, 60] } }
        ],
        tip: '<strong>Practice drill:</strong> Play the G Major scale slowly with one finger, saying every letter aloud: “G – A – B – C – D – E – F♯ – G.”'
      },
      {
        title: 'Check 1: The Major formula',
        quiz: {
          prompt: 'Which step formula builds every Major scale?',
          options: ['W–H–W–W–H–W–W', 'W–W–H–W–W–W–H', 'W–W–W–H–W–W–H', 'H–W–W–H–W–W–W'],
          answer: 1,
          explain: 'W–W–H–W–W–W–H places the two tension-creating half steps strictly between degrees 3–4 and 7–8.'
        }
      },
      {
        title: 'Check 2: Build G Major’s leading tone',
        pianoQuiz: {
          prompt: 'In the <strong>G Major</strong> scale, tap the 7th note (the leading tone) that sits one half step below G5.',
          target: [78],
          explain: 'F♯ (78) sits one half step below G (79), giving G Major its bright leading-tone pull back home.'
        }
      }
    ]
  },

  'rm-min-scale': {
    duration: '5 min',
    slides: [
      {
        title: 'One shift changes sunlight into moonlight',
        body: 'Major sounds open and optimistic; <strong>Natural Minor</strong> sounds reflective, tender, or cinematic. Listen to C Major and A Natural Minor back-to-back — notice how the exact same seven white keys produce a completely different emotional world simply by changing which note feels like “home.”',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 59, 60, 62, 64, 65, 67, 69], rootMidi: 57 },
        audio: [
          { label: '♪ C Major (bright home on C)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ A Natural Minor (reflective home on A)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } }
        ]
      },
      {
        title: 'The Natural Minor formula: W – H – W – W – H – W – W',
        body: 'Build a natural minor scale from any starting note with: <strong>W – H – W – W – H – W – W</strong>.<br><br>Notice the two half steps have shifted to <strong>degrees 2–3</strong> and <strong>5–6</strong>. Compared with a major scale starting on the <em>same root</em> (called the <strong>parallel</strong> major), natural minor lowers degrees <strong>♭3, ♭6, and ♭7</strong>.',
        staff: { midis: [60, 62, 63, 65, 67, 68, 70, 72], stacked: false, preferFlats: true },
        audio: [
          { label: '♪ C Major (1–2–3–4–5–6–7–8)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Natural Minor (1–2–♭3–4–5–♭6–♭7–8)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 68, 70, 72] } }
        ]
      },
      {
        title: 'Parallel vs. Relative minor',
        body: 'Keep these two handy relationships crystal clear:<br>• <strong>Relative minor</strong>: shares the <em>same notes and key signature</em> as a major key, starting <strong>3 half steps lower</strong> (degree 6). Example: <strong>C Major ⇄ A minor</strong>.<br>• <strong>Parallel minor</strong>: shares the <em>same root note</em>, with ♭3, ♭6, and ♭7 lowered. Example: <strong>C Major ⇄ C minor</strong> (adds B♭, E♭, A♭).',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 63, 65, 67, 68, 70, 72], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ C → E♭ (dark minor 3rd)', play: { kind: 'interval', midis: [60, 63], melodic: true } },
          { label: '♪ C → E (bright major 3rd)', play: { kind: 'interval', midis: [60, 64], melodic: true } }
        ]
      },
      {
        title: 'Quick shortcuts & common traps',
        body: '<strong>Instant relative-minor pairs:</strong> C Major ⇄ A minor · G Major ⇄ E minor · F Major ⇄ D minor · D Major ⇄ B minor.<br><br><strong>Practice drill:</strong> Play a C Major scale ascending, then immediately switch E, A, and B down to E♭, A♭, and B♭ and play C Minor. Notice how ♭3 (E♭) transforms the mood on the very first beat.<br><br><strong>Common trap:</strong> Confusing “C Major’s relative minor” (A minor — same key signature) with “C minor” (its parallel minor — 3 flats!).',
        tip: 'To find any major key’s relative minor on the piano, place your thumb on the major root and count <strong>3 keys to the left</strong> (including black keys).'
      },
      {
        title: 'Check 1: Relative minor',
        quiz: {
          prompt: 'Which minor key shares the exact same key signature (all white keys) as <strong>C Major</strong>?',
          options: ['C minor', 'D minor', 'A minor', 'E minor'],
          answer: 2,
          explain: 'A sits 3 semitones below C (degree 6 of C Major), so A Natural Minor is the relative minor of C Major.'
        }
      },
      {
        title: 'Check 2: Altered degrees in parallel minor',
        quiz: {
          prompt: 'Compared to a Major scale on the same root, which three degrees are lowered to form the <strong>Natural Minor</strong> scale?',
          options: ['2, 4, and 5', '3, 6, and 7', '2, 5, and 7', '3, 4, and 6'],
          answer: 1,
          explain: 'Lowering degrees 3, 6, and 7 creates the natural minor formula (1–2–♭3–4–5–♭6–♭7–8).'
        }
      }
    ]
  },

  'rm-pentatonic': {
    duration: '4 min',
    slides: [
      {
        title: 'Five notes that practically refuse to clash',
        body: 'Take the 7-note Major scale and gently lift out degrees <strong>4 and 7</strong> — the two notes responsible for the sharpest half-step tensions. What remains is the <strong>Major Pentatonic (1 – 2 – 3 – 5 – 6)</strong>: pure, open melody found in folk songs, pop hooks, and orchestral themes across virtually every culture on Earth.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 67, 69, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major Pentatonic (1–2–3–5–6–8)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } }
        ],
        tip: '<em>Penta-</em> means five, <em>-tonic</em> means tones. No half steps anywhere in the scale means almost every random combination sounds singable!'
      },
      {
        title: 'Major vs. Minor Pentatonic',
        body: 'Just like C Major and A Minor share the same white keys, <strong>C Major Pentatonic (C–D–E–G–A)</strong> and <strong>A Minor Pentatonic (A–C–D–E–G)</strong> use the exact same 5 pitches — only the home note shifts.<br><br>Play them side by side: Major Pentatonic sparkles like sunlight (<em>My Girl</em>, <em>Amazing Grace</em>), while Minor Pentatonic gives blues, rock, and R&B their soulful voice (<strong>1 – ♭3 – 4 – 5 – ♭7</strong>).',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 60, 62, 64, 67, 69], rootMidi: 57 },
        audio: [
          { label: '♪ C Major Pentatonic (bright)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } },
          { label: '♪ A Minor Pentatonic (bluesy)', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } }
        ]
      },
      {
        title: 'The black-key instant studio trick',
        body: 'Look at the 5 black keys on any piano: they naturally form <strong>F♯ / G♭ Major Pentatonic</strong> (or <strong>D♯ / E♭ Minor Pentatonic</strong>). Play them in any order at all and you will immediately hear classic East Asian, folk, and lyrical improvisation.',
        piano: { startMidi: 60, octaves: 2, highlights: [61, 63, 66, 68, 70, 73], rootMidi: 66 },
        audio: [
          { label: '♪ Black-key pentatonic', play: { kind: 'scale', midis: [61, 63, 66, 68, 70, 73] } }
        ]
      },
      {
        title: 'Practice drill & common traps',
        body: '<strong>Practice drill:</strong> Hold a low C in your left hand and freely improvise using only C–D–E–G–A in your right. Then hold a low A and play the exact same five keys — feel how the emotional center transforms instantly.<br><br><strong>Common trap:</strong> Assuming pentatonic scales are “only for beginners.” Virtuoso pianists, vocalists, and guitarists rely on pentatonics because wide spacing lets melodies breathe and sing clearly over busy chords.',
        audio: [
          { label: '♪ C Minor Pentatonic (C–E♭–F–G–B♭)', play: { kind: 'scale', midis: [60, 63, 65, 67, 70, 72] } }
        ],
        tip: 'Want an instant blues edge? Add the single chromatic passing note <strong>♭5</strong> between 4 and 5 (in A minor: E♭) to turn Minor Pentatonic into the 6-note <strong>Blues scale</strong>!'
      },
      {
        title: 'Check 1: Building Major Pentatonic',
        quiz: {
          prompt: 'Which two scale degrees are removed from the Major scale to create the <strong>Major Pentatonic</strong> scale?',
          options: ['2 and 6', '3 and 5', '4 and 7', '1 and 5'],
          answer: 2,
          explain: 'Dropping 4 and 7 removes both half-steps and the tritone, leaving the five open, consonant degrees 1–2–3–5–6.'
        }
      },
      {
        title: 'Check 2: Minor Pentatonic spelling',
        pianoQuiz: {
          prompt: 'In the <strong>C Minor Pentatonic</strong> scale (C–E♭–F–G–B♭), tap the <strong>♭3 (minor 3rd)</strong> note that gives it its bluesy minor flavor.',
          target: [63],
          preferFlats: true,
          explain: 'C Minor Pentatonic is C – E♭ – F – G – B♭. E♭ (63) is the minor 3rd (♭3) above C.'
        }
      }
    ]
  },

  'rm-intervals-core': {
    duration: '5 min',
    slides: [
      {
        title: 'Intervals measure distance AND emotion',
        body: 'An <strong>interval</strong> is the gap between two pitches — both measured in semitones and felt in your gut as either rest or tension. Play two notes at a time and listen closely: some pairs lock together like glass (<strong>consonance</strong>), while others vibrate and pull sharply (<strong>dissonance</strong>).',
        audio: [
          { label: '♪ Consonant: Perfect 5th (C–G)', play: { kind: 'interval', midis: [60, 67], melodic: false } },
          { label: '♪ Consonant: Major 3rd (C–E)', play: { kind: 'interval', midis: [60, 64], melodic: false } },
          { label: '♪ Dissonant: Minor 2nd (C–C♯)', play: { kind: 'interval', midis: [60, 61], melodic: false } }
        ],
        tip: '<strong>Melodic</strong> intervals play one note after another; <strong>harmonic</strong> intervals play both notes together at the same time.'
      },
      {
        title: 'The three families of color',
        body: 'Every core interval fits naturally into one of three sound families:<br>• <strong>Perfect consonances</strong> (Unison, P4, P5, Octave): hollow, pure, unshakeable stability.<br>• <strong>Imperfect consonances</strong> (m3, M3, m6, M6): warm, sweet, lyrical harmony.<br>• <strong>Dissonances</strong> (m2, M2, Tritone, m7, M7): buzzing tension that asks to resolve.',
        audio: [
          { label: '♪ Perfect 4th (C–F)', play: { kind: 'interval', midis: [60, 65], melodic: true } },
          { label: '♪ Major 6th (C–A)', play: { kind: 'interval', midis: [60, 69], melodic: true } },
          { label: '♪ Tritone (C–F♯, 6 semitones)', play: { kind: 'interval', midis: [60, 66], melodic: false } }
        ]
      },
      {
        title: 'Why dissonance is essential to music',
        body: 'Dissonance is not a “wrong note” — it is the fuel that creates movement! Without tension, music would just float forever without ever arriving anywhere.<br><br>Hear how the restless <strong>Major 7th (C–B)</strong> and the edgy <strong>Tritone (B–F)</strong> feel completely relieved the instant they step home to a consonant chord.',
        audio: [
          { label: '♪ Major 7th (C–B, 11 semitones)', play: { kind: 'interval', midis: [60, 71], melodic: false } },
          { label: '♪ Tritone resolves: B–F → C–E', play: { kind: 'progression', chords: [[59, 65], [60, 64]] } }
        ]
      },
      {
        title: 'Interval math & common traps',
        body: '<strong>Core semitone reference from C (60):</strong><br>m2 = 1 (D♭) · M2 = 2 (D) · m3 = 3 (E♭) · M3 = 4 (E) · P4 = 5 (F) · <strong>Tritone = 6 (F♯/G♭)</strong> · P5 = 7 (G) · M6 = 9 (A) · M7 = 11 (B) · Octave = 12 (C5).<br><br><strong>Common trap:</strong> Counting the letter number without checking quality. C → E and C → E♭ are <em>both</em> “3rds,” yet one is bright (4 semitones) and one is dark (3 semitones). Always listen for both size and color!',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 66, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Compare: P5 (7) vs. Tritone (6)', play: { kind: 'scale', midis: [60, 67, 60, 66] } }
        ],
        tip: 'The tritone cuts the 12-semitone octave cleanly in half (6 + 6 = 12), which is why it sounds equally suspended whether inverted or not.'
      },
      {
        title: 'Check 1: The unstable halfway point',
        quiz: {
          prompt: 'Which interval splits a 12-semitone octave exactly in half (6 semitones) and creates maximum harmonic tension?',
          options: ['Perfect 5th', 'Major 3rd', 'Tritone', 'Perfect 4th'],
          answer: 2,
          explain: 'The tritone spans 6 semitones (three whole tones) — the exact midpoint of the octave.'
        }
      },
      {
        title: 'Check 2: Build a Perfect 5th',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and the note a <strong>Perfect 5th (7 semitones)</strong> above C.',
          target: [60, 67],
          explain: 'C (60) + 7 semitones = G (67). Together they form the open, rock-solid Perfect 5th.'
        }
      }
    ]
  },

  /* =========================================================================
   * MODULE 4 — TRIADS & CHORDS (l1-triads)
   * ========================================================================= */

  'rm-maj-min-triad': {
    duration: '5 min',
    slides: [
      {
        title: 'A triad is a snowman of three stacked notes',
        body: 'The most fundamental chord in music is a <strong>triad</strong> — three pitches built by skipping every other letter: <strong>Root – 3rd – 5th</strong>. Start on C, skip D to grab E, skip F to grab G, and you have a radiant <strong>C Major triad</strong>.<br><br>On the staff, a root-position triad always looks like a neat stack of three lines or three spaces.',
        staff: { midis: [60, 64, 67], stacked: true },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67], rootMidi: 60 },
        audio: [
          { label: '♪ C Major triad (C – E – G)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Arpeggiated (1 – 3 – 5)', play: { kind: 'scale', midis: [60, 64, 67] } }
        ]
      },
      {
        title: 'One half step changes everything',
        body: 'The outer shell (Root → 5th, <strong>7 semitones</strong>) stays completely identical in both Major and Minor triads! The <em>only</em> note that shifts is the middle note — the <strong>3rd</strong>:<br>• <strong>Major triad (1–3–5)</strong>: 4 semitones + 3 semitones (bright, open).<br>• <strong>Minor triad (1–♭3–5)</strong>: 3 semitones + 4 semitones (wistful, inward).<br><br>Flip back and forth between C Major and C Minor and listen solely to E sliding down one key to E♭.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 67], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ C Major (C – E – G)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ C Minor (C – E♭ – G)', play: { kind: 'chord', midis: [60, 63, 67] } }
        ]
      },
      {
        title: 'Check 1: Build C Minor',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C Minor triad (C – E♭ – G)</strong>.',
          target: [60, 63, 67],
          preferFlats: true,
          explain: 'C (60) is the root, E♭ (63) is the minor 3rd (3 semitones up), and G (67) is the perfect 5th (7 semitones up).'
        }
      },
      {
        title: 'Hearing Major vs. Minor on new roots',
        body: 'Because the semitone blueprint never changes (<strong>4 + 3 = Major</strong>, <strong>3 + 4 = Minor</strong>), you can build any triad from scratch on any key:<br>• <strong>D Major</strong>: D – F♯ – A · <strong>D Minor</strong>: D – F – A.<br>• <strong>F Major</strong>: F – A – C · <strong>F Minor</strong>: F – A♭ – C.<br>• <strong>G Major</strong>: G – B – D · <strong>G Minor</strong>: G – B♭ – D.',
        audio: [
          { label: '♪ D Major vs. D Minor', play: { kind: 'progression', chords: [[62, 66, 69], [62, 65, 69]] } },
          { label: '♪ F Major vs. F Minor', play: { kind: 'progression', chords: [[65, 69, 72], [65, 68, 72]] } }
        ]
      },
      {
        title: 'Chord symbols & common traps',
        body: '<strong>How they appear on lead sheets:</strong> A bare letter like <code>C</code> means C Major. Adding lowercase <code>m</code> (<code>Cm</code>) or a minus sign (<code>C-</code>) means C Minor.<br><br><strong>Practice drill:</strong> Play a Major triad on every white key (C, D, E, F, G, A, B), then immediately lower the middle note by one key to hear its Minor twin.<br><br><strong>Common trap:</strong> Spelling C Minor as <code>C – D♯ – G</code>. Always use <em>every other letter</em> (C–E–G) so the 3rd is spelled as <strong>E♭</strong>, never D♯!',
        tip: '<strong>Half-step rule:</strong> If a triad looks like a stack of white keys (like F–A–C), check whether the bottom gap is 4 semitones (Major) or 3 semitones (Minor) — don’t assume all white-key chords are Major!'
      },
      {
        title: 'Check 2: Semitone architecture',
        quiz: {
          prompt: 'How many semitones sit between the Root and the 3rd — and between the 3rd and the 5th — of a <strong>Major triad</strong>?',
          options: ['3 semitones + 4 semitones', '4 semitones + 3 semitones', '3 semitones + 3 semitones', '4 semitones + 4 semitones'],
          answer: 1,
          explain: 'Major = 4 semitones (M3) + 3 semitones (m3). Minor flips the order to 3 + 4!'
        }
      }
    ]
  },

  'rm-aug-dim': {
    duration: '5 min',
    slides: [
      {
        title: 'Squeezing vs. stretching the 5th',
        body: 'Major and Minor triads always keep a steady Perfect 5th (7 semitones). When you squeeze or stretch that outer 5th by one half step, two dramatic, theatrical colors appear:<br>• <strong>Diminished (°)</strong>: minor 3rd + minor 3rd (<strong>3 + 3 = 6 semitones</strong>) — tight, anxious, pulls inward.<br>• <strong>Augmented (+)</strong>: major 3rd + major 3rd (<strong>4 + 4 = 8 semitones</strong>) — dreamy, floating, expands outward.',
        audio: [
          { label: '♪ C Diminished (C – E♭ – G♭)', play: { kind: 'chord', midis: [60, 63, 66] } },
          { label: '♪ C Augmented (C – E – G♯)', play: { kind: 'chord', midis: [60, 64, 68] } }
        ]
      },
      {
        title: 'Four triad qualities side by side',
        body: 'Every single triad in Western music is one of these four shapes. Listen to C transform smoothly through all four colors — from brightest expansion down to tightest compression:<br><strong>C+ (4+4)</strong> → <strong>C (4+3)</strong> → <strong>Cm (3+4)</strong> → <strong>C° (3+3)</strong>.',
        staff: { midis: [60, 63, 66], stacked: true, preferFlats: true },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 66], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ Hear C+ → C → Cm → C°', play: { kind: 'progression', chords: [[60, 64, 68], [60, 64, 67], [60, 63, 67], [60, 63, 66]] } }
        ]
      },
      {
        title: 'Why both chords sound “suspended in mid-air”',
        body: 'Notice what makes diminished and augmented triads so special: they are <strong>symmetrical</strong>! Stacking equal 3rds removes the stable Perfect 5th pillar, so neither chord feels at rest.<br><br>Hear how naturally <strong>B° (B–D–F)</strong> resolves into C Major, and how smoothly <strong>C+ (C–E–G♯)</strong> lifts upward into F Major or A Minor.',
        audio: [
          { label: '♪ B° resolves to C Major', play: { kind: 'progression', chords: [[59, 62, 65], [60, 64, 67]] } },
          { label: '♪ C+ pushes warmly to F Major', play: { kind: 'progression', chords: [[60, 64, 68], [65, 69, 72]] } }
        ],
        tip: 'In silent-film villain cues and dramatic classical bridges, diminished triads signal suspense; in Disney dream sequences and Beatles ballads, augmented triads signal wonder.'
      },
      {
        title: 'Symbols, spelling & beginner traps',
        body: '<strong>Standard symbols:</strong> Diminished uses <code>°</code> or <code>dim</code> (e.g., <code>C°</code>, <code>Bdim</code>). Augmented uses <code>+</code> or <code>aug</code> (e.g., <code>C+</code>, <code>Caug</code>).<br><br><strong>Common trap:</strong> Calling C–E–G♯ an “A♭ chord.” Keep the stacked-thirds spelling aligned with the chord’s root: <strong>C–E–G♯</strong> for C augmented, and <strong>C–E♭–G♭</strong> for C diminished!',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 68], rootMidi: 60 },
        audio: [
          { label: '♪ C Augmented (1 – 3 – ♯5)', play: { kind: 'scale', midis: [60, 64, 68] } }
        ]
      },
      {
        title: 'Check 1: Build C Augmented',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C Augmented triad (C – E – G♯)</strong>.',
          target: [60, 64, 68],
          explain: 'C (60) + E (64, +4 semitones) + G♯ (68, +4 semitones): two equal major 3rds stacked!'
        }
      },
      {
        title: 'Check 2: Identify the formula',
        quiz: {
          prompt: 'Which interval stack builds a <strong>Diminished (°)</strong> triad?',
          options: ['Major 3rd + Minor 3rd (1–3–5)', 'Minor 3rd + Major 3rd (1–♭3–5)', 'Minor 3rd + Minor 3rd (1–♭3–♭5)', 'Major 3rd + Major 3rd (1–3–♯5)'],
          answer: 2,
          explain: 'A diminished triad stacks two minor 3rds (3 + 3 semitones), creating a tense tritone between root and ♭5.'
        }
      }
    ]
  },

  'rm-diatonic': {
    duration: '6 min',
    slides: [
      {
        title: 'One scale generates 7 chords that belong together',
        body: 'Pick <em>any</em> white key in C Major, skip a white key, skip another white key, and play the triad. Do that on all 7 scale steps and you automatically discover a family of chords that never clash — the <strong>diatonic chords</strong> of the key.<br><br>Play the entire ladder right now and listen to every quality unfold naturally: <strong>C – Dm – Em – F – G – Am – B°</strong>.',
        audio: [
          { label: '♪ Hear I – ii – iii – IV – V – vi – vii°', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } }
        ],
        tip: '<strong>Roman numeral code:</strong> <strong>Uppercase = Major</strong> (I, IV, V) · <strong>lowercase = minor</strong> (ii, iii, vi) · <strong>° = diminished</strong> (vii°).'
      },
      {
        title: 'The timeless formula in EVERY Major key',
        body: 'Because every major scale uses the exact same W–W–H–W–W–W–H spacing, the chord qualities never change regardless of key:<br>• <strong>I</strong> (Major) — Tonic<br>• <strong>ii</strong> (minor) — Supertonic<br>• <strong>iii</strong> (minor) — Mediant<br>• <strong>IV</strong> (Major) — Subdominant<br>• <strong>V</strong> (Major) — Dominant<br>• <strong>vi</strong> (minor) — Submediant (relative minor)<br>• <strong>vii°</strong> (diminished) — Leading-tone chord',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 64, 67, 65, 69, 72, 67, 71, 74], rootMidi: 60 },
        audio: [
          { label: '♪ The three Major pillars: I – IV – V', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } },
          { label: '♪ The three minor colors: ii – iii – vi', play: { kind: 'progression', chords: [[62, 65, 69], [64, 67, 71], [69, 72, 76]] } }
        ]
      },
      {
        title: 'The 3 jobs of chords: Home, Away, Tension',
        body: 'Every chord progression in pop, jazz, and classical tells a miniature story using just three harmonic roles:<br>• <strong>Tonic (I, vi, iii)</strong>: feels rested at home.<br>• <strong>Subdominant (IV, ii)</strong>: steps away from home to open the story.<br>• <strong>Dominant (V, vii°)</strong>: leans tightly with tension, pulling you home to I.',
        audio: [
          { label: '♪ Home → Away → Tension → Home (I–IV–V–I)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
          { label: '♪ Classic pop loop (I–V–vi–IV)', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [69, 72, 76], [65, 69, 72]] } }
        ]
      },
      {
        title: 'Keyboard drill & common traps',
        body: '<strong>Practice drill:</strong> Freeze your right hand in a 3-finger triad claw (thumb–middle–pinky) skipping every other white key. Walk straight up from C to B playing all 7 chords aloud: “C major, D minor, E minor, F major, G major, A minor, B diminished.”<br><br><strong>Common trap:</strong> Assuming “all chords in a major key are major.” Nope — only <strong>I, IV, and V</strong> are major! ii, iii, and vi are minor, and vii° is diminished.',
        tip: 'Notice that the <strong>I–V–vi–IV</strong> progression (C–G–Am–F) powers hundreds of chart-topping songs from the Beatles to Adele.'
      },
      {
        title: 'Check 1: Major chords in a Major key',
        quiz: {
          prompt: 'In any Major key, which three Roman numerals are always <strong>MAJOR</strong> triads?',
          options: ['ii, iii, vi', 'I, IV, V', 'I, ii, V', 'iii, IV, vii°'],
          answer: 1,
          explain: 'I, IV, and V are always Major; ii, iii, and vi are minor; vii° is diminished.'
        }
      },
      {
        title: 'Check 2: Build the ii chord in C Major',
        pianoQuiz: {
          prompt: 'In C Major, the <strong>ii chord</strong> is D minor. Tap its three notes (<strong>D – F – A</strong>).',
          target: [62, 65, 69],
          explain: 'Starting on degree 2 (D) and stacking every other white key gives D (62) – F (65) – A (69), a D minor triad.'
        }
      }
    ]
  },

  'rm-circle5': {
    duration: '5 min',
    slides: [
      {
        title: 'A clock face that connects all 12 keys',
        body: 'Picture a clock with <strong>C</strong> at 12 o’clock. Moving <strong>clockwise by a Perfect 5th</strong> (C → G → D → A → E → B) adds <strong>one sharp (♯)</strong> at each hour. Moving <strong>counter-clockwise by a Perfect 4th</strong> (C → F → B♭ → E♭ → A♭) adds <strong>one flat (♭)</strong> at each hour.<br><br>Every key sits right beside its closest musical cousins — neighboring keys share <strong>6 out of 7 notes</strong>!',
        audio: [
          { label: '♪ Clockwise by 5ths (C → G → D → A)', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }
        ],
        tip: '<strong>Counter-clockwise</strong> moves by 4ths (C → F → B♭ → E♭), which is the exact engine behind the jazz <strong>ii–V–I</strong> cadence!'
      },
      {
        title: 'Instant I – IV – V chord finder',
        body: 'Pick <em>any</em> major key on the clock face and look at its immediate left and right neighbors:<br>• One step <strong>counter-clockwise</strong> (left) = its <strong>IV chord</strong>.<br>• One step <strong>clockwise</strong> (right) = its <strong>V chord</strong>.<br><br>In C: <strong>F (IV) – C (I) – G (V)</strong>. In G: <strong>C (IV) – G (I) – D (V)</strong>. No counting needed!',
        audio: [
          { label: '♪ C’s neighbors: F → G → C (IV–V–I)', play: { kind: 'progression', chords: [[65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
          { label: '♪ G’s neighbors: C → D → G (IV–V–I)', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69], [67, 71, 74]] } }
        ]
      },
      {
        title: 'The order of sharps & flats',
        body: 'Sharps and flats are never added randomly — they always arrive in one fixed sequence:<br>• <strong>Order of sharps (♯):</strong> F – C – G – D – A – E – B<br><em>(“Father Charles Goes Down And Ends Battle”)</em><br>• <strong>Order of flats (♭):</strong> B – E – A – D – G – C – F<br><em>(The exact same order, backwards!)</em>',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Counter-clockwise by 4ths: C → F → B♭ → E♭', play: { kind: 'scale', midis: [60, 65, 70, 63] } }
        ]
      },
      {
        title: 'Practical shortcuts & common traps',
        body: '<strong>Bonus:</strong> Every major key on the outer ring shares its position with its <strong>relative minor</strong> on the inner ring (C / Am at 12:00, G / Em at 1:00, F / Dm at 11:00).<br><br><strong>Common trap:</strong> Mixing up clockwise vs. counter-clockwise. Remember the simple rule: <strong>sharps go RIGHT (up a 5th)</strong>; <strong>flats go LEFT (up a 4th / down a 5th)</strong>.',
        tip: '<strong>Quick memory check:</strong> Up a 5th from C is G (1♯). Up a 5th from G is D (2♯). Up a 5th from D is A (3♯).'
      },
      {
        title: 'Check 1: Moving clockwise',
        quiz: {
          prompt: 'Stepping <strong>one position clockwise</strong> from C on the Circle of Fifths lands on which key?',
          options: ['F Major (1 flat)', 'G Major (1 sharp)', 'D Major (2 sharps)', 'A minor (0 sharps)'],
          answer: 1,
          explain: 'A Perfect 5th above C is G, so G Major adds the very first sharp (F♯).'
        }
      },
      {
        title: 'Check 2: Order of sharps',
        quiz: {
          prompt: 'Which two sharps appear in the <strong>order of sharps</strong> right after F♯?',
          options: ['B♯ and E♯', 'C♯ and G♯', 'D♯ and A♯', 'G♯ and D♯'],
          answer: 1,
          explain: 'F – C – G – D – A – E – B: the first three sharps are always F♯, C♯, and G♯.'
        }
      }
    ]
  },

  'rm-key-sigs': {
    duration: '5 min',
    slides: [
      {
        title: 'Key signatures eliminate clutter',
        body: 'Imagine writing the key of D Major and having to draw a sharp symbol before <em>every single F and C</em> on the page. A <strong>key signature</strong> places those required sharps or flats once at the very beginning of every staff line, telling you: <em>“automatically play these notes sharp/flat everywhere in the piece.”</em>',
        piano: { startMidi: 60, octaves: 2, highlights: [62, 64, 66, 67, 69, 71, 73, 74], rootMidi: 62 },
        audio: [
          { label: '♪ C Major (0 sharps)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ D Major (2 sharps: F♯, C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } }
        ]
      },
      {
        title: 'Fast tricks to name ANY Major key',
        body: 'You never need to memorize all 15 key signatures blindly — use these two one-second shortcuts:<br>• <strong>For sharp keys:</strong> Look at the <em>last sharp</em> to the right and go <strong>up one half step</strong>. (Last sharp F♯ → G Major. Last sharp C♯ → D Major.)<br>• <strong>For flat keys:</strong> Look at the <em>second-to-last flat</em>! (B♭, E♭ → <strong>B♭ Major</strong>. B♭, E♭, A♭ → <strong>E♭ Major</strong>. Only F Major has a single flat, B♭.)',
        piano: { startMidi: 58, octaves: 2, highlights: [58, 60, 62, 63, 65, 67, 69, 70], rootMidi: 58, preferFlats: true },
        audio: [
          { label: '♪ F Major (1 flat: B♭)', play: { kind: 'scale', midis: [65, 67, 69, 70, 72, 74, 76, 77] } },
          { label: '♪ B♭ Major (2 flats: B♭, E♭)', play: { kind: 'scale', midis: [58, 60, 62, 63, 65, 67, 69, 70] } }
        ]
      },
      {
        title: 'Transposing moves the song, not its soul',
        body: 'A singer asks, “Could we shift this song up a whole step to fit my voice?” That is <strong>transposition</strong>: moving every pitch by the exact same number of semitones. The melody, intervals, and emotional story remain 100% identical — only the key signature changes!',
        audio: [
          { label: '♪ I–V–I in C Major', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [60, 64, 67]] } },
          { label: '♪ Same I–V–I transposed to D Major', play: { kind: 'progression', chords: [[62, 66, 69], [69, 73, 76], [62, 66, 69]] } }
        ]
      },
      {
        title: 'Accidentals & common traps',
        body: '<strong>Natural sign (♮):</strong> Cancels a sharp or flat from the key signature for the rest of that single measure. Once the bar line passes, the key signature takes back control!<br><br><strong>Practice drill:</strong> Play a simple I–IV–V–I progression in C, then immediately transpose it to G (remember F♯), F (remember B♭), and D (remember F♯, C♯).<br><br><strong>Common trap:</strong> Thinking a key signature applies only to the exact octave line where the sharp is printed. False — an F♯ in the key signature makes <em>every F in every octave</em> sharp.',
        tip: 'Turn on <strong>All 12 Keys</strong> inside Sonata’s Ear Training tab to build effortless fluency beyond C Major.'
      },
      {
        title: 'Check 1: Counting sharps',
        quiz: {
          prompt: 'How many sharps are in the key signature of <strong>D Major</strong>?',
          options: ['0 sharps', '1 sharp (F♯)', '2 sharps (F♯, C♯)', '3 sharps (F♯, C♯, G♯)'],
          answer: 2,
          explain: 'C (0) → G (1: F♯) → D (2: F♯, C♯). Look at the last sharp (C♯) and step up one half step to D!'
        }
      },
      {
        title: 'Check 2: Naming a flat key',
        quiz: {
          prompt: 'A key signature has three flats: <strong>B♭, E♭, and A♭</strong>. Which Major key is it?',
          options: ['B♭ Major', 'E♭ Major', 'A♭ Major', 'F Major'],
          answer: 1,
          explain: 'Use the flat-key shortcut: the second-to-last flat in (B♭, E♭, A♭) is E♭ — so the key is E♭ Major!'
        }
      }
    ]
  },

  'rm-inversions': {
    duration: '5 min',
    slides: [
      {
        title: 'Same three notes, three different bass lines',
        body: 'A triad doesn’t have to keep its root stuck on the bottom. Flipping the lowest note up an octave gives you three unique <strong>inversions</strong> of the exact same chord:<br>• <strong>Root position (I)</strong>: root on bottom — <strong>C – E – G</strong><br>• <strong>1st inversion (I⁶ / C/E)</strong>: 3rd on bottom — <strong>E – G – C</strong><br>• <strong>2nd inversion (I⁶₄ / C/G)</strong>: 5th on bottom — <strong>G – C – E</strong>',
        piano: { startMidi: 60, octaves: 2, highlights: [64, 67, 72], rootMidi: 64 },
        audio: [
          { label: '♪ Root → 1st → 2nd inversion', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }
        ],
        tip: 'In modern <strong>slash-chord notation</strong>, read <code>C/E</code> as “a C Major chord over an E bass note.” The letter after the slash is always the lowest pitch!'
      },
      {
        title: 'Why real pianists almost never jump root-to-root',
        body: 'Playing I–IV–V–I strictly in root position forces your hand to leap awkwardly around the keyboard. By inverting chords to keep <strong>common tones</strong> in place (<strong>voice leading</strong>), your fingers barely move and the harmony sounds silky and connected.<br><br>Compare clunky jumping versus smooth inverted voice leading right now.',
        audio: [
          { label: '♪ Jumpy root positions (C–F–G–C)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
          { label: '♪ Smooth inversions (C–F/C–G/B–C)', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Singing bass lines with slash chords',
        body: 'First inversion chords turn blocky harmony into a singing melody in the bass. Hear how inserting <strong>G/B</strong> smoothly walks the bass note step-by-step down from C to A minor: <strong>C → B → A → F</strong>.',
        audio: [
          { label: '♪ Walking bass: C → G/B → Am → F', play: { kind: 'progression', chords: [[60, 64, 67], [59, 62, 67], [57, 60, 64], [53, 57, 60]] } }
        ]
      },
      {
        title: 'Keyboard drill & common traps',
        body: '<strong>Practice drill:</strong> Play a C Major triad in root position (C–E–G). Move your thumb (C) up to C5 to get 1st inversion (E–G–C). Then move E up to E5 to get 2nd inversion (G–C–E). Walk up and down smoothly without pausing.<br><br><strong>Common trap:</strong> Assuming <code>C/E</code> means “play a C chord OR an E chord.” Nope — it means <strong>one single C Major chord</strong> whose lowest note in the bass is <strong>E</strong>.',
        piano: { startMidi: 59, octaves: 1, highlights: [59, 62, 67], rootMidi: 59 },
        audio: [
          { label: '♪ G/B (1st inversion of G Major)', play: { kind: 'chord', midis: [59, 62, 67] } }
        ],
        tip: 'Notice the slight stability ranking: <strong>Root position</strong> feels most grounded, <strong>1st inversion</strong> feels warm and flowing, and <strong>2nd inversion</strong> feels bright and expectant (often resolving right back to root).'
      },
      {
        title: 'Check 1: Reading slash chords',
        quiz: {
          prompt: 'In a <strong>C/E</strong> chord (first inversion of C Major), which note is played lowest in the bass?',
          options: ['C', 'E', 'G', 'B'],
          answer: 1,
          explain: 'In slash-chord notation, the note after the slash is always the lowest bass pitch — here, the 3rd (E).'
        }
      },
      {
        title: 'Check 2: Build 1st inversion C Major',
        pianoQuiz: {
          prompt: 'Build a <strong>C Major chord in 1st inversion (C/E)</strong>: tap <strong>E4 – G4 – C5</strong>.',
          target: [64, 67, 72],
          explain: 'Moving C4 (60) up an octave to C5 (72) keeps all three notes of C Major while putting the 3rd (E4 = 64) on the bottom.'
        }
      }
    ]
  }
};
