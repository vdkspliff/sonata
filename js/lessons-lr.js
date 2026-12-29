/**
 * Sonata v2.0 — Reading & Notation Side-Track (LR) Micro-Step Lessons (7 lessons: L56–L62)
 * Unlockable immediately after Phase 1. Inline SVG rhythm/rest glyphs (zero broken Unicode).
 */

const NOTE_TREE_SVG = `<div class="svg-notation-row" aria-label="Note value symbols">
  <span class="svg-glyph-item"><svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="13" cy="20" rx="7.5" ry="5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg><span>Whole (4)</span></span>
  <span class="svg-glyph-item"><svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="11" cy="24" rx="6.5" ry="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="17" y1="23" x2="17" y2="5" stroke="currentColor" stroke-width="2.1"/></svg><span>Half (2)</span></span>
  <span class="svg-glyph-item"><svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="11" cy="24" rx="6.5" ry="4.5" fill="currentColor"/><line x1="17" y1="23" x2="17" y2="5" stroke="currentColor" stroke-width="2.1"/></svg><span>Quarter (1)</span></span>
  <span class="svg-glyph-item"><svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="10" cy="24" rx="6" ry="4.2" fill="currentColor"/><line x1="15.5" y1="23" x2="15.5" y2="5" stroke="currentColor" stroke-width="2.1"/><path d="M15.5 6 C21 9 22 14 19 18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg><span>Eighth (½)</span></span>
</div>`;

const REST_ROW_SVG = `<div class="svg-notation-row" aria-label="Rest symbols">
  <span class="svg-glyph-item"><svg width="32" height="26" viewBox="0 0 32 26"><line x1="4" y1="8" x2="28" y2="8" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><rect x="10" y="8" width="12" height="6" fill="currentColor"/></svg><span>Whole (4)</span></span>
  <span class="svg-glyph-item"><svg width="32" height="26" viewBox="0 0 32 26"><line x1="4" y1="18" x2="28" y2="18" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><rect x="10" y="12" width="12" height="6" fill="currentColor"/></svg><span>Half (2)</span></span>
  <span class="svg-glyph-item"><svg width="24" height="26" viewBox="0 0 24 26"><path d="M9 4 L15 10 L10 15 L15 20 C12 19 9 20 10 23" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Quarter (1)</span></span>
  <span class="svg-glyph-item"><svg width="24" height="26" viewBox="0 0 24 26"><circle cx="9" cy="9" r="2.6" fill="currentColor"/><path d="M11 10 C13 11 15 9 16 7 L11 22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg><span>Eighth (½)</span></span>
</div>`;

