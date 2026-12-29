/**
 * Sonata — Reading & Notation Side-Track (LR) Interactive Lessons (6 handcrafted lessons)
 * Optional ear-first sight-reading guide covering clefs, grand staff, rhythmic notation,
 * key signatures, lead sheets, and expressive score markings.
 */

export const LESSONS_LR = {
  /* =========================================================================
   * SIDE-TRACK — READING SHEET MUSIC (lr-reading)
   * ========================================================================= */

  'rm-treble': {
    duration: '5 min',
    slides: [
      {
        title: 'The 5-line staff & the Treble (G) clef',
        body: 'The <strong>staff</strong> is a vertical pitch ruler made of <strong>5 horizontal lines and 4 spaces</strong>. Always count lines from the <em>bottom up</em> (Line 1 at the bottom, Line 5 at the top).<br><br>At the left sits the <strong>treble clef (G clef)</strong>. Its big inner spiral curls squarely around the <strong>second line from the bottom</strong>, locking that line as <strong>G4</strong> (the G above Middle C). From there, the five lines spell <strong>E4 – G4 – B4 – D5 – F5</strong>.',
        staff: { midis: [64, 67, 71, 74, 77], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Treble lines: E4 – G4 – B4 – D5 – F5', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
          { label: '♪ Anchor note: G4 (2nd line)', play: { kind: 'degree', rootMidi: 67, semitones: 0 } }
        ],
        tip: '<strong>Quick mnemonic (bottom → top):</strong> <em>E</em>very <em>G</em>ood <em>B</em>oy <em>D</em>oes <em>F</em>ine — or memorize <strong>G4</strong> as your visual anchor and count steps from it.'
      },
      {
        title: 'Spaces spell F – A – C – E',
        body: 'Sitting cleanly inside the four gaps between the lines are the <strong>treble spaces</strong>, which spell one effortless word from bottom to top: <strong>F4 – A4 – C5 – E5</strong>.<br><br>Compare the sound of the lines versus the spaces below — notice how both stacks climb in smooth <strong>3rds</strong>, creating bright, open arpeggios.',
        staff: { midis: [65, 69, 72, 76], stacked: false, clef: 'treble' },
        piano: { startMidi: 60, octaves: 2, highlights: [65, 69, 72, 76], rootMidi: 60 },
        audio: [
          { label: '♪ Treble spaces: F4 – A4 – C5 – E5', play: { kind: 'scale', midis: [65, 69, 72, 76] } },
          { label: '♪ Compare lines: E4 – G4 – B4 – D5 – F5', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } }
        ],
        tip: '<strong>Sight-reading shortcut:</strong> A note perched inside the top space is <strong>E5</strong> — one octave above the bottom line <strong>E4</strong>.'
      },
      {
        title: 'Middle C & ledger lines',
        body: 'Melodies constantly wander below Line 1 (E4) and above Line 5 (F5). Instead of cluttering the page with extra full-width lines, composers draw short floating shelves called <strong>ledger lines</strong>.<br><br>One ledger line below the treble staff gives you the most famous landmark in music: <strong>Middle C (C4)</strong>. Stepping up lands on <strong>D4</strong> (hanging right beneath the bottom line) and then <strong>E4</strong> (Line 1). Above the staff, the first ledger line is <strong>A5</strong>.',
        staff: { midis: [60, 62, 64, 77, 79, 81], stacked: false, clef: 'treble' },
        piano: { startMidi: 60, octaves: 2, highlights: [60, 64, 77, 81], rootMidi: 60 },
        audio: [
          { label: '♪ Below staff: C4 → D4 → E4', play: { kind: 'scale', midis: [60, 62, 64] } },
          { label: '♪ Top of staff: F5 → G5 → A5', play: { kind: 'scale', midis: [77, 79, 81] } }
        ],
        tip: 'Memorize three instant pins on the treble staff: <strong>C4</strong> (ledger line below), <strong>G4</strong> (clef curl, Line 2), and <strong>C5</strong> (3rd space). Every nearby note is just one or two steps away.'
      },
      {
        title: 'Read shapes: Steps vs. Skips',
        body: 'Fluent sight-readers do <em>not</em> spell every single letter from scratch — they read the <strong>shape of motion</strong> between neighboring noteheads:<br>• <strong>Step (2nd):</strong> Line → next space, or space → next line. Adjacent white keys.<br>• <strong>Skip (3rd):</strong> Line → next line, or space → next space. Skip one white key.<br><br>Once you name the first note, simply follow the steps and skips like a contour line on a hiking map.',
        staff: { midis: [64, 65, 67, 71, 72], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Steps: E4 – F4 – G4 – A4 – B4', play: { kind: 'scale', midis: [64, 65, 67, 69, 71] } },
          { label: '♪ Skips: E4 – G4 – B4 (triad)', play: { kind: 'scale', midis: [64, 67, 71] } },
          { label: '♪ Mixed: E4→F4→G4→B4→C5', play: { kind: 'scale', midis: [64, 65, 67, 71, 72] } }
        ],
        tip: '<strong>Common trap:</strong> Reading every note letter in isolation slows you to a crawl. Spot the <em>landmark note</em> once, then let line-to-space (step) and line-to-line (skip) shapes guide your fingers automatically.'
      },
      {
        title: 'Check 1: Decode the G-clef landmark',
        quiz: {
          prompt: 'Which note sits on the <strong>2nd line from the bottom</strong> (the line circled by the treble clef spiral)?',
          options: ['E4', 'G4', 'B4', 'F4'],
          answer: 1,
          explain: 'The treble clef is called the G clef because its inner curl wraps directly around G4 on the second line from the bottom.'
        }
      },
      {
        title: 'Check 2: Map the bottom three treble lines',
        pianoQuiz: {
          prompt: 'Tap the <strong>bottom three lines</strong> of the treble staff from lowest to highest: <strong>E, G, and B</strong>.',
          target: [64, 67, 71],
          explain: 'Nice! E4 (Line 1), G4 (Line 2), and B4 (Line 3) form an E minor triad stacked neatly across three consecutive lines.'
        }
      }
    ]
  },

  'rm-bass-grand': {
    duration: '5 min',
    slides: [
      {
        title: 'The Bass (F) clef maps the low register',
        body: 'Low basslines, left-hand piano chords, cello lines, and baritone vocals would need a forest of ledger lines in treble clef. So musicians switch to the <strong>bass clef (F clef)</strong>.<br><br>Notice the two dots at the right of the clef curl: they straddle the <strong>4th line from the bottom</strong>, locking it as <strong>F3</strong> (the F below Middle C). From bottom to top, the five lines are <strong>G2 – B2 – D3 – F3 – A3</strong>.',
        staff: { midis: [43, 47, 50, 53, 57], stacked: false, clef: 'bass' },
        audio: [
          { label: '♪ Bass lines: G2 – B2 – D3 – F3 – A3', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } },
          { label: '♪ Anchor note: F3 (between the two dots)', play: { kind: 'degree', rootMidi: 53, semitones: 0 } }
        ],
        tip: '<strong>Quick mnemonic (bottom → top):</strong> <em>G</em>ood <em>B</em>urritos <em>D</em>on’t <em>F</em>all <em>A</em>part — and always verify Line 4 as <strong>F3</strong> between the dots.'
      },
      {
        title: 'Bass spaces spell A – C – E – G',
        body: 'The four spaces inside the bass clef read <strong>A2 – C3 – E3 – G3</strong> from bottom to top — spelling an entire A minor 7th chord straight up the staff.<br><br>Notice why beginners mix up treble and bass: <em>every note sits one line or space lower</em> in bass clef relative to treble (for example, treble bottom line is E4, while bass bottom line is G2).',
        staff: { midis: [45, 48, 52, 55], stacked: false, clef: 'bass' },
        piano: { startMidi: 43, octaves: 2, highlights: [45, 48, 52, 55], rootMidi: 48 },
        audio: [
          { label: '♪ Bass spaces: A2 – C3 – E3 – G3', play: { kind: 'scale', midis: [45, 48, 52, 55] } },
          { label: '♪ Compare lines: G2 – B2 – D3 – F3 – A3', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }
        ],
        tip: '<strong>Space shortcut:</strong> <em>A</em>ll <em>C</em>ows <em>E</em>at <em>G</em>rass. Lock in the 2nd space as <strong>C3</strong> — one full octave below Middle C!'
      },
      {
        title: 'The Grand Staff & the Middle C bridge',
        body: 'Keyboardists read both clefs stacked together as the <strong>Grand Staff</strong> — treble on top (usually right hand) and bass on bottom (usually left hand), joined by a vertical bar and brace.<br><br>The two staves aren’t separate worlds: <strong>Middle C (C4)</strong> sits on the single ledger line right between them! Walking straight up from G3 (top space of bass) through A3, B3, <strong>C4</strong>, D4, E4, to G4 connects the two staves into one continuous 11-line ladder.',
        staff: { midis: [55, 57, 59, 60, 62, 64, 67], stacked: false, clef: 'grand' },
        piano: { startMidi: 48, octaves: 2, highlights: [57, 59, 60, 62, 64], rootMidi: 60 },
        audio: [
          { label: '♪ Cross the bridge: G3 → A3 → B3 → C4 → D4 → E4 → G4', play: { kind: 'scale', midis: [55, 57, 59, 60, 62, 64, 67] } }
        ],
        tip: 'Because <strong>Middle C</strong> floats in the exact center between the staves, it is drawn <em>near the top</em> of the bass staff or <em>near the bottom</em> of the treble staff depending on which hand plays it.'
      },
      {
        title: 'Symmetric landmarks across both hands',
        body: 'Here is a pro sight-reading secret: the Grand Staff is <strong>mirror-symmetric around Middle C (C4)</strong>.<br>• <strong>5th above C4</strong> = treble Line 2 (<strong>G4</strong>, the G-clef spiral).<br>• <strong>5th below C4</strong> = bass Line 4 (<strong>F3</strong>, between the F-clef dots).<br>• <strong>Octave above C4</strong> = treble Space 3 (<strong>C5</strong>).<br>• <strong>Octave below C4</strong> = bass Space 2 (<strong>C3</strong>).<br><br>Play the two-handed C major chord below and hear how those landmarks span a rich, balanced register.',
        staff: { midis: [48, 55, 60, 64, 67], stacked: true, clef: 'grand' },
        audio: [
          { label: '♪ Hear Grand Staff voicing (C3–G3 | C4–E4–G4)', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } },
          { label: '♪ Broken arpeggio: bass → treble', play: { kind: 'scale', midis: [48, 55, 60, 64, 67] } }
        ],
        tip: '<strong>Common trap:</strong> Reading the bass clef with treble mnemonics. Before playing measure 1, glance at both clefs and mentally ping <strong>F3</strong> (left hand) and <strong>G4</strong> (right hand).'
      },
      {
        title: 'Check 1: Find the bass-clef anchor',
        quiz: {
          prompt: 'Which note sits on the <strong>4th line from the bottom</strong> of the bass clef (between the two F-clef dots)?',
          options: ['G2', 'D3', 'F3', 'A3'],
          answer: 2,
          explain: 'The bass clef is also called the F clef because its two dots frame F3 — the F one fifth below Middle C.'
        }
      },
      {
        title: 'Check 2: Build the bottom three bass lines',
        pianoQuiz: {
          prompt: 'Tap the pitch classes for the <strong>bottom three lines</strong> of the bass clef (<strong>G, B, and D</strong>).',
          target: [55, 59, 62],
          explain: 'Spot on! G2 (Line 1), B2 (Line 2), and D3 (Line 3) spell a G major triad across the bottom three bass lines.'
        }
      }
    ]
  },

  'rm-note-values': {
    duration: '4–5 min',
    slides: [
      {
        title: 'The note-value tree: splitting beats in half',
        body: 'In <strong>4/4 time</strong> (four quarter-note beats per measure), every rhythmic symbol has a clean 2-to-1 ratio to the next smaller symbol:<br>• <strong>Whole note (open oval, no stem):</strong> <strong>4 beats</strong>.<br>• <strong>Half note (open oval + stem):</strong> <strong>2 beats</strong>.<br>• <strong>Quarter note (filled oval + stem):</strong> <strong>1 beat</strong>.<br>• <strong>Eighth note (filled oval + stem + flag/beam):</strong> <strong>½ beat</strong>.<br><br>Tap your foot steadily while comparing all four speeds against the same 4-beat bar.',
        staff: { midis: [64, 64, 64, 64], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Whole (4 beats): 1 . . .', play: { kind: 'rhythm', pattern: [3, 0, 0, 0], bpm: 96, subdivision: 1 } },
          { label: '♪ Halves (2+2): 1 . 3 .', play: { kind: 'rhythm', pattern: [3, 0, 2, 0], bpm: 96, subdivision: 1 } },
          { label: '♪ Quarters (1 each): 1 2 3 4', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 96, subdivision: 1 } },
          { label: '♪ Eighths (½ each): 1&2&3&4&', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 2 } }
        ],
        tip: '<strong>Beaming rule:</strong> Eighth notes are usually grouped by beat with horizontal beams so your eye immediately sees where beats 1, 2, 3, and 4 fall.'
      },
      {
        title: 'Rests: reading intentional silence',
        body: 'Every note value has a matching <strong>rest symbol</strong> that tells you how many beats to stay silent:<br>• <strong>Whole rest (hanging block):</strong> Hangs <em>down</em> from Line 4 (full measure silent; “whole” hole in the ceiling).<br>• <strong>Half rest (sitting block):</strong> Sits <em>on top</em> of Line 3 (2 beats; looks like a “hat”).<br>• <strong>Quarter rest (zigzag mark):</strong> Squiggly lightning bolt (1 beat).<br>• <strong>Eighth rest (flagged slash):</strong> Diagonal slash with a single flag (½ beat).<br><br>Compare the solid groove below against the airy version with rests carved out.',
        staff: { midis: [60, 64, 67], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ No rests: steady 8ths', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 100, subdivision: 2 } },
          { label: '♪ With rests: 1 – (& 2 &) 3 – (& 4 &)', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 100, subdivision: 2 } }
        ],
        tip: '<strong>Sight-reading trick:</strong> Never skip rests in your head — <em>count them out loud</em> (“1 – rest – 3 – 4”). Silence is what gives a rhythm its pocket.'
      },
      {
        title: 'Augmentation dots: add half the value',
        body: 'A small dot placed <strong>directly to the right</strong> of a notehead increases its duration by <strong>50% (half of its own value)</strong>:<br>• <strong>Dotted half note (half + dot):</strong> 2 + 1 = <strong>3 beats</strong>.<br>• <strong>Dotted quarter note (quarter + dot):</strong> 1 + ½ = <strong>1½ beats</strong> (pair it with an eighth note to fill 2 full beats!).<br><br>Hear how the dotted quarter + eighth creates that classic sweeping, forward-leaning pulse.',
        staff: { midis: [67, 67, 64, 64], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Dotted half + quarter (3 + 1)', play: { kind: 'rhythm', pattern: [3, 0, 0, 1], bpm: 98, subdivision: 1 } },
          { label: '♪ Dotted quarter + eighth + half (1½ + ½ + 2)', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 2, 0, 0, 0], bpm: 98, subdivision: 2 } }
        ],
        tip: '<strong>Watch the dot position:</strong> A dot to the <em>right</em> adds duration (dotted rhythm). A dot <em>above or below</em> means play short (<em>staccato</em>).'
      },
      {
        title: 'Ties: sustaining across beats & barlines',
        body: 'A <strong>tie</strong> is a curved line joining two noteheads of the <strong>exact same pitch</strong>. You strike the first note once and hold it silently through the second note’s value — combining their durations into one continuous sound.<br><br>Ties are essential whenever a held note needs to cross the invisible center of a bar or stretch right over a <strong>barline</strong> into the next measure. Compare the tied pulse below with a re-attacked beat.',
        staff: { midis: [64, 67, 69, 71], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Tied (no re-attack on beat 3)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 0, 0, 2, 1], bpm: 102, subdivision: 2 } },
          { label: '♪ Untied (re-attack on beat 3)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 3, 0, 2, 1], bpm: 102, subdivision: 2 } }
        ],
        tip: '<strong>Tie vs. Slur:</strong> Same pitch = <strong>tie</strong> (hold as one long note). Different pitches = <strong>slur</strong> (play smoothly connected, no gap).'
      },
      {
        title: 'Time signatures & triplets on the page',
        body: 'The stacked pair of numbers right after the clef is the <strong>time signature</strong>: the top number tells you <em>how many</em> beats fit in a bar; the bottom tells you <em>which note</em> equals one beat.<br>• <strong><code>4/4</code>:</strong> 4 quarter-note beats per bar (standard rock/pop grid).<br>• <strong><code>3/4</code>:</strong> 3 quarter-note beats per bar (waltz sway).<br>• <strong><code>6/8</code>:</strong> 6 eighth-note pulses grouped into <strong>2 big waves of 3</strong>.<br>• <strong>Triplet (<code>3</code> bracket):</strong> Squeezes <strong>3 equal notes</strong> into the space normally held by 2.',
        audio: [
          { label: '♪ 6/8 written feel (3 + 3)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2, groups: [3, 3, 3, 3] } },
          { label: '♪ 3/4 waltz (ONE–two–three)', play: { kind: 'rhythm', pattern: [3, 1, 1, 3, 1, 1], bpm: 112, subdivision: 1 } }
        ],
        tip: '<strong>Triplet cue:</strong> Chant <em>“tri-po-let, tri-po-let”</em> smoothly against a steady foot tap — three even notes per single beat.'
      },
      {
        title: 'Check 1: Dot duration math',
        quiz: {
          prompt: 'In 4/4 time, how many beats does a <strong>dotted quarter note (♩.)</strong> last?',
          options: ['1 beat', '1½ beats', '2 beats', '3 beats'],
          answer: 1,
          explain: 'A quarter note is 1 beat; the dot adds half of its value (½ beat), giving 1 + ½ = 1½ beats total.'
        }
      },
      {
        title: 'Check 2: Ties vs. slurs',
        quiz: {
          prompt: 'You see a curved arc connecting a <strong>C4 quarter note</strong> on beat 4 directly to a <strong>C4 half note</strong> on beat 1 of the next measure. What should you play?',
          options: [
            'Strike C4 twice with a gentle breath between them',
            'Strike C4 once and hold it for 3 full beats across the barline',
            'Play C4 short (staccato) and jump to the next note',
            'Skip the first C4 and enter on beat 1'
          ],
          answer: 1,
          explain: 'Because both notes share the exact same pitch (C4), the curve is a tie — add 1 + 2 = 3 beats and sustain smoothly without re-attacking.'
        }
      }
    ]
  },

  'rm-key-sigs': {
    duration: '5 min',
    slides: [
      {
        title: 'Why key signatures exist',
        body: 'Imagine reading a song in D major where <em>every single</em> F and C on the page had a tiny <code>♯</code> jammed next to it. Visual chaos! Instead, composers stamp the repeating sharps or flats once at the start of every staff line — right after the clef — as a <strong>key signature</strong>.<br><br>Every sharp or flat in the key signature automatically applies to <strong>that letter in every octave</strong> across the entire piece. Listen to D major with its two sharps (F♯, C♯) versus accidentally leaving them natural.',
        staff: { midis: [62, 64, 66, 67, 69, 71, 73, 74], stacked: false, clef: 'treble' },
        piano: { startMidi: 60, octaves: 2, highlights: [62, 64, 66, 67, 69, 71, 73, 74], rootMidi: 62 },
        audio: [
          { label: '♪ D major WITH F♯ & C♯ (right)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
          { label: '♪ D without sharps (sounds D Dorian)', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74] } }
        ],
        tip: 'Key signatures save your eyes: learn the <em>order</em> once and you can instantly read any major or minor key in seconds.'
      },
      {
        title: 'Order of Sharps: F – C – G – D – A – E – B',
        body: 'Sharps <strong>always</strong> appear in the exact same order, climbing in fifths: <strong>F♯ – C♯ – G♯ – D♯ – A♯ – E♯ – B♯</strong>. One sharp always means F♯; two sharps always means F♯ and C♯.<br><br><strong>Instant key-finder trick:</strong> Look at the <em>last (rightmost) sharp</em> and step <strong>one half step up</strong> — that note names the Major key!<br>• 1♯ (F♯) → half step up = <strong>G Major</strong>.<br>• 2♯ (F♯, C♯) → half step up = <strong>D Major</strong>.<br>• 3♯ (F♯, C♯, G♯) → half step up = <strong>A Major</strong>.',
        staff: { midis: [66, 67, 73, 74], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ G major (1♯: F♯)', play: { kind: 'scale', midis: [67, 69, 71, 72, 74, 76, 78, 79] } },
          { label: '♪ D major (2♯: F♯, C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
          { label: '♪ A major (3♯: F♯, C♯, G♯)', play: { kind: 'scale', midis: [69, 71, 73, 74, 76, 78, 80, 81] } }
        ],
        tip: '<strong>Mnemonic:</strong> <em>F</em>ather <em>C</em>harles <em>G</em>oes <em>D</em>own <em>A</em>nd <em>E</em>nds <em>B</em>attle. (And read it backward for flats!)'
      },
      {
        title: 'Order of Flats: B – E – A – D – G – C – F',
        body: 'Flats always appear in the <em>exact reverse order</em>: <strong>B♭ – E♭ – A♭ – D♭ – G♭ – C♭ – F♭</strong>.<br><br><strong>Instant flat-key trick:</strong> With two or more flats, the <strong>second-to-last flat</strong> literally names the Major key! (Just memorize that 1 flat = <strong>F Major</strong>.)<br>• 1♭ (B♭) → <strong>F Major</strong>.<br>• 2♭ (B♭, E♭) → <strong>B♭ Major</strong>.<br>• 3♭ (B♭, E♭, A♭) → <strong>E♭ Major</strong>.',
        staff: { midis: [65, 67, 69, 70, 72, 74, 76, 77], stacked: false, clef: 'treble', preferFlats: true },
        audio: [
          { label: '♪ F major (1♭: B♭)', play: { kind: 'scale', midis: [65, 67, 69, 70, 72, 74, 76, 77] } },
          { label: '♪ B♭ major (2♭: B♭, E♭)', play: { kind: 'scale', midis: [58, 60, 62, 63, 65, 67, 69, 70] } },
          { label: '♪ E♭ major (3♭: B♭, E♭, A♭)', play: { kind: 'scale', midis: [63, 65, 67, 68, 70, 72, 74, 75] } }
        ],
        tip: '<strong>Mnemonic:</strong> <em>B</em>attle <em>E</em>nds <em>A</em>nd <em>D</em>own <em>G</em>oes <em>C</em>harles’ <em>F</em>ather — the first four letters even spell <strong>BEAD</strong>.'
      },
      {
        title: 'Accidentals, Naturals (♮) & the Barline Rule',
        body: 'When a composer wants a temporary note outside the key signature, they write an <strong>accidental</strong> (<code>♯</code>, <code>♭</code>, or <strong>natural <code>♮</code></strong>) directly in front of the notehead. A natural sign <em>cancels</em> a sharp or flat and returns the note to its plain white key.<br><br><strong>The Barline Rule:</strong><br>• An accidental stays active for the <strong>rest of that single measure</strong>, in that <strong>exact octave only</strong>.<br>• Crossing the vertical <strong>barline</strong> automatically cancels temporary accidentals and resets back to the key signature.',
        staff: { midis: [65, 66, 65, 67], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Hear F♮ → F♯ → F♮ (natural resets tension)', play: { kind: 'scale', midis: [65, 66, 65, 67] } }
        ],
        tip: '<strong>Courtesy accidentals:</strong> If a previous bar had an F♯, editors sometimes print <code>(♮)</code> in parentheses in the next bar just to remind your eyes that F is natural again.'
      },
      {
        title: 'Check 1: Decode a 3-sharp key signature',
        quiz: {
          prompt: 'A chart shows <strong>3 sharps (F♯, C♯, G♯)</strong> in the key signature. Using the sharp-key rule, which <strong>Major key</strong> is it?',
          options: ['G Major', 'D Major', 'A Major', 'E Major'],
          answer: 2,
          explain: 'The rightmost sharp is G♯. Stepping one half step up from G♯ lands directly on A Major.'
        }
      },
      {
        title: 'Check 2: Build the D major key signature',
        pianoQuiz: {
          prompt: 'Tap the <strong>two sharp notes</strong> that belong in the key signature of <strong>D Major</strong>.',
          target: [61, 66],
          explain: 'Yes! Following the order of sharps (F–C–G–D–A–E–B), the first two sharps are F♯ and C♯.'
        }
      }
    ]
  },

  'rm-lead-sheets': {
    duration: '4–5 min',
    slides: [
      {
        title: 'What is a lead sheet?',
        body: 'In jazz, pop, indie, and worship bands, players rarely read a fully engraved grand staff. Instead they read a <strong>lead sheet</strong> — a streamlined roadmap showing just three layers:<br>• <strong>Top:</strong> The single-line melody (or hook).<br>• <strong>Above the staff:</strong> <strong>Chord symbols</strong> like <code>Cmaj7</code>, <code>Am7/G</code>, and <code>Fadd9</code>.<br>• <strong>Rhythm slashes (<code>/ / / /</code>):</strong> Play your own voicing on each beat in the pocket of the band.',
        staff: { midis: [60, 64, 67, 71], stacked: true, clef: 'treble' },
        audio: [
          { label: '♪ Hear Cmaj7 chord block', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Hear 4-beat comping feel', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 96, subdivision: 1 } }
        ],
        tip: '<strong>Slash notation:</strong> Four slanted slashes in a measure mean “keep grooving this chord for 4 beats.” No slash change? Keep holding the previous chord symbol.'
      },
      {
        title: 'Decoding chord symbols fast',
        body: 'Read every chord symbol from <strong>left to right</strong> in three quick chunks: <em>Root → Quality → Color</em>.<br>• <strong><code>Cmaj7</code>:</strong> C major triad + major 7th (<strong>C–E–G–B</strong>). Bright, lush shimmer.<br>• <strong><code>Dm7</code>:</strong> D minor triad + minor 7th (<strong>D–F–A–C</strong>). Warm and velvet.<br>• <strong><code>G7</code>:</strong> G major triad + minor 7th (<strong>G–B–D–F</strong>). Strong dominant pull.<br>• <strong><code>Fadd9</code>:</strong> F major triad + the 9th/2nd on top (<strong>F–A–C–G</strong>) — <em>no 7th</em>!',
        staff: { midis: [60, 64, 67, 71], stacked: true, clef: 'treble' },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67, 71], rootMidi: 60 },
        audio: [
          { label: '♪ Cmaj7 (1–3–5–7)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Fadd9 (1–3–5–9, no 7th)', play: { kind: 'chord', midis: [65, 69, 72, 79] } },
          { label: '♪ Dm7 → G7 → Cmaj7', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } }
        ],
        tip: '<strong>Common trap:</strong> <code>Fadd9</code> is <em>not</em> <code>F9</code>. The word <strong>add</strong> skips the 7th entirely, giving an airy indie-pop sparkle instead of bluesy dominance.'
      },
      {
        title: 'Slash chords: chord on top, bass on bottom',
        body: 'When a chart shows a slash like <strong><code>Am7/G</code></strong>, <strong><code>C/E</code></strong>, or <strong><code>G/B</code></strong>, read it aloud as <em>“chord OVER bass note”</em>:<br>• <strong>Left of <code>/</code>:</strong> The chord your upper fingers/guitar voice (<code>Am7</code> = A–C–E–G).<br>• <strong>Right of <code>/</code>:</strong> The <strong>lowest sounding bass note</strong> (<code>G</code>).<br><br>Songwriters use slash chords to create silky, stepwise descending basslines while keeping the harmony open and connected. Listen to <code>Am7 → Am7/G → Fadd9</code> below.',
        staff: { midis: [55, 57, 60, 64], stacked: true, clef: 'grand' },
        audio: [
          { label: '♪ Hear Am7 → Am7/G → Fadd9', play: { kind: 'progression', chords: [[57, 60, 64, 67], [55, 57, 60, 64], [53, 57, 60, 67]] } }
        ],
        tip: '<strong>Bass-line eye trick:</strong> Scan only the bass notes after the slash first — you’ll often spot a smooth scale walk like <strong>C → B → A → G → F</strong> hiding under the chords.'
      },
      {
        title: 'Navigation signs: repeats, endings & jumps',
        body: 'Charts pack a full 4-minute song onto one page using compact <strong>road signs</strong>:<br>• <strong><code>||: ... :||</code> (Repeat sign):</strong> Double bars with two dots — bounce back to the facing <code>||:</code> and play the section again.<br>• <strong>1st & 2nd endings (<code>1.</code> / <code>2.</code>):</strong> First pass takes bracket 1; on the repeat, skip bracket 1 and jump into bracket 2.<br>• <strong><code>D.C. al Coda</code>:</strong> Go back to the very top (<em>Da Capo</em>), then jump forward to the <code>⊕</code> Coda tag at the sign.<br>• <strong><code>N.C.</code>:</strong> <em>No Chord</em> — stop comping and leave clean air for drums or vocals.',
        staff: { midis: [60, 64, 67], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Hear 4-bar repeat loop: Cmaj7 → Am7/G → Fadd9 → G7', play: { kind: 'progression', chords: [[60, 64, 67, 71], [55, 57, 60, 64], [53, 57, 60, 67], [55, 59, 62, 65]] } }
        ],
        tip: '<strong>Before count-in:</strong> Always trace repeats, 1st/2nd endings, and Codas with your eyes first. That 10-second scan saves you from getting lost mid-song!'
      },
      {
        title: 'Check 1: Read a slash chord symbol',
        quiz: {
          prompt: 'You see the chord symbol <strong><code>Am7/G</code></strong> on a lead sheet. What does it tell the band to play?',
          options: [
            'Alternate between an Am7 chord and a G major chord',
            'Play an Am7 chord with G as the lowest sounding bass note',
            'Play a G major chord with an A minor triad layered below it',
            'Drop the 7th from Am7 and stop on G'
          ],
          answer: 1,
          explain: 'In any slash chord, the symbol to the left (Am7) is the upper harmony and the letter to the right (/G) is the lowest bass note.'
        }
      },
      {
        title: 'Check 2: Voice Cmaj7 from a lead sheet',
        pianoQuiz: {
          prompt: 'Your lead sheet shows <strong><code>Cmaj7</code></strong>. Tap the four notes of <strong>Cmaj7</strong>: <strong>C, E, G, and B</strong>.',
          target: [60, 64, 67, 71],
          explain: 'Clean voicing! C–E–G–B (1–3–5–7) gives Cmaj7 its signature warm, shimmering glow.'
        }
      }
    ]
  },

  'rm-score-dynamics': {
    duration: '4–5 min',
    slides: [
      {
        title: 'Dynamic markings: pp to ff',
        body: 'Pitch and rhythm tell you <em>what</em> and <em>when</em> to play — <strong>dynamics</strong> tell you <em>how softly or powerfully</em> to shape the phrase. Score markings use classic Italian abbreviations:<br>• <strong><code>pp</code> (pianissimo):</strong> Very soft whisper.<br>• <strong><code>p</code> (piano):</strong> Soft, intimate.<br>• <strong><code>mp</code> / <code>mf</code>:</strong> Medium soft / medium loud (conversational center).<br>• <strong><code>f</code> (forte):</strong> Strong and resonant.<br>• <strong><code>ff</code> (fortissimo):</strong> Very loud, full climax.<br><br>Compare the gentle hush of <code>p</code> against the bold lift of <code>f</code> and a gradual swell below.',
        staff: { midis: [60, 62, 64, 67, 69], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Soft phrase (p)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], velocity: 0.34 } },
          { label: '♪ Bold phrase (f)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], velocity: 0.96 } },
          { label: '♪ Crescendo swell (p → f)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
        ],
        tip: 'Dynamics are <strong>relative</strong>, not fixed decibels: a solo guitar’s <em>ff</em> is much quieter than a brass section’s <em>ff</em> — match the room and emotion.'
      },
      {
        title: 'Hairpins & tempo markings (BPM)',
        body: 'Two horizontal wedge lines — called <strong>hairpins</strong> — show gradual volume motion across a phrase:<br>• <strong><code>&lt;</code> (<code>cresc.</code> / crescendo):</strong> Grow gradually louder.<br>• <strong><code>&gt;</code> (<code>decresc.</code> / <code>dim.</code>):</strong> Fade gradually softer.<br><br>At the top-left of measure 1 sits the <strong>tempo marking</strong>, written as a feel word (<em>Andante</em> = walking pace, <em>Allegro</em> = brisk) and/or an exact metronome speed like <strong><code>♩ = 120 BPM</code></strong> (beats per minute).',
        staff: { midis: [60, 64, 67, 71, 72], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Andante (~76 BPM)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 76, subdivision: 1 } },
          { label: '♪ Allegro (~124 BPM)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 124, subdivision: 1 } },
          { label: '♪ Swelling line (cresc.)', play: { kind: 'scale', midis: [60, 64, 67, 71, 72], crescendo: true } }
        ],
        tip: '<strong>Pro phrasing tip:</strong> When you see a crescendo hairpin, resist jumping straight to <em>f</em> on note 1. Save your peak energy for the <em>target note</em> at the open mouth of the wedge.'
      },
      {
        title: 'Articulation: staccato, legato & accents',
        body: 'Articulation markings sculpt the <em>attack, length, and connection</em> of every note:<br>• <strong>Staccato (dot above/below notehead):</strong> Play crisp, light, and detached — leaving air after each note.<br>• <strong>Legato / Slur (curved line across different pitches):</strong> Play smoothly connected with zero gap.<br>• <strong>Tenuto (short horizontal dash <code>–</code>):</strong> Hold the note for its <em>full</em> value with gentle weight.<br>• <strong>Accent (<code>&gt;</code> over a note):</strong> Strike with sharper punch.<br><br>Contrast the clipped, bouncy rhythm below with the smooth legato phrase.',
        staff: { midis: [64, 67, 69, 71], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Staccato feel (crisp, separated)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 112, subdivision: 2 } },
          { label: '♪ Legato phrase (smoothly connected)', play: { kind: 'scale', midis: [64, 67, 69, 71], velocity: 0.72 } }
        ],
        tip: '<strong>Classic beginner trap:</strong> A <em>staccato dot</em> sits <strong>above or below</strong> the notehead (changes shortness). A <em>rhythm dot</em> sits <strong>to the right</strong> (adds 50% duration).'
      },
      {
        title: 'Fermatas, ritardando & expressive stops',
        body: 'At emotional peaks or final cadences, scores bend strict time to breathe like a human voice:<br>• <strong>Fermata (bird’s-eye curve over a dot):</strong> Hold the note or rest <em>longer than written</em> until released.<br>• <strong><code>rit.</code> (ritardando):</strong> Gradually slow down.<br>• <strong><code>a tempo</code>:</strong> Snap right back to the original BPM after a slowdown.<br>• <strong><code>sfz</code> (sforzando):</strong> Sudden dramatic punch on a single note or chord.',
        staff: { midis: [60, 64, 67, 72], stacked: true, clef: 'grand' },
        audio: [
          { label: '♪ Cadence into held chord (fermata feel)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67, 72]], beat: 1.05 } }
        ],
        tip: 'In live groups, a <strong>fermata</strong> is the moment to lift your eyes off the page and watch the conductor, singer, or drummer for the clean cut-off.'
      },
      {
        title: 'Check 1: Spot the right dynamic order',
        quiz: {
          prompt: 'Which sequence orders dynamics from <strong>softest to loudest</strong>?',
          options: [
            'p → pp → mf → f → ff',
            'pp → p → mp → mf → f → ff',
            'pp → mp → p → f → mf → ff',
            'mp → pp → p → mf → ff → f'
          ],
          answer: 1,
          explain: 'Correct! From softest whisper to biggest climax: pp (very soft) → p (soft) → mp (medium soft) → mf (medium loud) → f (loud) → ff (very loud).'
        }
      },
      {
        title: 'Check 2: Staccato dot vs. rhythm dot',
        quiz: {
          prompt: 'You spot a small dot centered <strong>directly above a quarter notehead</strong>. What does it tell you to do?',
          options: [
            'Hold the note for 1½ beats (dotted quarter)',
            'Play the note short and detached (staccato)',
            'Hold the note until the conductor releases it',
            'Repeat the measure from the beginning'
          ],
          answer: 1,
          explain: 'A dot placed above or below the notehead means staccato (short and detached). Only a dot to the right of the notehead lengthens its duration.'
        }
      }
    ]
  }
};
