/**
 * Sonata v2.0 — Intermediate (L2) Micro-Step Lessons (21 handcrafted lessons: L17–L37)
 * Strict <=40 words/screen, 100% blind functional Check 1, guidedTouch discovery, zero leaks.
 *
 * Phase 3 (Chords, Progressions & Movement — 10 lessons):
 *   L17 rm-maj-min-triad (Locked Prototype 1), L18 rm-sus, L19 rm-diatonic, L20 rm-diatonic-min,
 *   L21 rm-chord-function, L22 rm-cadences, L23 rm-1564, L24 rm-inversions,
 *   L25 rm-slash, L26 rm-syncopation
 *
 * Phase 4 (Color, Atmosphere & Vocal Melody — 11 lessons):
 *   L27 rm-maj7, L28 rm-min7, L29 rm-add9, L30 rm-sixth-chords,
 *   L31 rm-dom7, L32 rm-deceptive, L33 rm-dim-chords, L34 rm-passing-dim,
 *   L35 rm-vocal-tones, L36 rm-form, L37 rm-circle5
 */

export const LESSONS_L2 = {
  /* =========================================================================
   * PHASE 3 — CHORDS, PROGRESSIONS & MOVEMENT
   * ========================================================================= */

  'rm-maj-min-triad': {
    duration: '4 min',
    slides: [
      {
        title: 'Listen first',
        body: 'Start with a neutral power chord (<strong>C + G</strong>). Neither happy nor sad — just open space.',
        audio: [
          { label: '♪ C5 power chord (C + G)', play: { kind: 'chord', midis: [60, 67] } }
        ]
      },
      {
        title: 'Add one middle note',
        body: 'Drop one finger in the middle. Hear how <strong>E</strong> opens the sky, while <strong>E♭</strong> pulls a shadow across the room.',
        compareMode: true,
        audio: [
          { label: 'A: C Major (C–E–G)', play: { kind: 'chord', midis: [60, 64, 67], accentMidis: [64] } },
          { label: 'B: C Minor (C–E♭–G)', play: { kind: 'chord', midis: [60, 63, 67], accentMidis: [63], preferFlats: true } }
        ]
      },
      {
        title: 'Flip it dark yourself',
        guidedTouch: {
          instruction: 'C and G are locked in place. Tap <strong>E♭</strong> (the black key just left of E) to turn this shell dark.',
          heldMidis: [60, 67],
          targetMidi: 63,
          preferFlats: true,
          successText: 'One single key dropped the entire mood from neutral into minor.'
        }
      },
      {
        title: 'Now open the light',
        guidedTouch: {
          instruction: 'Now tap <strong>E</strong> (one half-step higher) to flip the exact same chord bright.',
          heldMidis: [60, 67],
          targetMidi: 64,
          successText: 'That’s the entire secret between Major and Minor: just one half-step on the middle note.'
        }
      },
      {
        title: 'See the shape (4+3 vs. 3+4)',
        body: 'Major stacks <strong>4 + 3</strong> semitones; Minor flips it to <strong>3 + 4</strong>.',
        compareMode: true,
        defaultVisualMode: 'roll',
        audio: [
          { label: 'A: Major (4 + 3)', play: { kind: 'chord', midis: [60, 64, 67], accentMidis: [64] } },
          { label: 'B: Minor (3 + 4)', play: { kind: 'chord', midis: [60, 63, 67], accentMidis: [63], preferFlats: true } }
        ]
      },
      {
        title: 'In a real progression',
        body: 'Songwriters love flipping a major chord minor right before coming home — listen to <strong>C → F → Fm → C</strong>.',
        audio: [
          { label: '♪ C → F → Fm → C', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]], accentMidis: [68], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [57, 60, 64] } }
        ],
        quiz: {
          prompt: 'Is this triad <strong>Major</strong> or <strong>Minor</strong>?',
          options: ['Major triad', 'Minor triad', 'Power chord (no 3rd)'],
          answer: 1,
          explain: 'That chord is A minor (A–C–E) — the 3+4 spacing gives it a shadowed, reflective feel.'
        }
      },
      {
        title: 'Check 2: Build in a new key',
        pianoQuiz: {
          prompt: 'Build an <strong>F minor triad</strong> (<strong>F – A♭ – C</strong>) using the 3 + 4 spacing.',
          target: [65, 68, 72],
          preferFlats: true,
          explain: 'F (root) + A♭ (3 semitones up) + C (7 semitones up) builds F minor.'
        }
      }
    ]
  },

  'rm-sus': {
    duration: '4 min',
    slides: [
      {
        title: 'No 3rd, pure open sky',
        body: 'Strip the emotional referee — the 3rd — right out of a triad to get an airy, shimmering <strong>suspended chord</strong>.',
        audio: [
          { label: '♪ Csus2 → Csus4 → C', play: { kind: 'progression', chords: [[60, 62, 67], [60, 65, 67], [60, 64, 67]] } }
        ]
      },
      {
        title: 'sus2 (1–2–5) vs. sus4 (1–4–5)',
        body: '<strong>sus2</strong> swaps the 3rd for the 2nd (windy, wide). <strong>sus4</strong> swaps in the 4th (pulls down a half step to 3).',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 62, 65, 67], rootMidi: 60 }
      },
      {
        title: 'sus4 sigh vs. sus2 lift',
        body: 'Hear how <strong>F → E</strong> exhales softly while <strong>D → E</strong> lifts smoothly into C major.',
        compareMode: true,
        audio: [
          { label: 'A: Csus4 → C', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]], accentMidis: [65] } },
          { label: 'B: Csus2 → C', play: { kind: 'progression', chords: [[60, 62, 67], [60, 64, 67]], accentMidis: [62] } }
        ]
      },
      {
        title: 'Build Csus4 yourself',
        guidedTouch: {
          instruction: 'C and G are locked. Tap <strong>F (the 4th)</strong> to lift into yearning Csus4.',
          heldMidis: [60, 67],
          targetMidi: 65,
          onSuccessAudio: { kind: 'chord', midis: [60, 65, 67] },
          successText: 'Replacing the 3rd with F leaves an open, reverb-friendly glow.'
        }
      },
      {
        title: 'Hold the shimmer',
        body: 'Shoegaze, Deftones, and Smashing Pumpkins park on sus chords for whole verses so distortion stays wide and hazy.',
        audio: [
          { label: '♪ Dsus2 → Asus4 → Esus4', play: { kind: 'progression', chords: [[62, 64, 69], [57, 62, 64], [52, 57, 59]] } }
        ]
      },
      {
        title: 'Neutral glow compare',
        body: 'Toggle both suspended chords from C to lock in their open personalities.',
        compareMode: true,
        audio: [
          { label: 'A: Csus2 (1–2–5)', play: { kind: 'chord', midis: [60, 62, 67], accentMidis: [62] } },
          { label: 'B: Csus4 (1–4–5)', play: { kind: 'chord', midis: [60, 65, 67], accentMidis: [65] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[62, 67, 69], [62, 66, 69]] } }
        ],
        quiz: {
          prompt: 'Which resolution did you just hear?',
          options: ['sus4 → Major', 'sus2 → Major', 'Minor → Major'],
          answer: 0,
          explain: 'Dsus4 (D–G–A) exhales its 4th down a half step to F♯ in D major.'
        }
      },
      {
        title: 'Check 2: Build Dsus4',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>Dsus4 (D – G – A)</strong>.',
          target: [62, 67, 69],
          explain: 'Dsus4 pairs root D and 5th A with the suspended 4th (G).'
        }
      }
    ]
  },

  'rm-diatonic': {
    duration: '5 min',
    slides: [
      {
        title: 'Seven chords that belong together',
        body: 'Build a triad on every white key of C major. Watch all <strong>7 diatonic chords</strong> light up one by one.',
        audio: [
          { label: '♪ All 7 chords in C Major', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } }
        ]
      },
      {
        title: 'I · ii · iii · IV · V · vi · vii°',
        body: '<strong>Uppercase</strong> = Major. <strong>Lowercase</strong> = minor. <strong>°</strong> = diminished. This exact shape works in every major key.',
        audio: [
          { label: '♪ I–ii–iii–IV–V–vi–vii°', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } }
        ]
      },
      {
        title: '3 bright pillars vs. 3 shadows',
        body: 'Every major key gives you three bright major anchors and three darker minor cousins.',
        compareMode: true,
        audio: [
          { label: 'A: Major pillars (I–IV–V)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } },
          { label: 'B: Minor shadows (ii–iii–vi)', play: { kind: 'progression', chords: [[62, 65, 69], [64, 67, 71], [69, 72, 76]] } }
        ]
      },
      {
        title: 'Build Dm (ii) on white keys',
        guidedTouch: {
          instruction: 'D and A are held. Tap the white key <strong>F</strong> to complete the natural minor <strong>ii</strong> chord (Dm).',
          heldMidis: [62, 69],
          targetMidi: 65,
          onSuccessAudio: { kind: 'chord', midis: [62, 65, 69] },
          successText: 'Staying inside the white keys automatically turns degree 2 minor (Dm).'
        }
      },
      {
        title: 'Think in numbers, transpose fast',
        body: 'Calling a loop <strong>I – iii – IV – ii</strong> instead of letter names lets you slide it to fit any vocalist’s range instantly.',
        audio: [
          { label: '♪ I → iii → IV → ii', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 71], [65, 69, 72], [62, 65, 69]] } }
        ]
      },
      {
        title: 'The edgy vii° wildcard',
        body: 'B° (B–D–F) squeezes tightly and pulls straight upward home to C.',
        audio: [
          { label: '♪ B° → C (vii° → I)', play: { kind: 'progression', chords: [[71, 74, 77], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69]] } }
        ],
        quiz: {
          prompt: 'Which movement did you just hear?',
          options: ['Major → Minor (I → ii)', 'Major → Major (I → IV)', 'Major → Diminished (I → vii°)', 'Minor → Major (ii → I)'],
          answer: 0,
          explain: 'C major stepping up into D minor (ii) shifts from bright to wistful.'
        }
      },
      {
        title: 'Check 2: Build vii° in C',
        pianoQuiz: {
          prompt: 'Tap the 3 white keys of <strong>B° (vii° in C major)</strong>: B – D – F.',
          target: [71, 74, 77],
          explain: 'B–D–F stacks two minor 3rds naturally inside C major.'
        }
      }
    ]
  },

  'rm-diatonic-min': {
    duration: '5 min',
    slides: [
      {
        title: 'Flip home to A minor',
        body: 'Keep the exact same 7 white keys, anchor home on <strong>A</strong>, and unlock rock, indie, and post-punk harmony.',
        audio: [
          { label: '♪ All 7 chords in A minor', play: { kind: 'progression', chords: [[57, 60, 64], [59, 62, 65], [60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74]] } }
        ]
      },
      {
        title: 'i · ii° · ♭III · iv · v · ♭VI · ♭VII',
        body: 'In A minor: <strong>Am · B° · C · Dm · Em · F · G</strong>. Both <strong>♭VI</strong> and <strong>♭VII</strong> are huge major chords.',
        audio: [
          { label: '♪ i → ♭VI → ♭VII → i', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Natural v vs. raised major V',
        body: 'Natural <strong>Em (v)</strong> feels cool and hazy. Raise G → <strong>G♯</strong> for a sharp, urgent pull home.',
        compareMode: true,
        audio: [
          { label: 'A: Am → Em → Am (v)', play: { kind: 'progression', chords: [[57, 60, 64], [64, 67, 71], [57, 60, 64]] } },
          { label: 'B: Am → E → Am (V)', play: { kind: 'progression', chords: [[57, 60, 64], [64, 68, 71], [57, 60, 64]], accentMidis: [68] } }
        ]
      },
      {
        title: 'Build the bright ♭VI chord',
        guidedTouch: {
          instruction: 'In A minor, F and C are held. Tap <strong>A</strong> to build the soaring major <strong>♭VI</strong> chord.',
          heldMidis: [65, 72],
          targetMidi: 69,
          onSuccessAudio: { kind: 'chord', midis: [65, 69, 72] },
          successText: 'F major (♭VI) lifts minor keys wide open.'
        }
      },
      {
        title: 'Dark alt-rock rotation',
        body: 'Try <strong>i – ♭III – ♭VI – iv</strong> (Am → C → F → Dm), the brooding DNA behind tracks like Violent Vira’s <em>Saccharine</em>.',
        audio: [
          { label: '♪ Am → C → F → Dm', play: { kind: 'progression', chords: [[57, 60, 64], [60, 64, 67], [65, 69, 72], [62, 65, 69]] } }
        ]
      },
      {
        title: 'Stadium minor climb',
        body: 'Two major chords marching upward straight back into home minor: <strong>Am → F → G → Am</strong>.',
        audio: [
          { label: '♪ i → ♭VI → ♭VII → i', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74], [57, 60, 64]] } }
        ],
        quiz: {
          prompt: 'Which progression did you just hear?',
          options: ['i – ♭VI – ♭VII – i (minor rock lift)', 'I – IV – V – I (major)', 'i – ii° – i (diminished loop)', 'I – V – I (major cadence)'],
          answer: 0,
          explain: 'Am → F → G → Am marches upward through major ♭VI and ♭VII back to minor home.'
        }
      },
      {
        title: 'Check 2: Build natural v in A minor',
        pianoQuiz: {
          prompt: 'Tap the 3 white keys of <strong>Em (natural v in A minor)</strong>: E – G – B.',
          target: [64, 67, 71],
          explain: 'Natural notes in A minor produce E–G–B (Em).'
        }
      }
    ]
  },

  'rm-chord-function': {
    duration: '4 min',
    slides: [
      {
        title: 'Why chords feel like a story',
        body: 'Every chord in a key plays one of three roles: <strong>Home</strong>, <strong>Lift</strong> (away), or <strong>Pull</strong> (back home).',
        audio: [
          { label: '♪ C → F → G → C', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Three harmonic teams',
        body: '<strong>Tonic (Home):</strong> I, vi, iii. <strong>Subdominant (Lift):</strong> IV, ii. <strong>Dominant (Pull):</strong> V, vii° — carrying the leading tone B.',
        piano: { startMidi: 60, endMidi: 76, highlights: [60, 65, 67], rootMidi: 60 }
      },
      {
        title: 'Resting home vs. dominant pull',
        body: 'Compare the settled Tonic C against the leaning forward energy of Dominant G (holding leading tone B).',
        compareMode: true,
        audio: [
          { label: 'A: Tonic I (C — resting)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: 'B: Dominant V (G — pulling)', play: { kind: 'chord', midis: [67, 71, 74], accentMidis: [71] } }
        ]
      },
      {
        title: 'Complete the home pillar',
        guidedTouch: {
          instruction: 'C and E are held. Tap <strong>G</strong> to complete the stable Tonic <strong>I</strong> pillar.',
          heldMidis: [60, 64],
          targetMidi: 67,
          onSuccessAudio: { kind: 'chord', midis: [60, 64, 67] },
          successText: 'Now your ear has a solid Tonic home base to pull away from.'
        }
      },
      {
        title: 'Same-team substitution hack',
        body: 'Swap chords inside the same team for fresher color: <strong>vi → ii → V → I</strong> replaces I with vi and IV with ii.',
        audio: [
          { label: '♪ Am → Dm → G → C', play: { kind: 'progression', chords: [[57, 60, 64], [62, 65, 69], [67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Hear the team handoff',
        body: 'Notice how smoothly Subdominant (Dm) passes forward to Dominant (G) and lands on Tonic (C).',
        audio: [
          { label: '♪ Dm → G → C (ii → V → I)', play: { kind: 'progression', chords: [[62, 65, 69], [67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74]] } }
        ],
        quiz: {
          prompt: 'Where does the second chord leave you?',
          options: ['Settled at Home', 'Leaning with Dominant Pull', 'Floating Subdominant Lift', 'Silent rest'],
          answer: 1,
          explain: 'Landing on V (G) leaves an active pull demanding to resolve back to C.'
        }
      },
      {
        title: 'Check 2: Build Dominant V in D',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>A major (Dominant V in D)</strong>: A – C♯ – E.',
          target: [69, 73, 76],
          explain: 'A–C♯–E supplies the leading tone C♯ pulling straight into D.'
        }
      }
    ]
  },

  'rm-cadences': {
    duration: '4 min',
    slides: [
      {
        title: 'Punctuation marks of harmony',
        body: 'Every phrase ends with a harmonic punctuation mark: a sharp period, a warm exhale, or an open question mark.',
        audio: [
          { label: '♪ Authentic G → C (period)', play: { kind: 'progression', chords: [[67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Authentic, Plagal & Half',
        body: '<strong>Authentic (V → I):</strong> bold snap home. <strong>Plagal (IV → I):</strong> warm indie exhale. <strong>Half (→ V):</strong> cliffhanger question mark.',
        tip: 'Delaying V → I in verses keeps choruses hitting harder.'
      },
      {
        title: 'Authentic snap vs. Plagal sigh',
        body: 'Compare the leading-tone pull of G → C against the gentle fall of F → C.',
        compareMode: true,
        audio: [
          { label: 'A: Authentic (G → C)', play: { kind: 'progression', chords: [[67, 71, 74], [60, 64, 67]] } },
          { label: 'B: Plagal (F → C)', play: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Exhale the plagal sigh',
        guidedTouch: {
          instruction: 'C and G are locked. Tap <strong>E</strong> to let F relax down onto C major.',
          heldMidis: [60, 67],
          targetMidi: 64,
          onSuccessAudio: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] },
          successText: 'That warm downward sigh (IV → I) is the plagal cadence.'
        }
      },
      {
        title: 'Dream-pop sway & pre-chorus hang',
        body: 'Verses love looping <strong>I ↔ IV</strong>; pre-choruses freeze on a <strong>Half Cadence (V)</strong> so the chorus bursts open.',
        audio: [
          { label: '♪ Half cadence: C → F → G', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } }
        ]
      },
      {
        title: 'Spot the open question',
        body: 'Stop on <strong>G (V)</strong> and notice how unfinished the room feels until C arrives.',
        audio: [
          { label: '♪ Unfinished V landing', play: { kind: 'chord', midis: [67, 71, 74] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[55, 59, 62], [60, 64, 67], [55, 59, 62]] } }
        ],
        quiz: {
          prompt: 'Which cadence did you hear in the key of G?',
          options: ['Authentic (V → I)', 'Plagal (IV → I)', 'Half Cadence'],
          answer: 1,
          explain: 'C → G in the key of G is a warm plagal cadence (IV → I).'
        }
      },
      {
        title: 'Check 2: Resolve home in F',
        pianoQuiz: {
          prompt: 'Build the resolved home triad <strong>F major (F – A – C)</strong>.',
          target: [65, 69, 72],
          explain: 'F–A–C closes both authentic and plagal cadences in F.'
        }
      }
    ]
  },

  'rm-1564': {
    duration: '5 min',
    slides: [
      {
        title: 'Four chords, opposite moods',
        body: 'Shift which chord starts the loop and the exact same four chords flip from anthem pop into brooding rock.',
        audio: [
          { label: '♪ C → G → Am → F', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } }
        ]
      },
      {
        title: 'The three core rotations',
        body: '<strong>I–V–vi–IV</strong> (bright pop) · <strong>vi–IV–I–V</strong> (moody alt-rock) · <strong>IV–I–V–vi</strong> (floating shoegaze).',
        piano: { startMidi: 53, endMidi: 72, highlights: [57, 60, 64, 65, 67], rootMidi: 57 }
      },
      {
        title: 'Bright anthem vs. dark rotation',
        body: 'Exact same 4 chords — purely changing the starting accent re-anchors gravity.',
        compareMode: true,
        audio: [
          { label: 'A: I–V–vi–IV (C first)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: 'B: vi–IV–I–V (Am first)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } }
        ]
      },
      {
        title: 'Pull the center dark',
        guidedTouch: {
          instruction: 'A and E are held. Tap <strong>C</strong> to start the loop on dark minor <strong>vi (Am)</strong>.',
          heldMidis: [57, 64],
          targetMidi: 60,
          onSuccessAudio: { kind: 'chord', midis: [57, 60, 64] },
          successText: 'Same white keys, darker home — now Am anchors the whole loop.'
        }
      },
      {
        title: 'Harmonic rhythm changes everything',
        body: '<strong>Harmonic rhythm</strong> is how fast chords change: hold 2 bars each for slow shoegaze drift, or switch every 2 beats for urgent energy.',
        compareMode: true,
        audio: [
          { label: 'A: Slow drift (held chords)', play: { kind: 'progression', chords: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [53, 57, 60]], beat: 0.72 } },
          { label: 'B: Fast urgent changes', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], beat: 0.45 } }
        ]
      },
      {
        title: 'Rotate verse into chorus',
        body: 'Run <strong>Am–F–C–G</strong> in the verse, then launch <strong>C–G–Am–F</strong> on the chorus. Zero extra chords needed.',
        audio: [
          { label: '♪ Verse (Am) → Chorus (C)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62], [60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], beat: 0.62 } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } }
        ],
        quiz: {
          prompt: 'Which rotation did you just hear?',
          options: ['Bright I–V–vi–IV', 'Moody vi–IV–I–V', 'Floating IV–I–V–vi', 'Half Cadence (→ V)'],
          answer: 1,
          explain: 'Launching on Am (vi) keeps the entire four-chord loop melancholic.'
        }
      },
      {
        title: 'Check 2: Build ♭III in E minor',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>G major (♭III in E minor)</strong>.',
          target: [67, 71, 74],
          explain: 'G major provides the bright lift inside Em–C–G–D.'
        }
      }
    ]
  },

  'rm-inversions': {
    duration: '5 min',
    slides: [
      {
        title: 'Zero awkward hand leaps',
        body: 'Flip the bottom note up an octave — same exact chord, smoother hand shapes that glide across changes.',
        audio: [
          { label: '♪ Root → 1st → 2nd inversion', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }
        ]
      },
      {
        title: 'Root, 1st & 2nd inversions',
        body: '<strong>Root:</strong> C–E–G · <strong>1st:</strong> E–G–C · <strong>2nd:</strong> G–C–E. Keep shared notes frozen between chords.',
        piano: { startMidi: 60, endMidi: 72, highlights: [64, 67, 72], rootMidi: 64 }
      },
      {
        title: 'Jumpy blocks vs. smooth glide',
        body: 'Hear how keeping <strong>C</strong> anchored turns clunky C→F→G jumps into seamless voice leading.',
        compareMode: true,
        audio: [
          { label: 'A: Jumpy root blocks', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
          { label: 'B: Smooth inversions', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Anchor C into F/C',
        guidedTouch: {
          instruction: 'C and F are held. Tap <strong>A</strong> to reach F major without jumping your wrist.',
          heldMidis: [60, 65],
          targetMidi: 69,
          onSuccessAudio: { kind: 'chord', midis: [60, 65, 69] },
          successText: 'Keeping C frozen lets chords melt into each other cleanly.'
        }
      },
      {
        title: 'Silky pads & backing vocals',
        body: 'Synth pads and harmonies sound wider and calmer when inner voices step instead of leaping.',
        tip: 'Check Piano Roll view on the next slide to spot the flat shared-note line.'
      },
      {
        title: 'See the frozen common tone',
        body: 'Look horizontally along <strong>C</strong> as the other notes rise smoothly into F/C.',
        defaultVisualMode: 'roll',
        audio: [
          { label: '♪ C → F/C (common tone C)', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69]], accentMidis: [60] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'What made those chord transitions glide so smoothly?',
          options: ['Smooth inverted voice leading', 'Jumpy root blocks', 'Power-chord parallel 5ths', 'Unison octave jump'],
          answer: 0,
          explain: 'Inversions hold shared notes steady and move neighboring tones by small steps.'
        }
      },
      {
        title: 'Check 2: Build 1st-inversion Dm/F',
        pianoQuiz: {
          prompt: 'Build <strong>D minor in 1st inversion</strong> (F on the bottom): <strong>F4 – A4 – D5</strong>.',
          target: [65, 69, 74],
          gradingMode: 'exactMidi',
          explain: 'F–A–D keeps D minor intact with smooth voice leading.'
        }
      }
    ]
  },

  'rm-slash': {
    duration: '5 min',
    slides: [
      {
        title: 'Hypnotic pedal drones',
        body: 'Freeze one low bass note while chords shift overhead — instant wide, dreamy friction.',
        audio: [
          { label: '♪ C pedal: C → F/C → G/C → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 60, 65, 69], [48, 62, 67, 71], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Read left / right: Chord OVER Bass',
        body: '<strong>G/B</strong> means play a full <strong>G major chord</strong> on top with <strong>B</strong> as the lowest note.',
        piano: { startMidi: 59, endMidi: 72, highlights: [59, 62, 67], rootMidi: 59 }
      },
      {
        title: 'Root jumps vs. walking bass',
        body: 'Slipping <strong>G/B</strong> and <strong>C/G</strong> in turns clunky root leaps into a silky <strong>C → B → A → G → F</strong> bass walk.',
        compareMode: true,
        audio: [
          { label: 'A: Plain root jumps', play: { kind: 'progression', chords: [[48, 60, 64, 67], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]] } },
          { label: 'B: Walking slash bass', play: { kind: 'progression', chords: [[48, 60, 64, 67], [47, 59, 62, 67], [45, 60, 64, 69], [43, 60, 64, 67], [41, 60, 65, 69]] } }
        ]
      },
      {
        title: 'Build G/B yourself',
        guidedTouch: {
          instruction: 'D and G are held. Tap <strong>B3</strong> underneath to build <strong>G/B</strong> for a smooth descending bass line.',
          heldMidis: [62, 67],
          targetMidi: 59,
          onSuccessAudio: { kind: 'chord', midis: [59, 62, 67] },
          successText: 'G/B steps effortlessly between C and Am.'
        }
      },
      {
        title: 'Shoegaze & metal pedal drones',
        body: 'Holding a low open string or synth drone underneath moving chords keeps dense mixes unified and hypnotic.',
        tip: 'Read slash chords strictly as chord-on-top, bass-note-on-bottom.'
      },
      {
        title: 'The shimmering G/C rub',
        body: 'Hear a bright G triad hovering squarely over a low C pedal note.',
        audio: [
          { label: '♪ G/C (C–G–B–D)', play: { kind: 'chord', midis: [60, 67, 71, 74] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 60, 65, 69], [48, 62, 67, 71], [48, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'What is the bass line doing underneath these chords?',
          options: ['Descending walking bass', 'Locked pedal drone', 'Jumpy root-position leaps', 'Ascending chromatic scale'],
          answer: 1,
          explain: 'The low C holds steady throughout while triads change overhead.'
        }
      },
      {
        title: 'Check 2: Build F/G pedal chord',
        pianoQuiz: {
          prompt: 'Tap <strong>F/G</strong> (low G pedal under F major): <strong>G3 – F4 – A4 – C5</strong>.',
          target: [55, 65, 69, 72],
          gradingMode: 'exactMidi',
          explain: 'Pinning G underneath F–A–C creates a warm gospel/neo-soul pedal lift.'
        }
      }
    ]
  },

  'rm-syncopation': {
    duration: '4 min',
    slides: [
      {
        title: 'Steal half a beat',
        body: 'Nudge a chord change just half a beat early onto the <strong>&amp; of 4</strong> to launch the groove forward.',
        audio: [
          { label: '♪ Pushed & of 4 groove', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'The & of 4 anticipation',
        body: 'Strike the next bar’s chord on the weak <strong>&amp; after 4</strong> and tie it right across beat 1.',
        tip: 'Leave beat 4 itself empty so the early push snaps cleanly.'
      },
      {
        title: 'Square on-beat vs. pushed groove',
        body: 'Exact same BPM — hear how the early offbeat spark injects instant energy.',
        compareMode: true,
        audio: [
          { label: 'A: Straight on-beat', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 1, 0], bpm: 110, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: Syncopated & of 4 push', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 110, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Tap the push pocket',
        body: 'Keep your foot on <strong>1–2–3–4</strong> and clap <strong>1, 2, 3, and the &amp; of 4</strong>.',
        rhythmTap: {
          prompt: 'Tap <strong>1, 3, and the &amp; of 4</strong> (leave beat 4 silent):',
          slots: 8,
          groups: [2, 2, 2, 2],
          labels: ['1', '&', '2', '&', '3', '&', '4', '&'],
          targetIndices: [0, 4, 7],
          explain: 'Leaving beat 4 silent makes the early push on the & of 4 punch across the barline.'
        },
        audio: [
          { label: '♪ Practice groove @108', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 2, 0, 0, 1], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Launch your vocal early',
        body: 'Start a chorus lyric on the <strong>&amp; of 4</strong> right with the pushed chord to hook listeners half a beat early.',
        tip: 'Empty space right before an accent makes it punch twice as hard.'
      },
      {
        title: 'Double-anticipation drive',
        body: 'Hear how hitting both the &amp; of 2 and the &amp; of 4 keeps alt-rock moving.',
        audio: [
          { label: '♪ Double-push drive @116', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 0, 0, 0, 1], bpm: 116, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 110, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'Which feel did you just hear?',
          options: ['Square on-beat landing', 'Anticipated & of 4 push', '3/4 waltz sway', '6/8 compound roll'],
          answer: 1,
          explain: 'Beat 4 stays silent and the & of 4 launches early.'
        }
      },
      {
        title: 'Check 2: Spot the pushed grid',
        quiz: {
          prompt: 'Which eighth-note count leaves beat 4 silent and hits the early push?',
          options: ['1 · _ · 2 · _ · 3 · _ · 4 · _', '1 · _ · 2 · _ · 3 · _ · _ · &', '1 · & · 2 · & · 3 · & · 4 · &'],
          answer: 1,
          explain: 'Empty beat 4 (_) followed by & creates the pushed anticipation.'
        }
      }
    ]
  },

  /* =========================================================================
   * PHASE 4 — COLOR, ATMOSPHERE & VOCAL MELODY
   * ========================================================================= */

  'rm-maj7': {
    duration: '4 min',
    slides: [
      {
        title: 'Dreamy shoegaze glow',
        body: 'Hear that glassy nostalgia blooming under reverb — pure Deftones <em>Sextape</em> and dream-pop atmosphere.',
        audio: [
          { label: '♪ Cmaj7 → Asus2 → Fmaj7', play: { kind: 'progression', chords: [[48, 55, 60, 64, 71], [45, 52, 57, 59, 64], [41, 53, 57, 60, 64]] } }
        ]
      },
      {
        title: 'Formula: 1 – 3 – 5 – 7',
        body: 'Stack a <strong>major 7th</strong> (one half step below the root) onto a major triad. That tight <strong>7–1 rub</strong> shimmers.',
        audio: [
          { label: '♪ Bare half-step rub (B–C)', play: { kind: 'interval', midis: [71, 72], melodic: false } }
        ]
      },
      {
        title: 'Quick bridge: triads → 7th chords',
        body: 'Stack one extra scale note onto any triad: <strong>Imaj7</strong>, <strong>ii7</strong>, <strong>iii7</strong>, <strong>IVmaj7</strong>, <strong>V7</strong>, <strong>vi7</strong>, <strong>viiø7</strong>. Phase 4 unpacks each color.',
        tip: '7ths add depth without changing a chord’s basic function.'
      },
      {
        title: 'Plain C vs. Cmaj7',
        body: 'One added key below high C turns a direct triad into late-night haze.',
        compareMode: true,
        audio: [
          { label: 'A: Plain C (C–E–G)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: 'B: Cmaj7 (C–E–G–B)', play: { kind: 'chord', midis: [60, 64, 67, 71], accentMidis: [71] } }
        ]
      },
      {
        title: 'Bloom C into Cmaj7',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap <strong>B</strong> (1 half step below high C) to bloom Cmaj7.',
          heldMidis: [60, 64, 67],
          targetMidi: 71,
          onSuccessAudio: { kind: 'chord', midis: [60, 64, 67, 71] },
          successText: 'That nostalgic glow comes straight from the major 7th (B).'
        }
      },
      {
        title: 'Two-chord haze loop',
        body: 'Shoegaze tracks love drifting back and forth between just two Maj7 chords — like <strong>Fmaj7 ↔ Cmaj7</strong>.',
        audio: [
          { label: '♪ Fmaj7 → Cmaj7', play: { kind: 'progression', chords: [[53, 57, 60, 64], [60, 64, 67, 71]] } }
        ]
      },
      {
        title: 'Watch the symbol',
        body: '<strong>Maj7 / △7</strong> always means the natural major 7th. A plain <strong>7</strong> (like C7) drops it a half step to ♭7.',
        tip: 'Look for “maj” whenever you want dreamy stillness.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [53, 57, 60, 64] } }
        ],
        quiz: {
          prompt: 'Which chord color did you just hear?',
          options: ['Plain Major triad', 'Major 7th (Maj7)', 'Minor triad'],
          answer: 1,
          explain: 'Fmaj7 (F–A–C–E) carries that signature warm major-7th glow.'
        }
      },
      {
        title: 'Check 2: Build E♭maj7',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>E♭maj7 (E♭ – G – B♭ – D)</strong>.',
          target: [63, 67, 70, 74],
          preferFlats: true,
          explain: 'E♭ major triad plus D (one half step below E♭).'
        }
      }
    ]
  },

  'rm-min7': {
    duration: '4 min',
    slides: [
      {
        title: 'Velvet nocturnal warmth',
        body: 'Soften stark minor triads into smooth, late-night velvet with <strong>min7</strong> chords.',
        audio: [
          { label: '♪ Am7 → Dm7 → Fmaj7 → Em7', play: { kind: 'progression', chords: [[45, 55, 60, 64], [50, 57, 60, 65], [53, 57, 60, 64], [52, 59, 62, 67]] } }
        ]
      },
      {
        title: 'Formula: 1 – ♭3 – 5 – ♭7',
        body: 'Add a <strong>minor 7th</strong> (one whole step below the root) on top of a minor triad.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 63, 67, 70], accentMidis: [70], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Glassy Cmaj7 vs. velvet Cm7',
        body: 'Lowering both 3rd and 7th turns sharp shimmer into rounded warmth.',
        compareMode: true,
        audio: [
          { label: 'A: Cmaj7 (E, B)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: 'B: Cm7 (E♭, B♭)', play: { kind: 'chord', midis: [60, 63, 67, 70], accentMidis: [63, 70], preferFlats: true } }
        ]
      },
      {
        title: 'Soften Dm into Dm7',
        guidedTouch: {
          instruction: 'D, F, and A are held. Tap <strong>C</strong> (1 whole step below D) to build velvet Dm7.',
          heldMidis: [62, 65, 69],
          targetMidi: 72,
          onSuccessAudio: { kind: 'chord', midis: [62, 65, 69, 72] },
          successText: 'Adding C smooths out Dm into warm, floating Dm7.'
        }
      },
      {
        title: 'Effortless shared-tone motion',
        body: 'Chords like <strong>Cmaj7 → Am7 → Fmaj7 → Dm7</strong> share two or three notes each, so your hands barely move.',
        audio: [
          { label: '♪ Cmaj7 → Am7 → Fmaj7 → Dm7', play: { kind: 'progression', chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [62, 65, 69, 72]] } }
        ]
      },
      {
        title: 'Plain Dm vs. Dm7',
        body: 'Hear how a single extra ♭7 loosens the weight of a plain triad.',
        compareMode: true,
        audio: [
          { label: 'A: Plain Dm', play: { kind: 'chord', midis: [62, 65, 69] } },
          { label: 'B: Dm7 (adds C)', play: { kind: 'chord', midis: [62, 65, 69, 72], accentMidis: [72] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [57, 60, 64, 67] } }
        ],
        quiz: {
          prompt: 'Which chord quality did you just hear?',
          options: ['Major 7th (Maj7)', 'Minor 7th (min7)', 'Plain Major triad'],
          answer: 1,
          explain: 'Am7 (A–C–E–G) blends the minor triad with a relaxed minor 7th.'
        }
      },
      {
        title: 'Check 2: Build Gm7',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>Gm7 (G – B♭ – D – F)</strong>.',
          target: [55, 58, 62, 65],
          preferFlats: true,
          explain: 'G–B♭–D–F builds the warm velvet minor-7th chord in F/G minor.'
        }
      }
    ]
  },

  'rm-add9': {
    duration: '4 min',
    slides: [
      {
        title: 'Clean indie sparkle',
        body: 'Add glassy silver shimmer to any triad without the drowsy weight of a 7th.',
        audio: [
          { label: '♪ Cadd9 clean arpeggio', play: { kind: 'scale', midis: [60, 64, 67, 74, 67, 64] } }
        ]
      },
      {
        title: 'Formula: 1 – 3 – 5 – 9',
        body: 'Keep the 3rd, skip the 7th completely, and float the 2nd up one octave as the <strong>9th</strong>.',
        piano: { startMidi: 60, endMidi: 76, highlights: [60, 64, 67, 74], accentMidis: [74], rootMidi: 60 },
        tip: 'DAW / Piano roll: Float the 9th at +14 semitones above the root to stay wide and clean.'
      },
      {
        title: 'Csus2 vs. Cadd9 vs. Cmaj7',
        body: 'Hear all three atmospheric colors from the same C root.',
        audio: [
          { label: '♪ Csus2 (no 3rd)', play: { kind: 'chord', midis: [60, 62, 67] } },
          { label: '♪ Cadd9 (3rd + 9th sparkle)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ Cmaj7 (dreamy 7th)', play: { kind: 'chord', midis: [60, 64, 67, 71] } }
        ]
      },
      {
        title: 'Float the 9th on top',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap high <strong>D5</strong> to add glassy add9 sparkle.',
          heldMidis: [60, 64, 67],
          targetMidi: 74,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'chord', midis: [60, 64, 67, 74] },
          successText: 'Instant Midwest emo / alt-rock shimmer with zero 7th mud.'
        }
      },
      {
        title: 'Ringing top-string sparkle',
        body: 'Hold one high sparkling tone across changes — like <strong>Cadd9 → Gadd9 → Am(add9) → Fadd9</strong>.',
        audio: [
          { label: '♪ Cadd9 → Fadd9', play: { kind: 'progression', chords: [[60, 64, 67, 74], [53, 57, 60, 67]] } }
        ]
      },
      {
        title: 'add9 vs. plain 9',
        body: '<strong>Cadd9</strong> skips the 7th cleanly. Plain <strong>C9</strong> sneaks in a bluesy ♭7 (B♭).',
        tip: 'Read “add” literally: just add that single note.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [53, 57, 60, 67] } }
        ],
        quiz: {
          prompt: 'Which chord texture did you just hear?',
          options: ['sus2 (no 3rd)', 'add9 (triad + 9th)', 'Minor triad'],
          answer: 1,
          explain: 'Fadd9 (F–A–C–G) keeps its warm major 3rd plus high shimmering 9th.'
        }
      },
      {
        title: 'Check 2: Build Gadd9',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>Gadd9 (G3 – B3 – D4 – A4)</strong>.',
          startMidi: 53,
          octaves: 2,
          target: [55, 59, 62, 69],
          gradingMode: 'exactMidi',
          explain: 'G–B–D with high A4 delivers sparkling add9 warmth in G major.'
        }
      }
    ]
  },

  'rm-sixth-chords': {
    duration: '4 min',
    slides: [
      {
        title: 'Vintage hug vs. noir suspense',
        body: 'Adding the <strong>6th</strong> gives major chords a sunny vintage glow — and turns minor chords dark and cinematic.',
        audio: [
          { label: '♪ C6 (warm) vs. Am6 (noir)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 69], [45, 57, 60, 64, 66]] } }
        ]
      },
      {
        title: 'Major 6th vs. Minor 6th',
        body: '<strong>6 = 1–3–5–6</strong> (C–E–G–A). <strong>m6 = 1–♭3–5–6</strong> (A–C–E–F♯ — bright 6th over dark minor).',
        piano: { startMidi: 57, endMidi: 72, highlights: [60, 64, 67, 69], accentMidis: [69], rootMidi: 60 },
        tip: 'Naming note: Cm6 still uses the major 6th (A, 9 st) — only the 3rd (E♭) is minor.'
      },
      {
        title: 'Exact same notes, different bass',
        body: '<strong>C6</strong> (C–E–G–A) and <strong>Am7</strong> (A–C–E–G) use identical notes — the lowest note picks the mood.',
        compareMode: true,
        audio: [
          { label: 'A: C6 (C bass)', play: { kind: 'chord', midis: [48, 60, 64, 67, 69] } },
          { label: 'B: Am7 (A bass)', play: { kind: 'chord', midis: [45, 60, 64, 67, 69] } }
        ]
      },
      {
        title: 'Warm up C into C6',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap <strong>A</strong> just above G to build vintage C6.',
          heldMidis: [60, 64, 67],
          targetMidi: 69,
          onSuccessAudio: { kind: 'chord', midis: [60, 64, 67, 69] },
          successText: 'Adding the 6th warms C major without any 7th tension.'
        }
      },
      {
        title: 'Dream-pop & gothic endings',
        body: 'Use <strong>6</strong> for bittersweet nostalgia (Mitski) or <strong>m6</strong> for brooding film-noir hooks.',
        tip: 'The 6th inside m6 creates a hidden tritone with the minor 3rd.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [57, 60, 64, 66] } }
        ],
        quiz: {
          prompt: 'Which chord flavor did you just hear?',
          options: ['Warm Major 6th', 'Noir Minor 6th (m6)', 'Plain Major triad'],
          answer: 1,
          explain: 'Am6 (A–C–E–F♯) creates unmistakable gothic minor-6th tension.'
        }
      },
      {
        title: 'Check 2: Build F6',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>F6 (F – A – C – D)</strong>.',
          target: [65, 69, 72, 74],
          explain: 'F–A–C–D forms a warm F6 chord (same notes as Dm7).'
        }
      }
    ]
  },

  'rm-dom7': {
    duration: '4 min',
    slides: [
      {
        title: 'Built-in gravity',
        body: 'Hold <strong>G7</strong> and feel it lean forward like a sprinter demanding to fall home onto <strong>C</strong>.',
        audio: [
          { label: '♪ G7 → C (magnet snap)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Formula: 1 – 3 – 5 – ♭7',
        body: 'Inside G7 (G–B–D–F), <strong>B</strong> and <strong>F</strong> form a restless <strong>tritone</strong>: B climbs to C while F drops to E.',
        piano: { startMidi: 53, endMidi: 71, highlights: [55, 59, 62, 65], accentMidis: [59, 65], rootMidi: 55 }
      },
      {
        title: 'Three 7th colors from G',
        body: 'Hear how moving just the 3rd and 7th flips dreaminess into pull into velvet.',
        audio: [
          { label: '♪ Gmaj7 (dreamy)', play: { kind: 'chord', midis: [55, 59, 62, 66] } },
          { label: '♪ G7 (magnetic pull)', play: { kind: 'chord', midis: [55, 59, 62, 65] } },
          { label: '♪ Gm7 (velvet minor)', play: { kind: 'chord', midis: [55, 58, 62, 65], preferFlats: true } }
        ]
      },
      {
        title: 'Ignite the tritone magnet',
        guidedTouch: {
          instruction: 'G, B, and D are held. Tap <strong>F (♭7)</strong> on top to spark the B–F tritone pull.',
          heldMidis: [55, 59, 62],
          targetMidi: 65,
          onSuccessAudio: { kind: 'chord', midis: [55, 59, 62, 65] },
          successText: 'Hear how urgently G7 now wants to collapse into C?'
        }
      },
      {
        title: 'Blues & garage-rock grit',
        body: 'Garage rock and blues wear dominant 7ths everywhere — even on home chords — for raw attitude.',
        tip: 'Spell dominant 7ths with a lowered ♭7 (C7 = C–E–G–B♭).'
      },
      {
        title: 'Watch the magnet snap',
        body: 'Two notes alone — <strong>B and F</strong> — resolve smoothly inward onto <strong>C and E</strong>.',
        audio: [
          { label: '♪ B–F → C–E', play: { kind: 'progression', chords: [[59, 65], [60, 64]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [60, 64, 67, 70] } }
        ],
        quiz: {
          prompt: 'Which 7th chord did you just hear?',
          options: ['Major 7th (Maj7)', 'Dominant 7th (7)', 'Minor 7th (min7)'],
          answer: 1,
          explain: 'C7 (C–E–G–B♭) carries the bright major triad plus bluesy ♭7.'
        }
      },
      {
        title: 'Check 2: Build A7',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>A7 (A – C♯ – E – G)</strong>.',
          target: [57, 61, 64, 67],
          explain: 'A–C♯–E–G locks in the C♯–G tritone pulling into D/Dm.'
        }
      }
    ]
  },

  'rm-deceptive': {
    duration: '4 min',
    slides: [
      {
        title: 'The emotional plot twist',
        body: 'Build massive expectation for home (<strong>C</strong>) with <strong>G7</strong> — then dodge sideways into <strong>Am</strong>.',
        audio: [
          { label: '♪ G7 → Am (V7 → vi)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Why Am fools your ear',
        body: 'Am shares <strong>C and E</strong> with C major — so the tritone still resolves smoothly while the bass steps up to A.',
        piano: { startMidi: 53, endMidi: 71, highlights: [57, 60, 64], accentMidis: [57], rootMidi: 57 }
      },
      {
        title: 'Three ways to land from G7',
        body: 'Same launchpad, three wildly different destinations.',
        audio: [
          { label: '♪ G7 → C (home)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
          { label: '♪ G7 → Am (bittersweet vi)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
          { label: '♪ G7 → A♭ (cinematic ♭VI)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [56, 60, 63]], preferFlats: true } }
        ]
      },
      {
        title: 'Dodge into Am',
        guidedTouch: {
          instruction: 'C and E just resolved from G7. Tap low <strong>A</strong> instead of C to dodge into bittersweet Am.',
          heldMidis: [60, 64],
          targetMidi: 57,
          onSuccessAudio: { kind: 'chord', midis: [57, 60, 64] },
          successText: 'Instant bittersweet surprise — your verse keeps breathing.'
        }
      },
      {
        title: 'Keep verses alive longer',
        body: 'Use a deceptive twist at bar 4 to avoid sounding finished too early, setting up a bigger chorus drop.',
        tip: 'V7 → ♭VI turns the surprise wide and cinematic.'
      },
      {
        title: 'Full deceptive phrase',
        body: 'Hear how smoothly <strong>C → F → G7 → Am</strong> sets up the dodge.',
        audio: [
          { label: '♪ C → F → G7 → Am', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [55, 59, 62, 65], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[43, 55, 59, 62], [50, 57, 60, 66], [52, 59, 64, 67]] } }
        ],
        quiz: {
          prompt: 'How did D7 resolve in the key of G?',
          options: ['Resolved Home (V7 → I)', 'Deceptive Twist (V7 → vi)', 'Plagal Sigh'],
          answer: 1,
          explain: 'D7 dodged sideways into Em (vi) instead of landing home on G.'
        }
      },
      {
        title: 'Check 2: Build deceptive target Em',
        pianoQuiz: {
          prompt: 'In G major, tap the deceptive target <strong>Em (E – G – B)</strong>.',
          target: [64, 67, 71],
          explain: 'Em shares G and B with G major, making it a seamless deceptive twist.'
        }
      },
      {
        title: 'Complete Bar 4 (DAW transfer)',
        audio: [
          { label: '♪ C → F → G7 → ?', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 65]] } }
        ],
        quiz: {
          prompt: 'You want Bar 4 to dodge home C for a bittersweet plot twist before the chorus. Which chord drops into Bar 4?',
          options: ['C major (expected home)', 'Am (deceptive vi twist)', 'G7 repeated again'],
          answer: 1,
          explain: 'Am shares C and E with home C, surprising the ear smoothly without sounding wrong.'
        }
      }
    ]
  },

  'rm-dim-chords': {
    duration: '4 min',
    slides: [
      {
        title: 'Squeezed noir tension',
        body: 'Squeeze both the 3rd and 5th inward into back-to-back minor 3rds for eerie, cinematic suspense.',
        audio: [
          { label: '♪ C° vs. C°7', play: { kind: 'progression', chords: [[60, 63, 66], [60, 63, 66, 69]], preferFlats: true } }
        ]
      },
      {
        title: 'Why B𝄫 and C♭ exist',
        body: 'Chords stack <strong>one letter per step</strong> (1–3–5–7). On C°7, the 7th letter must be B — so it is spelled <strong>B𝄫</strong> instead of A, keeping 1–♭3–♭5–𝄫7 readable.',
        tip: 'C♭ works the same way — same physical key as B, cleaner chord spelling.'
      },
      {
        title: '° (1–♭3–♭5) and °7 (1–♭3–♭5–𝄫7)',
        body: 'Every gap is 3 semitones. Double-flat 7 (<strong>B𝄫</strong>) sits on the same physical key as A.',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 63, 66, 69], accentMidis: [69], rootMidi: 60, preferFlats: true, noteLabels: { 69: 'B𝄫' } }
      },
      {
        title: 'Symmetrical triads: ° (3+3) & + (4+4)',
        body: 'Stack <strong>4+4</strong> for <strong>C+ (C–E–G♯)</strong>, floating upward — while <strong>3+3+3+3</strong> divides 12 evenly, giving only <strong>3 unique °7 chords</strong>.',
        audio: [
          { label: '♪ C° (3+3 squeezed) vs. C+ (4+4 floating)', play: { kind: 'progression', chords: [[60, 63, 66], [60, 64, 68]] } }
        ],
        tip: 'Both triads are symmetrical — shift °7 up 3 frets for the exact same notes.'
      },
      {
        title: 'Cm vs. C° vs. C°7',
        body: 'Hear tension tighten each time you squeeze another note down.',
        audio: [
          { label: '♪ Cm (minor)', play: { kind: 'chord', midis: [60, 63, 67], preferFlats: true } },
          { label: '♪ C° (diminished triad)', play: { kind: 'chord', midis: [60, 63, 66], preferFlats: true } },
          { label: '♪ C°7 (full noir)', play: { kind: 'chord', midis: [60, 63, 66, 69], preferFlats: true, noteLabels: { 69: 'B𝄫' } } }
        ]
      },
      {
        title: 'Squeeze G down into C°',
        guidedTouch: {
          instruction: 'C and E♭ are held. Lower G down one key to <strong>G♭</strong> to squeeze Cm into C°.',
          heldMidis: [60, 63],
          targetMidi: 66,
          preferFlats: true,
          onSuccessAudio: { kind: 'chord', midis: [60, 63, 66] },
          successText: 'Two stacked minor 3rds (3+3) lock in diminished tension.'
        }
      },
      {
        title: 'Symmetrical climb',
        body: 'Hear C°7 step up symmetrically in minor 3rds back to C.',
        audio: [
          { label: '♪ C–E♭–G♭–B𝄫–C', play: { kind: 'scale', midis: [60, 63, 66, 69, 72], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [59, 62, 65] } }
        ],
        quiz: {
          prompt: 'Which triad did you just hear?',
          options: ['Major triad', 'Minor triad', 'Diminished triad (°)'],
          answer: 2,
          explain: 'B° (B–D–F) stacks two tight minor 3rds.'
        }
      },
      {
        title: 'Check 2: Build F♯°',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>F♯° (F♯ – A – C)</strong>.',
          target: [66, 69, 72],
          explain: 'F♯–A–C builds the squeezed diminished triad (vii° in G).'
        }
      }
    ]
  },

  'rm-half-dim': {
    duration: '5 min',
    slides: [
      {
        title: 'Noir velvet: m7♭5 (ø7)',
        body: 'The <strong>half-diminished</strong> chord (<strong>ø7</strong>) blends a dark diminished triad with a soft minor 7th — pure lo-fi, R&amp;B, and anime OST ache.',
        audio: [
          { label: '♪ Bm7♭5 → E7 → Am7', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Formula: 1 – ♭3 – ♭5 – ♭7',
        body: 'Take a minor 7th chord (<strong>Bm7</strong>: B–D–F♯–A) and lower the 5th one half step to <strong>F</strong> (<strong>Bm7♭5</strong>).',
        piano: { startMidi: 57, endMidi: 72, highlights: [59, 62, 65, 69], accentMidis: [65], rootMidi: 59, preferFlats: true }
      },
      {
        title: 'Full °7 vs. half-diminished ø7',
        body: 'Compare eerie symmetrical <strong>B°7</strong> (with G♯/A♭) against bittersweet, dreamy <strong>Bm7♭5</strong> (with A).',
        compareMode: true,
        audio: [
          { label: 'A: B°7 (B–D–F–A♭, dramatic)', play: { kind: 'chord', midis: [59, 62, 65, 68], preferFlats: true } },
          { label: 'B: Bm7♭5 (B–D–F–A, wistful)', play: { kind: 'chord', midis: [59, 62, 65, 69] } }
        ]
      },
      {
        title: 'Tilt Bm7 into Bm7♭5',
        guidedTouch: {
          instruction: 'B, D, and A are held. Tap <strong>F</strong> (♭5) to turn ordinary Bm7 into bittersweet Bm7♭5.',
          heldMidis: [59, 62, 69],
          targetMidi: 65,
          onSuccessAudio: { kind: 'chord', midis: [59, 62, 65, 69] },
          successText: 'That half-diminished sigh launches straight into E7 → Am.'
        }
      },
      {
        title: 'The minor iiø7 → V7 → i turnaround',
        body: 'In minor keys, <strong>ii</strong> naturally becomes <strong>iiø7</strong>. That single chord powers jazz, neo-soul, dream-pop, and dramatic game soundtracks.',
        audio: [
          { label: '♪ Am7 → Bm7♭5 → E7 → Am7', play: { kind: 'progression', chords: [[57, 60, 64, 67], [59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Also lives naturally in Major!',
        body: 'Play the 7th diatonic chord in C major all on white keys: <strong>B – D – F – A</strong> gives you instant <strong>viiø7</strong>.',
        tip: 'Same shape, two homes: iiø7 in minor and viiø7 in major.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Which classic minor cadence did you just hear?',
          options: ['Major I → IV → V', 'Minor iiø7 → V7 → i', 'Plagal IV → I', 'Phrygian i → ♭II'],
          answer: 1,
          explain: 'Bm7♭5 (iiø7) → E7 (V7) → Am7 (i) is the signature minor turnaround.'
        }
      },
      {
        title: 'Check 2: Build F♯m7♭5 (ø7)',
        pianoQuiz: {
          prompt: 'Tap all 4 keys of <strong>F♯m7♭5 (F♯ – A – C – E)</strong>.',
          target: [66, 69, 72, 76],
          explain: 'F♯–A–C–E is the iiø7 turnaround chord in E minor.'
        }
      }
    ]
  },

  'rm-passing-dim': {
    duration: '4 min',
    slides: [
      {
        title: 'Creeping chromatic glue',
        body: 'Slip a <strong>C♯°7</strong> into the crack between <strong>C</strong> and <strong>Dm7</strong> for silky, suspenseful motion.',
        audio: [
          { label: '♪ C → C♯°7 → Dm7', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69]] } }
        ]
      },
      {
        title: 'Half-step crawl into Dm7',
        body: '<strong>C♯°7</strong> (C♯–E–G–B♭) puts its bottom note one half step beneath D, pulling smoothly into <strong>Dm7</strong>.',
        piano: { startMidi: 60, endMidi: 72, highlights: [61, 64, 67, 70], accentMidis: [61], rootMidi: 61, preferFlats: true, noteLabels: { 61: 'C♯', 70: 'B♭' } }
      },
      {
        title: 'Plain climb vs. chromatic spine',
        body: 'Hear how °7 bridges fill every whole-step gap with velvet tension.',
        compareMode: true,
        audio: [
          { label: 'A: Plain C → Dm7 → Em7', play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 60, 65, 69], [52, 62, 67, 71]] } },
          { label: 'B: With C♯°7 & D♯°7 bridges', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69], [51, 63, 66, 69, 72], [52, 62, 67, 71]], noteLabels: { 61: 'C♯', 70: 'B♭' } } }
        ]
      },
      {
        title: 'Build C♯°7 beneath E–G–B♭',
        guidedTouch: {
          instruction: 'E, G, and B♭ are held. Tap <strong>C♯</strong> underneath to build the creeping C♯°7 bridge.',
          heldMidis: [64, 67, 70],
          targetMidi: 61,
          preferFlats: true,
          noteLabels: { 61: 'C♯', 70: 'B♭' },
          onSuccessAudio: { kind: 'chord', midis: [61, 64, 67, 70] },
          successText: 'Now C♯ crawls straight up one half step into D.'
        }
      },
      {
        title: 'Keep passing °7 brief',
        body: 'Let a passing °7 flash for just 1–2 beats to connect whole-step chord changes without hijacking the key.',
        tip: 'Works between I→ii, ii→iii, and IV→V.'
      },
      {
        title: 'Classic turnaround',
        body: 'Hear the full chromatic arc resolving smoothly back home.',
        audio: [
          { label: '♪ C → C♯°7 → Dm7 → G7 → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69], [55, 59, 62, 65], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69]] } }
        ],
        quiz: {
          prompt: 'What connected C and Dm7?',
          options: ['Plain diatonic climb', 'Chromatic passing °7 bridge', 'Deceptive twist (V7 → vi)', 'Plagal sigh (IV → I)'],
          answer: 1,
          explain: 'C♯°7 slipped cleanly into the half-step crack between C and D.'
        }
      },
      {
        title: 'Check 2: Build C♯°7',
        pianoQuiz: {
          prompt: 'Tap <strong>C♯°7</strong> (<strong>C♯ – E – G – B♭</strong>).',
          target: [61, 64, 67, 70],
          preferFlats: true,
          noteLabels: { 61: 'C♯', 70: 'B♭' },
          explain: 'C♯–E–G–B♭ bridges smoothly straight into Dm7.'
        }
      }
    ]
  },

  'rm-vocal-tones': {
    duration: '4 min',
    slides: [
      {
        title: 'Why certain vocal notes ache',
        body: 'Landing on a chord tone rests; leaning on a <strong>non-chord tension</strong> makes your voice cry out before exhaling.',
        audio: [
          { label: '♪ F5 (4th) exhaling to E5 (3rd) over C', play: { kind: 'progression', chords: [[48, 60, 64, 67, 77], [48, 60, 64, 67, 76]] } }
        ]
      },
      {
        title: 'Diatonic (9, 4) vs. borrowed (♭6)',
        body: 'Pillars <strong>1, 3, 5</strong> rest safely. <strong>9</strong> and <strong>4</strong> stay inside C major; <strong>♭6 (A♭)</strong> is borrowed chromatically from parallel C minor.',
        piano: { startMidi: 60, endMidi: 83, highlights: [60, 64, 67, 74, 77, 80], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Three aching resolutions over C',
        body: 'Hear each tension lean hard on the downbeat, then melt cleanly into rest.',
        audio: [
          { label: '♪ 9 → 1 (D → C)', play: { kind: 'progression', chords: [[60, 64, 67, 74], [60, 64, 67, 72]] } },
          { label: '♪ 4 → 3 (F → E)', play: { kind: 'progression', chords: [[60, 64, 67, 77], [60, 64, 67, 76]] } },
          { label: '♪ ♭6 → 5 (A♭ → G)', play: { kind: 'progression', chords: [[60, 64, 67, 80], [60, 64, 67, 79]], preferFlats: true } }
        ]
      },
      {
        title: 'Let the melody exhale',
        guidedTouch: {
          instruction: 'C, E, and G are held underneath aching F5. Tap <strong>E5</strong> to let the tension exhale cleanly.',
          heldMidis: [60, 64, 67],
          targetMidi: 76,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'progression', chords: [[48, 60, 64, 67, 77], [48, 60, 64, 67, 76]] },
          successText: 'That gentle 4 → 3 exhale is pure emotional vocal phrasing.'
        }
      },
      {
        title: 'Common-tone hook trick',
        body: 'Hold one single note (<strong>B4</strong>) across <strong>C → F → Am → G</strong> and watch harmony morph its emotion underneath.',
        audio: [
          { label: '♪ Held B4 across C → F → Am → G', play: { kind: 'progression', chords: [[48, 55, 64, 71], [41, 53, 57, 60, 71], [45, 57, 60, 64, 71], [43, 55, 62, 71]] } }
        ]
      },
      {
        title: 'Dark ♭6 sigh drill',
        body: 'Sing <strong>G → A♭ → G</strong> over a held C chord to feel that haunting minor cry dissolve.',
        audio: [
          { label: '♪ G → A♭ → G over C', play: { kind: 'progression', chords: [[60, 64, 67, 79], [60, 64, 67, 80], [60, 64, 67, 79]], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } }
        ],
        quiz: {
          prompt: 'What melodic move did you hear over C?',
          options: ['Tension → release (9 → 1)', 'Static chord tone', 'Half-step bass pedal', 'Diminished °7 climb'],
          answer: 0,
          explain: 'D5 (9th) leaned above C major before exhaling down to root C5.'
        }
      },
      {
        title: 'Check 2: Spot the ♭6 ache',
        pianoQuiz: {
          prompt: 'Over C major, tap the haunting <strong>♭6 tension note (A♭4)</strong>.',
          target: [68],
          gradingMode: 'exactMidi',
          preferFlats: true,
          explain: 'A♭ sits one half step above G, creating a bittersweet minor cry.'
        }
      }
    ]
  },

  'rm-form': {
    duration: '4 min',
    slides: [
      {
        title: 'Hooks feel like a conversation',
        body: 'Great melodies ask a <strong>question</strong> on an open note and deliver an <strong>answer</strong> that lands home.',
        compareMode: true,
        audio: [
          { label: 'A: Question (hangs on D)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
          { label: 'B: Answer (lands on C)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 60] } }
        ]
      },
      {
        title: 'Motif, contour & period',
        body: '<strong>Motif:</strong> short 3–5 note seed. <strong>Contour:</strong> arch toward your peak word. <strong>Period:</strong> Question → Answer.',
        audio: [
          { label: '♪ Complete Question → Answer', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62, 60, 64, 67, 65, 64, 60] } }
        ]
      },
      {
        title: 'Verse restraint vs. chorus lift',
        body: 'Lift the chorus vocal register higher than the verse so it soars before extra instruments enter.',
        compareMode: true,
        audio: [
          { label: 'A: Low verse contour', play: { kind: 'scale', midis: [60, 62, 64, 62, 60] } },
          { label: 'B: Soaring chorus lift', play: { kind: 'scale', midis: [67, 69, 72, 71, 67] } }
        ]
      },
      {
        title: 'Land the answer home',
        guidedTouch: {
          instruction: 'Phrase 1 hung open on D. Tap <strong>C</strong> to close the Answer phrase cleanly home.',
          heldMidis: [64, 67],
          targetMidi: 60,
          onSuccessAudio: { kind: 'scale', midis: [60, 64, 67, 65, 64, 60] },
          successText: 'Changing just the final note finishes the musical sentence.'
        }
      },
      {
        title: 'Reuse more, write less',
        body: 'Keep your first three bars identical and change only the final resting note — D the first time, C the second.',
        tip: 'Save your highest vocal notes for the chorus hook.'
      },
      {
        title: 'Rising motif sequence',
        body: 'Hear a single 3-note seed climb step-by-step straight into a peak.',
        audio: [
          { label: '♪ Motif sequence', play: { kind: 'scale', midis: [60, 64, 67, 62, 65, 69, 64, 67, 71, 72] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } }
        ],
        quiz: {
          prompt: 'How did this phrase end?',
          options: ['Open Question (unfinished)', 'Closed Answer (home)', 'Static single note', 'Diminished cliffhanger'],
          answer: 0,
          explain: 'Pausing on D leaves an unfinished question demanding a home answer on C.'
        }
      },
      {
        title: 'Check 2: Lift a chorus',
        quiz: {
          prompt: 'Which melody change instantly lifts a chorus above the verse?',
          options: [
            'Keep identical low notes',
            'Raise the vocal register higher',
            'Delete every motif',
            'Avoid resting on beat 1'
          ],
          answer: 1,
          explain: 'Stepping up in pitch register gives the chorus instant height.'
        }
      }
    ]
  },

  'rm-circle5': {
    duration: '5 min',
    slides: [
      {
        title: 'Fit any song to your voice',
        body: 'The <strong>Circle of Fifths</strong> is your GPS for transposing progressions cleanly into your richest vocal range.',
        audio: [
          { label: '♪ Clockwise 5ths: C → G → D → A', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }
        ]
      },
      {
        title: '5ths add sharps, 4ths add flats',
        body: 'Clockwise <strong>+P5</strong> adds 1 sharp (C→G→D→A→E). Counter-clockwise <strong>+P4</strong> adds 1 flat (C→F→B♭→E♭).',
        audio: [
          { label: '♪ Counter-clockwise: C → F → B♭', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [58, 62, 65]], preferFlats: true } }
        ]
      },
      {
        title: 'Same I–V–vi–IV, two keys',
        body: 'Identical emotional story — shifting up two semitones only moves the vocal ceiling.',
        compareMode: true,
        audio: [
          { label: 'A: Key of C (C–G–Am–F)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: 'B: Key of D (D–A–Bm–G)', play: { kind: 'progression', chords: [[62, 66, 69], [57, 61, 64], [59, 62, 66], [55, 59, 62]] } }
        ]
      },
      {
        title: 'Build G major’s V chord',
        guidedTouch: {
          instruction: 'G major has 1 sharp (F♯). D and A are held — tap <strong>F♯</strong> to build its V chord (D major).',
          heldMidis: [62, 69],
          targetMidi: 66,
          onSuccessAudio: { kind: 'chord', midis: [62, 66, 69] },
          successText: 'D sits one step clockwise from G on the Circle.'
        }
      },
      {
        title: 'Neighbors live next door',
        body: 'On the wheel, <strong>IV</strong> sits one step left and <strong>V</strong> sits one step right (F–C–G, C–G–D).',
        tip: 'Sharp order: F–C–G–D–A–E–B · Flat order: B–E–A–D–G–C–F.'
      },
      {
        title: 'Key of G preview',
        body: 'Hear I–V–vi–IV transposed down into comfortable G major.',
        audio: [
          { label: '♪ G → D → Em → C', play: { kind: 'progression', chords: [[55, 59, 62], [62, 66, 69], [64, 67, 71], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[62, 66, 69], [57, 61, 64], [59, 62, 66], [55, 59, 62]] } }
        ],
        quiz: {
          prompt: 'What did you just hear?',
          options: ['Transposed I–V–vi–IV in a new key', 'Unrelated minor progression', 'Chromatic passing °7 climb', 'Locked pedal bass drone'],
          answer: 0,
          explain: 'D → A → Bm → G keeps the exact I–V–vi–IV shape shifted up into D major.'
        }
      },
      {
        title: 'Check 2: Build G major’s V chord',
        pianoQuiz: {
          prompt: 'Tap <strong>D major (D – F♯ – A)</strong>.',
          target: [62, 66, 69],
          explain: 'D–F♯–A is V in G major.'
        }
      }
    ]
  }
};
