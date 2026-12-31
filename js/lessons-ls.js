/**
 * Sonata v2.0 — Songwriting & Arrangement Side-Track (LS) Micro-Step Lessons (6 lessons: L63–L68)
 * Best after Phase 3. Fixed Am9 voicing [45,55,60,64,71] and restored 3rds on held-B4 vocal hook.
 */

export const LESSONS_LS = {
  'rm-sw-loop-to-song': {
    duration: '5 min',
    slides: [
      {
        title: 'Build the peak, carve away',
        body: 'Build your fullest chorus loop first — then <strong>subtract layers</strong> to carve out the intro, verse, and outro.',
        audio: [
          { label: '♪ Peak loop (Am9 → Fadd9 → Cadd9 → Gadd9)', play: { kind: 'progression', chords: [[45, 55, 60, 64, 71], [41, 53, 57, 60, 67], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } }
        ]
      },
      {
        title: 'The subtractive blueprint',
        body: '<strong>Intro:</strong> 1 sparse element. <strong>Verse:</strong> bass + light groove. <strong>Pre-Chorus:</strong> pull bass/drums out. <strong>Chorus:</strong> unmute everything.',
        tip: 'Same four chords, four completely distinct sections.'
      },
      {
        title: 'Stripped verse vs. unmuted chorus',
        body: 'Zero key changes — purely expanding from thin 2-note shells into full wide chords.',
        compareMode: true,
        audio: [
          { label: 'A: Sparse shells (verse)', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 55], [43, 50]] } },
          { label: 'B: Full spread bloom (chorus)', play: { kind: 'progression', chords: [[45, 55, 60, 64, 71], [41, 53, 57, 60, 67], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } }
        ]
      },
      {
        title: 'Unmute the high shimmer',
        guidedTouch: {
          instruction: 'A, C, and E are held in the verse. Tap <strong>B4</strong> to unmute the top shimmer layer.',
          heldMidis: [57, 60, 64],
          targetMidi: 71,
          onSuccessAudio: { kind: 'chord', midis: [45, 55, 60, 64, 71] },
          successText: 'Adding just the top 9th blooms the loop into full chorus color.'
        }
      },
      {
        title: 'The 1-bar suction cut',
        body: 'Mute bass and chords for 1 bar right before beat 1 of the chorus so the drop hits twice as hard.',
        tip: 'Silence right before impact multiplies perceived size.'
      },
      {
        title: 'Verse shells into chorus bloom',
        body: 'Hear how smoothly thin shells launch straight into wide harmony.',
        audio: [
          { label: '♪ Shell → full bloom', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } }
        ],
        quiz: {
          prompt: 'What created the sudden lift halfway through?',
          options: ['Key change', 'Subtractive layer expansion', 'Half-time snare drop', 'Direct +1 semitone lift'],
          answer: 1,
          explain: 'Same progression opening from thin 2-note shells into full spread chords.'
        }
      },
      {
        title: 'Check 2: Fix an identical verse',
        quiz: {
          prompt: 'Your verse and chorus use the exact same loop and feel identical. Fastest fix?',
          options: ['Add a second lead riff', 'Mute lead & strip verse chords', 'Maximize volume everywhere'],
          answer: 1,
          explain: 'Subtracting layers in the verse makes the chorus bloom when they return.'
        }
      }
    ]
  },

  'rm-sw-contrast': {
    duration: '5 min',
    slides: [
      {
        title: 'Flip two dials for the chorus',
        body: 'A great chorus isn’t just “louder.” Flip at least <strong>two structural dials</strong> at once so listeners feel a new chapter.',
        audio: [
          { label: '♪ Lifted chorus burst', play: { kind: 'progression', chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]] } }
        ]
      },
      {
        title: 'The 4 contrast dials',
        body: '<strong>Harmonic rhythm</strong> (chord speed) · <strong>Rotation</strong> (starting chord) · <strong>Vocal register</strong> (pitch height) · <strong>Density</strong> (sparse vs. wide).',
        tip: 'Save peak register and width for the chorus hook.'
      },
      {
        title: 'Slow dark drift vs. bright lift',
        body: 'Notice both harmonic rhythm AND chord brightness flip cleanly together.',
        compareMode: true,
        audio: [
          { label: 'A: Slow minor drift (Am×2 → F×2)', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [41, 53, 57, 60], [41, 53, 57, 60]] } },
          { label: 'B: Faster lifted major (C→G→Am→F)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]] } }
        ]
      },
      {
        title: 'Launch into bright major I',
        guidedTouch: {
          instruction: 'C and G are held after minor drift. Tap <strong>E4</strong> to burst open onto bright major I.',
          heldMidis: [60, 67],
          targetMidi: 64,
          onSuccessAudio: { kind: 'chord', midis: [48, 60, 64, 67, 72] },
          successText: 'Rotating straight onto bright major I flips the entire sky.'
        }
      },
      {
        title: 'Shoegaze inverted rhythm',
        body: 'Heavy rock and shoegaze often flip the script: busy nervous verses exploding into <strong>slow, massive 2-bar chorus washes</strong>.',
        tip: 'Slowing chord speed down makes fuzz sound towering and hypnotic.'
      },
      {
        title: 'Two-dial checklist',
        body: 'Before keeping a verse-to-chorus join, verify at least two dials shifted sharply.',
        audio: [
          { label: '♪ Transition: Am → Am → C → G', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [48, 60, 64, 67, 72], [43, 59, 62, 67, 71]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [48, 60, 64, 67, 72], [43, 59, 62, 67, 71]] } }
        ],
        quiz: {
          prompt: 'Which two dials flipped halfway through?',
          options: ['Faster harmonic rhythm + lift to I', 'Slower rhythm + lower register', '3/4 waltz shift + minor drop', 'Static loop with zero change'],
          answer: 0,
          explain: 'Am held two bars flips into faster bright C → G major.'
        }
      },
      {
        title: 'Check 2: Flat chorus diagnosis',
        quiz: {
          prompt: 'Your verse already sits at the top of your range changing chords fast. Why does the chorus feel flat?',
          options: ['Verses cannot have melodies', 'No register or momentum headroom left', 'Major chords sound quiet'],
          answer: 1,
          explain: 'If the verse spends your peak energy, the chorus has nowhere higher to climb.'
        }
      }
    ]
  },

  'rm-sw-vocal-hooks': {
    duration: '5 min',
    slides: [
      {
        title: 'Leave space for hooks to echo',
        body: 'Memorable vocal lines leave <strong>breath gaps</strong>, enter slightly early, and lean on aching <strong>9</strong> or <strong>4</strong> tensions.',
        audio: [
          { label: '♪ Vocal pocket pulse', play: { kind: 'rhythm', pattern: [0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 2, 0, 1, 0, 0, 0], bpm: 104, subdivision: 2, groups: [4, 4, 4, 4] } }
        ]
      },
      {
        title: 'Three rules for sticky hooks',
        body: '<strong>Phrase + air</strong> (1.5–2 bars then rest) · <strong>Off-beat entry</strong> (&amp; of 4) · <strong>Tension → anchor</strong> (9/4 → 1/3/5).',
        tip: 'Short memorable phrases beat crowded lyric walls.'
      },
      {
        title: 'Robotic march vs. hook pocket',
        body: 'Hear how entering on the <strong>&amp; of 4</strong> and leaving breath space instantly creates vocal groove.',
        compareMode: true,
        audio: [
          { label: 'A: Square on-beat march', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 2, 0, 2, 0], bpm: 104, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: & of 4 pickup + air', play: { kind: 'rhythm', pattern: [0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 2, 0, 1, 0, 0, 0], bpm: 104, subdivision: 2, groups: [4, 4, 4, 4] } }
        ]
      },
      {
        title: 'Exhale D5 down to C5',
        guidedTouch: {
          instruction: 'C major is held underneath aching D5. Tap <strong>C5</strong> to let the 9th exhale home.',
          heldMidis: [60, 64, 67],
          targetMidi: 72,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] },
          successText: 'That 9 → 1 sigh gives vocal hooks instant emotional pull.'
        }
      },
      {
        title: 'Syllabic density & call-and-response',
        body: 'Pack conversational 8ths in <strong>verses</strong> (busy line), then switch to fewer, longer syllables in the <strong>chorus</strong> so the hook echoes.',
        audio: [
          { label: '♪ Verse chatter → open chorus space', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 0, 3, 0, 0, 0, 2, 0, 0, 0], bpm: 104, subdivision: 4, groups: [4, 4, 4, 4] } }
        ]
      },
      {
        title: 'Quick chorus polish',
        body: 'Nudge your opening syllable half a beat early onto the <strong>&amp; of 4</strong>, ask a question on Bars 1–2, and cut one filler word so Bars 3–4 answer cleanly.',
        tip: 'Breath space lets the hook ring in the listener’s head.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 2, 0, 1, 0, 0, 0], bpm: 104, subdivision: 2, groups: [4, 4, 4, 4] } }
        ],
        quiz: {
          prompt: 'Which vocal phrasing trick did you just hear?',
          options: ['Square on-beat march', '& of 4 pickup + breath space', 'Steady wall-to-wall hits', 'Half-time beat-3 snare only'],
          answer: 1,
          explain: 'Entering early on the & of 4 and leaving rests creates instant vocal bounce.'
        }
      },
      {
        title: 'Check 2: Tap the & of 4 hook entry',
        rhythmTap: {
          slots: 8,
          groups: [2, 2, 2, 2],
          labels: ['1', '&', '2', '&', '3', '&', '4', '&'],
          targetIndices: [0, 4, 7],
          prompt: 'Tap beats <strong>1</strong>, <strong>3</strong>, and the early vocal pickup on <strong>&amp; of 4</strong>.'
        }
      }
    ]
  },

  'rm-sw-riffs-pocket': {
    duration: '5 min',
    slides: [
      {
        title: 'A – A – A – B',
        body: 'Repeat your 1-bar motif <strong>three times</strong> to lock memory, then twist <strong>Bar 4</strong> to slingshot back to Beat 1.',
        audio: [
          { label: '♪ 4-bar A–A–A–B riff', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } }
        ]
      },
      {
        title: 'Craft a Bar-4 twist',
        body: 'Keep Bars 1–3 identical (E–G–A–E). On Bar 4, break one thing: a Phrygian drop (F→E), octave jump, or sudden rest.',
        piano: { startMidi: 52, endMidi: 64, highlights: [52, 53, 55, 57], accentMidis: [53], rootMidi: 52 }
      },
      {
        title: 'Static loop vs. A–A–A–B',
        body: 'Changing just the last 4 notes turns a flat loop into a riff with real forward pull.',
        compareMode: true,
        audio: [
          { label: 'A: Static 4× loop', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52] } },
          { label: 'B: A–A–A–B turnaround', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } }
        ]
      },
      {
        title: 'Trigger the dark Bar-4 twist',
        guidedTouch: {
          instruction: 'E is held. Tap <strong>F</strong> directly above it for a dark Bar-4 Phrygian twist.',
          heldMidis: [52],
          targetMidi: 53,
          onSuccessAudio: { kind: 'progression', chords: [[41, 48, 53], [40, 47, 52]] },
          successText: 'Dropping F → E snaps Bar 4 right back onto Beat 1.'
        }
      },
      {
        title: 'Rhythm beats note count',
        body: 'Two notes (<strong>E5 + F5</strong>) in a sharp syncopated pocket hit harder than a crowded 12-note run.',
        audio: [
          { label: '♪ E5 + F5 pocket', play: { kind: 'rhythm', pattern: [3, 0, 2, 1, 0, 0, 3, 0], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Leave a Bar-4 silence',
        body: 'Dropping out completely for the last 2 beats of Bar 4 builds electric tension before restarting.',
        tip: 'Keep Bars 1–3 untouched; twist only the tail of Bar 4.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } }
        ],
        quiz: {
          prompt: 'Which riff structure did you hear?',
          options: ['A–A–A–B turnaround', 'Identical 4× loop', 'Slow 3/4 waltz', 'Sustained ambient pad'],
          answer: 0,
          explain: 'Three locked bars followed by the A→G→F→E descent pull straight back home.'
        }
      },
      {
        title: 'Check 2: Build the Phrygian twist',
        pianoQuiz: {
          prompt: 'Tap <strong>E</strong> and lowered <strong>♭2 (F)</strong> for the Bar-4 twist.',
          target: [52, 53],
          explain: 'F → E gives heavy riffs an unmistakable turnaround pull.'
        }
      }
    ]
  },

  'rm-sw-bridges': {
    duration: '5 min',
    slides: [
      {
        title: 'Reset the ear before Chorus 3',
        body: 'A great <strong>bridge</strong> or breakdown interrupts autopilot for 8 bars so the final chorus feels newly earned.',
        audio: [
          { label: '♪ Bridge climb: G7 → A♭ → B♭ → C', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Three bridge engines',
        body: '<strong>Starve tonic (I)</strong> until the final chorus · <strong>Drop to Half-Time</strong> · <strong>Harmonic pivot</strong> (V7→♭VI, borrowed iv, chromatic mediant).',
        tip: 'End Bar 8 firmly on V7 or ♭VII as a launchpad.'
      },
      {
        title: 'Half-time drop vs. harmonic dodge',
        body: 'Two totally different ways to shatter listener expectations right before the payoff.',
        compareMode: true,
        audio: [
          { label: 'A: Straight → Half-Time drop', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2, 3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4, 4, 4] } },
          { label: 'B: G7 → A♭ → B♭ → C climb', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Build ♭VI (A♭) to starve tonic C',
        guidedTouch: {
          instruction: 'A♭ and C are held. Tap <strong>E♭</strong> to complete borrowed ♭VI and dodge home C.',
          heldMidis: [56, 60],
          targetMidi: 63,
          preferFlats: true,
          onSuccessAudio: { kind: 'chord', midis: [56, 60, 63] },
          successText: 'Dodging into A♭ builds unstoppable hunger for the final chorus.'
        }
      },
      {
        title: 'Quiet drop → crescendo → blast',
        body: 'Strip Bars 1–4 down to bare voice and one chord, swell across Bars 5–8, then slam open wide.',
        audio: [
          { label: '♪ Bridge build swell', play: { kind: 'scale', midis: [55, 56, 58, 60, 63, 65, 67], crescendo: true } }
        ]
      },
      {
        title: 'Bar-8 launchpad into the final chorus',
        body: 'After starving home for 7 bars, landing on <strong>V7</strong> snaps straight back into a massive final chorus.',
        audio: [
          { label: '♪ Am → F → G7 → C launchpad', play: { kind: 'progression', chords: [[45, 57, 60, 64], [41, 53, 57, 60], [43, 55, 59, 62, 65], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2, 3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4, 4, 4] } }
        ],
        quiz: {
          prompt: 'Which breakdown move kicked in halfway through?',
          options: ['Half-time drop', '3/4 waltz switch', '6/8 compound sway', 'Direct key modulation'],
          answer: 0,
          explain: 'Moving the snare from 2 & 4 onto beat 3 only halves the perceived groove.'
        }
      },
      {
        title: 'Check 2: Why avoid tonic I?',
        quiz: {
          prompt: 'Why skip the tonic chord (I) during an 8-bar bridge?',
          options: ['Forbidden in bridges', 'Starves the ear so the final chorus explodes', 'Shortens the song'],
          answer: 1,
          explain: 'Delaying home creates huge tension and release.'
        }
      }
    ]
  },

  'rm-sw-three-lanes': {
    duration: '5 min',
    slides: [
      {
        title: 'Fix mud with lanes, not plugins',
        body: '90% of muddy demos come from bass, chords, and melody fighting inside the <strong>exact same octave</strong>.',
        audio: [
          { label: '♪ Clean 3-lane Cmaj9', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
        ]
      },
      {
        title: 'Three instrument roles',
        body: 'Give each layer one job: <strong>Foundation</strong> (kick/bass anchor), <strong>Bed</strong> (chords/pads), and <strong>Lead</strong> (vocal/hook). Mute anything with no clear role.',
        piano: { startMidi: 36, endMidi: 76, highlights: [36, 52, 55, 59, 74], accentMidis: [74], rootMidi: 36 },
        tip: 'For EQ carving & mono low-end, see the Production side-track.'
      },
      {
        title: 'Crowded mud vs. 3-lane clarity',
        body: 'Identical C major harmony — separating registers turns sludge into widescreen clarity.',
        compareMode: true,
        audio: [
          { label: 'A: Crowded low mud', play: { kind: 'chord', midis: [36, 40, 43, 47, 48] } },
          { label: 'B: Clean 3-lane Cmaj9', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
        ]
      },
      {
        title: 'Crown Lane 3 with shimmer',
        guidedTouch: {
          instruction: 'Low bass and mid bed are clean. Tap <strong>D5</strong> in Lane 3 for airy top shimmer.',
          heldMidis: [52, 55, 59],
          targetMidi: 74,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'chord', midis: [36, 52, 55, 59, 74] },
          successText: 'Three distinct vertical lanes keep every part crystal clear.'
        }
      },
      {
        title: 'Ask which lane is empty',
        body: 'Before adding a synth or guitar layer, check which vertical lane is still open.',
        tip: 'Wide spacing makes 3 instruments sound bigger than 12.'
      },
      {
        title: 'Full spread vs. mud check',
        body: 'Listen back to back to cement the sound of clean register separation.',
        audio: [
          { label: '♪ Mud → 3-lane Cmaj9', play: { kind: 'progression', chords: [[36, 40, 43, 47, 48], [36, 52, 55, 59, 74]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[41, 45, 48, 52, 53], [41, 57, 60, 64, 79]] } }
        ],
        quiz: {
          prompt: 'Why did the second hit sound dramatically clearer?',
          options: ['Different minor key', 'Vertical 3-lane separation', 'Half-time drum switch', 'Added distortion pedal'],
          answer: 1,
          explain: 'Moving 3rds and 7ths out of the low octave eliminates mud immediately.'
        }
      },
      {
        title: 'Check 2: Build 3-lane Cmaj9',
        pianoQuiz: {
          prompt: 'Build <strong>3-lane Cmaj9</strong>: <strong>C2 – E3 – B3 – D4</strong>.',
          startMidi: 36,
          octaves: 2,
          target: [36, 52, 59, 62],
          gradingMode: 'exactMidi',
          explain: 'Low C2 sub + open mid E3/B3 + top D4 shimmer keeps every lane separate.'
        }
      }
    ]
  }
};