export const LESSONS_LR = {
  'rm-treble': {
    duration: '4 min',
    slides: [
      {
        title: 'The 5-line staff & G clef',
        body: 'Count lines from the bottom up. The <strong>treble clef</strong> spiral wraps <strong>G4</strong> (line 2), locking lines <strong>E–G–B–D–F</strong>.',
        staff: { midis: [64, 67, 71, 74, 77], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Treble lines: E4–G4–B4–D5–F5', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } }
        ]
      },
      {
        title: 'Spaces spell F – A – C – E',
        body: 'Sitting neatly inside the four gaps from bottom to top are <strong>F4 – A4 – C5 – E5</strong>.',
        staff: { midis: [65, 69, 72, 76], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Treble spaces: F–A–C–E', play: { kind: 'scale', midis: [65, 69, 72, 76] } }
        ]
      },
      {
        title: 'Steps vs. skips',
        body: '<strong>Step:</strong> line → next space (adjacent white key). <strong>Skip:</strong> line → next line (skip a key).',
        compareMode: true,
        audio: [
          { label: 'A: Steps (E–F–G–A–B)', play: { kind: 'scale', midis: [64, 65, 67, 69, 71] } },
          { label: 'B: Skips (E–G–B)', play: { kind: 'scale', midis: [64, 67, 71] } }
        ]
      },
      {
        title: 'Pin the G-clef anchor',
        guidedTouch: {
          instruction: 'Tap <strong>G4</strong> — the anchor note circled by the treble clef spiral.',
          heldMidis: [],
          targetMidi: 67,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'scale', midis: [67] },
          successText: 'G4 on line 2 unlocks every neighboring note instantly.'
        }
      },
      {
        title: 'Middle C ledger line',
        body: 'One short floating shelf below line 1 gives you <strong>Middle C (C4)</strong>, stepping straight up to D4 and E4.',
        staff: { midis: [60, 62, 64, 77, 79, 81], stacked: false, clef: 'treble' }
      },
      {
        title: 'Three instant pins',
        body: 'Memorize just <strong>C4</strong> (ledger line below), <strong>G4</strong> (line 2), and <strong>C5</strong> (space 3) — read everything else by shape.',
        tip: 'Every nearby note is just one or two steps away.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [64, 67, 71] } }
        ],
        quiz: {
          prompt: 'Was this line moving by steps or skipping in 3rds?',
          options: ['Stepwise (line-to-space)', 'Skipping in 3rds (line-to-line)', 'Repeating the exact same pitch', 'Half-step chromatic creep'],
          answer: 1,
          explain: 'E4 → G4 → B4 skips across three consecutive treble lines.'
        }
      },
      {
        title: 'Check 2: Bottom 3 treble lines',
        pianoQuiz: {
          prompt: 'Tap the bottom three treble lines: <strong>E, G, and B</strong>.',
          target: [64, 67, 71],
          explain: 'E4 (line 1), G4 (line 2), and B4 (line 3).'
        }
      }
    ]
  },

  'rm-bass-grand': {
    duration: '4 min',
    slides: [
      {
        title: 'The Bass (F) clef',
        body: 'Two dots straddle <strong>F3</strong> (line 4). From bottom to top, bass lines spell <strong>G2–B2–D3–F3–A3</strong>.',
        staff: { midis: [43, 47, 50, 53, 57], stacked: false, clef: 'bass' },
        audio: [
          { label: '♪ Bass lines: G2–B2–D3–F3–A3', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }
        ]
      },
      {
        title: 'Spaces spell A – C – E – G',
        body: 'The four bass spaces read <strong>A2 – C3 – E3 – G3</strong> — lock in space 2 as <strong>C3</strong>.',
        staff: { midis: [45, 48, 52, 55], stacked: false, clef: 'bass' }
      },
      {
        title: 'Bass spaces vs. treble spaces',
        body: 'Notice how bass clef lives comfortably down in the low register beneath Middle C.',
        compareMode: true,
        audio: [
          { label: 'A: Bass spaces (A2–C3–E3–G3)', play: { kind: 'scale', midis: [45, 48, 52, 55] } },
          { label: 'B: Treble spaces (F4–A4–C5–E5)', play: { kind: 'scale', midis: [65, 69, 72, 76] } }
        ]
      },
      {
        title: 'Pin the F-clef anchor',
        guidedTouch: {
          instruction: 'Tap <strong>F3</strong> — the anchor line framed by the two bass-clef dots.',
          heldMidis: [],
          targetMidi: 53,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'scale', midis: [53] },
          successText: 'F3 sits a perfect 5th below Middle C.'
        }
      },
      {
        title: 'The Grand Staff bridge',
        body: '<strong>Middle C (C4)</strong> sits on the single ledger line right between the bass and treble staves.',
        staff: { midis: [55, 57, 59, 60, 62, 64, 67], stacked: false, clef: 'grand' }
      },
      {
        title: 'Mirror symmetry around C4',
        body: '<strong>G4</strong> sits a 5th above C4; <strong>F3</strong> sits a 5th below C4; <strong>C5</strong> and <strong>C3</strong> mirror each octave.',
        staff: { midis: [48, 55, 60, 64, 67], stacked: true, clef: 'grand' }
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [43, 47, 50] } }
        ],
        quiz: {
          prompt: 'Which clef register did you just hear?',
          options: ['Low Bass Clef lines', 'High Treble Clef lines', 'High glassy black keys', 'Middle C unison repeat'],
          answer: 0,
          explain: 'G2–B2–D3 sits deep in the bass clef register.'
        }
      },
      {
        title: 'Check 2: Bottom 3 bass lines',
        pianoQuiz: {
          prompt: 'Tap the bottom three bass lines: <strong>G2 – B2 – D3</strong>.',
          target: [43, 47, 50],
          gradingMode: 'exactMidi',
          explain: 'G2 (line 1), B2 (line 2), and D3 (line 3).'
        }
      }
    ]
  },

  'rm-note-values': {
    duration: '4 min',
    slides: [
      {
        title: 'The note-value tree',
        body: `Each symbol cuts the previous duration cleanly in half inside 4/4 time.${NOTE_TREE_SVG}`,
        audio: [
          { label: '♪ Whole (4 beats)', play: { kind: 'rhythm', pattern: [3, 0, 0, 0], bpm: 96, subdivision: 1, groups: [4] } },
          { label: '♪ Halves (2 + 2)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0], bpm: 96, subdivision: 1, groups: [4] } },
          { label: '♪ Quarters (1 each)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 96, subdivision: 1, groups: [4] } }
        ]
      },
      {
        title: 'Beaming keeps beats visible',
        body: 'Eighth notes connect with horizontal beams inside each beat so your eye spots 1, 2, 3, and 4 immediately.',
        audio: [
          { label: '♪ Eighth notes (1 & 2 & 3 & 4 &)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Steady 8ths vs. carved rests',
        body: 'Hear how reading written rests carves real pocket out of the exact same 4/4 bar.',
        compareMode: true,
        audio: [
          { label: 'A: Steady 8ths (no rests)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 100, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: With carved rests', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 100, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Match every note to its rest',
        body: `Whole hangs down like a hole; half sits on top like a hat.${REST_ROW_SVG}`,
        tip: 'Count silent rests aloud in your head — never skip them.'
      },
      {
        title: 'Active sight-count drill',
        body: 'Watch each beamed pair light up as you count <em>“1–rest–&–2–&–3–rest–&”</em>.',
        audio: [
          { label: '♪ Practice bar @96 BPM', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 0], bpm: 96, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 96, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'Which note value filled this bar?',
          options: ['Whole notes', 'Half notes', 'Quarter notes', 'Eighth notes'],
          answer: 3,
          explain: 'Eight equal hits inside one 4-beat bar are eighth notes.'
        }
      },
      {
        title: 'Check 2: Spot the “hat” rest',
        quiz: {
          prompt: 'Which rest looks like a “hat” sitting on top of Line 3?',
          options: ['Whole rest (4 beats)', 'Half rest (2 beats)', 'Quarter rest (1 beat)'],
          answer: 1,
          explain: 'The half rest sits on top of Line 3 and holds 2 beats of silence.'
        }
      }
    ]
  },

  'rm-dots-ties-meters': {
    duration: '4 min',
    slides: [
      {
        title: 'Augmentation dots add 50%',
        body: 'A dot to the <strong>right</strong> of any note adds half its own value — dotted half = <strong>3 beats</strong>, dotted quarter = <strong>1½ beats</strong>.',
        audio: [
          { label: '♪ Dotted half + quarter (3 + 1)', play: { kind: 'rhythm', pattern: [3, 0, 0, 1], bpm: 98, subdivision: 1, groups: [4] } }
        ]
      },
      {
        title: 'Ties vs. slurs',
        body: 'A curved line between the <strong>same pitch</strong> is a <strong>tie</strong> (hold continuously). Between <strong>different pitches</strong>, it’s a smooth <strong>slur</strong>.',
        tip: 'Ties carry sustained notes cleanly across barlines.'
      },
      {
        title: 'Tied vs. re-attacked beat 3',
        body: 'Hear how tying across beat 3 removes the hit and lets the phrase glide.',
        compareMode: true,
        audio: [
          { label: 'A: Tied (held across beat 3)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 0, 0, 2, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: Untied (hit on beat 3)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 3, 0, 2, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Written time signatures',
        body: 'Top number = how many beats. Bottom = which note gets 1 beat (<strong>4/4</strong>, <strong>3/4</strong>, or <strong>6/8</strong>).',
        audio: [
          { label: '♪ 3/4 waltz (3 quarters)', play: { kind: 'rhythm', pattern: [3, 1, 1, 3, 1, 1], bpm: 112, subdivision: 1, groups: [3, 3] } }
        ]
      },
      {
        title: '6/8 grouped in threes',
        body: 'Two big rolling waves of three eighths per bar — watch the visualizer cluster cleanly into <strong>3 + 3</strong>.',
        audio: [
          { label: '♪ 6/8 (3 + 3 grouping)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Triplets (3 in the space of 2)',
        body: 'A <strong>3</strong> bracket squeezes three even notes into the time normally held by two — chant <em>“tri-po-let”</em>.',
        audio: [
          { label: '♪ Triplet sway (3-3-3-3)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 104, subdivision: 3, groups: [3, 3, 3, 3] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 0, 0, 2, 1], bpm: 102, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'What happened on beat 3?',
          options: ['Held across beat 3 (Tied)', 'Re-attacked on beat 3 (Untied)', '3/4 waltz pulse', '6/8 rolling sway'],
          answer: 0,
          explain: 'Silence on the attack slot of beat 3 holds the prior note smoothly through.'
        }
      },
      {
        title: 'Check 2: Tied barline math',
        quiz: {
          prompt: 'A C4 quarter note is tied across a barline to a C4 half note. How do you play it?',
          options: ['Strike twice quickly', 'Strike once and hold 3 full beats', 'Play staccato'],
          answer: 1,
          explain: 'Same pitch means a tie: 1 + 2 = 3 beats sustained continuously.'
        }
      }
    ]
  },

  'rm-key-sigs': {
    duration: '4 min',
    slides: [
      {
        title: 'Why key signatures exist',
        body: 'Stamp repeating sharps or flats once at the start of every staff line so notes stay clean and readable.',
        staff: { midis: [62, 64, 66, 67, 69, 71, 73, 74], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ D major (F♯ & C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } }
        ]
      },
      {
        title: 'Sharp order: F–C–G–D–A–E–B',
        body: 'Look at the rightmost sharp and step <strong>one half step up</strong> to name the Major key (1♯ = G, 2♯ = D, 3♯ = A).',
        staff: { midis: [66, 67, 73, 74], stacked: false, clef: 'treble' }
      },
      {
        title: 'With key signature vs. missing',
        body: 'Drop F♯ and C♯ from D major and the whole melody drifts into D Dorian.',
        compareMode: true,
        audio: [
          { label: 'A: D Major (F♯ & C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
          { label: 'B: Missing sharps (D Dorian)', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74] } }
        ]
      },
      {
        title: 'Lock G major’s sharp',
        guidedTouch: {
          instruction: 'Tap the <strong>1st sharp</strong> in sharp order — <strong>F♯</strong> — to lock G major.',
          heldMidis: [],
          targetMidi: 66,
          onSuccessAudio: { kind: 'scale', midis: [67, 69, 71, 72, 74, 76, 78, 79] },
          successText: 'One sharp always means F♯ (G major).'
        }
      },
      {
        title: 'Flat order: B–E–A–D–G–C–F',
        body: 'With 2+ flats, the <strong>second-to-last flat</strong> names the Major key (1♭ = F, 2♭ = B♭, 3♭ = E♭).',
        staff: { midis: [65, 67, 69, 70, 72, 74, 76, 77], stacked: false, clef: 'treble', preferFlats: true }
      },
      {
        title: 'Naturals (♮) & the Barline Rule',
        body: 'A natural cancels sharps/flats for the <strong>rest of that bar only</strong>. Crossing the barline resets back to the key signature.',
        staff: { midis: [65, 66, 65, 67], stacked: false, clef: 'treble' }
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } }
        ],
        quiz: {
          prompt: 'Which scale did you just hear?',
          options: ['Correct D major (with F♯ & C♯)', 'Missing key signature (D Dorian)', 'Chromatic 12-note climb', 'Flat pentatonic box'],
          answer: 0,
          explain: 'Bright F♯ and the C♯ → D leading tone confirm D major.'
        }
      },
      {
        title: 'Check 2: Build D major’s 2 sharps',
        pianoQuiz: {
          prompt: 'Tap both sharps in D major: <strong>F♯ and C♯</strong>.',
          target: [61, 66],
          explain: 'Following F–C–G–D–A–E–B, the first two sharps are F♯ and C♯.'
        }
      }
    ]
  },

  'rm-lead-sheets': {
    duration: '4 min',
    slides: [
      {
        title: 'Lead sheet anatomy',
        body: 'A compact gig roadmap: <strong>melody</strong> on the staff, <strong>chord symbols</strong> above, and <strong>rhythm slashes</strong> showing beat feel.',
        staff: { midis: [60, 64, 67, 71], stacked: true, clef: 'treble' },
        audio: [
          { label: '♪ Cmaj7 chord block', play: { kind: 'chord', midis: [60, 64, 67, 71] } }
        ]
      },
      {
        title: 'Read left to right',
        body: 'Root → Quality → Color: <strong>Cmaj7</strong>, <strong>Dm7</strong>, <strong>G7</strong>, and <strong>Fadd9</strong> (no 7th!).',
        staff: { midis: [60, 64, 67, 71], stacked: true, clef: 'treble' }
      },
      {
        title: 'Cmaj7 vs. Fadd9',
        body: 'Hear how <strong>add9</strong> sparkles cleanly without the dreamy 7th rub of Maj7.',
        compareMode: true,
        audio: [
          { label: 'A: Cmaj7 (1–3–5–7)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: 'B: Fadd9 (1–3–5–9, no 7th)', play: { kind: 'chord', midis: [65, 69, 72, 79] } }
        ]
      },
      {
        title: 'Add the sparkle to F',
        guidedTouch: {
          instruction: 'F, A, and C are held. Tap high <strong>G5</strong> to turn F major into airy Fadd9.',
          heldMidis: [65, 69, 72],
          targetMidi: 79,
          onSuccessAudio: { kind: 'chord', midis: [65, 69, 72, 79] },
          successText: 'G5 floats cleanly above F major with zero 7th.'
        }
      },
      {
        title: 'Slash bass lines on charts',
        body: 'Read <strong>Am7/G</strong> aloud as “Am7 over bass G” to glide downward smoothly.',
        audio: [
          { label: '♪ Am7 → Am7/G → Fadd9', play: { kind: 'progression', chords: [[57, 60, 64, 67], [55, 57, 60, 64], [53, 57, 60, 67]] } }
        ]
      },
      {
        title: 'Repeats, endings & N.C.',
        body: '<strong>||: :||</strong> repeats a section. <strong>1./2.</strong> switches endings. <strong>N.C.</strong> means “No Chord” — leave clean air.',
        tip: 'Trace repeats and codas with your eyes before counting in.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[57, 60, 64, 67], [55, 57, 60, 64], [53, 57, 60, 67]] } }
        ],
        quiz: {
          prompt: 'Which bass motion did you hear?',
          options: ['Descending slash bass (A → G → F)', 'Locked pedal note', 'Ascending octave leap', 'Static repeated triad'],
          answer: 0,
          explain: 'Am7 → Am7/G → Fadd9 walks smoothly down the bass.'
        }
      },
      {
        title: 'Check 2: Voice Cmaj7',
        pianoQuiz: {
          prompt: 'Your lead sheet shows <strong>Cmaj7</strong>. Tap <strong>C – E – G – B</strong>.',
          target: [60, 64, 67, 71],
          explain: 'C–E–G–B builds clean Cmaj7.'
        }
      }
    ]
  },

  'rm-score-dynamics': {
    duration: '4 min',
    slides: [
      {
        title: 'The dynamic ladder: pp to ff',
        body: '<strong>pp</strong> (very soft) → <strong>p</strong> (soft) → <strong>mp</strong> → <strong>mf</strong> → <strong>f</strong> (loud) → <strong>ff</strong> (very loud).',
        staff: { midis: [60, 62, 64, 67, 69], stacked: false, clef: 'treble' },
        audio: [
          { label: '♪ Soft (p)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], velocity: 0.34 } },
          { label: '♪ Bold (f)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], velocity: 0.96 } },
          { label: '♪ Crescendo (p → f)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], crescendo: true } }
        ]
      },
      {
        title: 'Hairpins & tempo (BPM)',
        body: '<strong>&lt;</strong> swells louder (<em>cresc.</em>); <strong>&gt;</strong> fades softer (<em>decresc.</em>). Tempo markings like <em>Andante</em> or <strong>BPM</strong> lock speed.',
        audio: [
          { label: '♪ Andante (~76 BPM)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 76, subdivision: 1, groups: [4] } },
          { label: '♪ Allegro (~124 BPM)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 124, subdivision: 1, groups: [4] } }
        ]
      },
      {
        title: 'Staccato vs. legato',
        body: '<strong>Staccato</strong> detaches notes crisply; <strong>legato</strong> connects pitches seamlessly.',
        compareMode: true,
        audio: [
          { label: 'A: Staccato (short, detached)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 112, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: Legato (smoothly connected)', play: { kind: 'scale', midis: [64, 67, 69, 71], velocity: 0.72 } }
        ]
      },
      {
        title: 'The dot-position trap',
        body: 'Dot <strong>above/below</strong> a notehead = short <em>staccato</em>. Dot to the <strong>right</strong> = +50% duration.',
        tip: 'Tenuto (–) holds full value; accent (>) strikes sharper.'
      },
      {
        title: 'Fermata, rit. & sfz',
        body: '<strong>Fermata</strong> holds past written length. <strong>rit.</strong> slows gradually. <strong>a tempo</strong> returns to speed. <strong>sfz</strong> punches hard.',
        staff: { midis: [60, 64, 67, 72], stacked: true, clef: 'grand' }
      },
      {
        title: 'Cadence into fermata',
        body: 'Hear a bold ending breathe into one sustained final chord.',
        audio: [
          { label: '♪ G7 → held C', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67, 72]], beat: 1.05 } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 112, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'Which articulation did you hear?',
          options: ['Staccato (short, detached)', 'Legato (smooth)', 'Gradual crescendo swell', 'Sustained held chord'],
          answer: 0,
          explain: 'Crisp silence between every attack defines staccato.'
        }
      },
      {
        title: 'Check 2: Dot directly above',
        quiz: {
          prompt: 'A small dot sits centered directly above a quarter notehead. What does it mean?',
          options: ['Play short & detached (staccato)', 'Hold 1½ beats', 'Hold until cut off'],
          answer: 0,
          explain: 'Above/below always means staccato; only a dot to the right extends duration.'
        }
      }
    ]
  }
};
