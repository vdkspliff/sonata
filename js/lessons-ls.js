/**
 * Sonata — Songwriting & Arrangement Side-Track (LS) Interactive Lessons (6 handcrafted lessons)
 * Optional applied music theory and arrangement track — best after Phase 3.
 * Zero DAW/EQ/plugin tutorials; modern alt-rock, shoegaze, indie, and vocal voice.
 */

export const LESSONS_LS = {
  /* =========================================================================
   * SIDE-TRACK — SONGWRITING & ARRANGEMENT (ls-songwriting)
   * ========================================================================= */

  'rm-sw-loop-to-song': {
    duration: '5 min',
    slides: [
      {
        title: 'Build the peak first, then carve away',
        body: 'Most demos die as an 8-bar loop because writers keep trying to invent a fifth and sixth new idea. Pros do the opposite: build your fullest chorus loop first, then <strong>subtract layers</strong> to carve out the intro, verse, and outro.',
        audio: [
          { label: '♪ Full peak loop (Am9 → Fadd9 → Cadd9 → Gadd9)', play: { kind: 'progression', chords: [[45, 57, 60, 64, 71], [41, 53, 57, 60, 67], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } }
        ]
      },
      {
        title: 'The subtractive blueprint',
        body: 'Take that single peak loop and reveal it piece by piece:<br>• <strong>Intro:</strong> Strip down to 1 element (sparse root/5th shell or single riff).<br>• <strong>Verse:</strong> Bring in bass + understated groove; mute high shimmer so vocals own the center.<br>• <strong>Pre-Chorus:</strong> Pull the bass or drums out for 1–2 bars to create suction.<br>• <strong>Chorus:</strong> Unmute everything at once — the exact same chords now feel massive.',
        audio: [
          { label: '♪ Sparse 2-note intro shell (A5 → F5 → C5 → G5)', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 55], [43, 50]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Stripped verse vs. Unmuted chorus',
        body: 'Notice these are the <em>exact same four chords</em>. Nothing about the key or harmony changed — only how many layers ring at once.',
        audio: [
          { label: '♪ A: Sparse stripped verse (quiet shells)', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 55], [43, 50]], velocity: 0.48 } },
          { label: '♪ B: Full unmuted chorus bloom (wide & loud)', play: { kind: 'progression', chords: [[45, 57, 60, 64, 71], [41, 53, 57, 60, 67], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]], velocity: 0.9 } }
        ]
      },
      {
        title: 'The 1-bar pre-chorus mute trick',
        body: 'Cutting the bass and chords right before beat 1 of the chorus makes the drop feel twice as huge without turning up any volume knob.<br><br><strong>Practice drill:</strong> Take any 4-chord progression and play 4 bars as bare roots/5ths, then immediately open into 4 bars of full wide-spread chords.',
        tip: 'Whenever you feel stuck writing a second section, don’t write a new chord progression yet — mute half of your existing loop and sing over the space.'
      },
      {
        title: 'Check 1: Blind ear check — What created the lift?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 52], [41, 48], [48, 60, 64, 67, 74], [43, 55, 59, 62, 69]] } }
        ],
        quiz: {
          prompt: 'Listen to how this progression transforms halfway through. What created the sudden lift?',
          options: [
            'Switching into a brand-new key signature',
            'Expanding from thin 2-note shells into full wide-spread chords (subtractive contrast)',
            'Doubling the tempo halfway through',
            'Adding a Phrygian ♭2 crush'
          ],
          answer: 1,
          explain: 'Same harmony, bigger arrangement — stripping the first two bars down to 2-note shells makes the full spread chords bloom massively.'
        }
      },
      {
        title: 'Check 2: Fix an identical verse & chorus',
        quiz: {
          prompt: 'You have a killer 4-bar chorus loop with drums, bass, fuzzy chords, and a high lead riff, but your verse feels identical to the chorus. What is the fastest fix?',
          options: [
            'Stack a second lead riff on top of the chorus',
            'Mute the high lead and strip the chords down to a sparse pulse during the verse so the chorus blooms when they return',
            'Play the entire song at maximum volume from bar 1',
            'Replace every chord with a chromatic passing chord'
          ],
          answer: 1,
          explain: 'Subtracting layers in the verse creates emotional contrast and room for the vocal — turning your existing loop into a real song arc.'
        }
      }
    ]
  },

  'rm-sw-contrast': {
    duration: '5 min',
    slides: [
      {
        title: 'A chorus is more than “the verse, louder”',
        body: 'If your chorus just sounds like the verse with extra volume, listeners tune out. Great choruses flip at least <strong>two structural dials</strong> at once: chord speed (<strong>harmonic rhythm</strong>), <strong>vocal height</strong>, <strong>starting chord</strong>, or <strong>rhythmic density</strong>.',
        audio: [
          { label: '♪ Lifted chorus burst (C → G → Am → F)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]] } }
        ]
      },
      {
        title: 'The 4 contrast dials',
        body: '1. <strong>Harmonic Rhythm:</strong> Hold verse chords for 2 full bars each (drifting), then switch every bar in the chorus (driving) — or vice versa.<br>2. <strong>Rotation:</strong> Start the verse on <code>vi</code> (<code>Am → F</code>), then launch the chorus on <code>I</code> (<code>C → G → Am → F</code>).<br>3. <strong>Vocal Register:</strong> Keep the verse low and conversational; leap up a 4th or 5th for the chorus hook.<br>4. <strong>Density:</strong> Sparse/syncopated verse → sustained wide wall of sound in the chorus.'
      },
      {
        title: 'A/B Ear Contrast: Dark slow drift vs. Bright driving lift',
        body: 'Hear how holding <code>Am</code> and <code>F</code> for two bars each sets a brooding, patient verse — and rotating straight up into faster, brighter <code>C → G → Am → F</code> flings the doors wide open.',
        audio: [
          { label: '♪ A: Slow, dark verse drift (Am → Am → F → F)', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [41, 53, 57, 60], [41, 53, 57, 60]] } },
          { label: '♪ B: Faster, lifted major chorus (C → G → Am → F)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 72], [43, 59, 62, 67, 71], [45, 60, 64, 69, 72], [41, 57, 60, 65, 69]] } }
        ]
      },
      {
        title: 'Flipping the script in shoegaze & heavy rock',
        body: 'Pop usually speeds up the chords in the chorus, but heavy alt-rock and shoegaze often flip it: a busy, nervous verse riff suddenly explodes into <strong>slow, massive 2-bar sustained chorus chords</strong>. Slowing harmonic rhythm down makes a chorus feel towering and hypnotic.',
        tip: '<strong>Quick self-check:</strong> When moving from verse into chorus, aim to flip at least <strong>two</strong> dials (for example: higher vocal register + faster harmonic rhythm).'
      },
      {
        title: 'Check 1: Blind ear check — What changed?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 57, 60, 64], [45, 57, 60, 64], [48, 60, 64, 67, 72], [43, 59, 62, 67, 71]] } }
        ],
        quiz: {
          prompt: 'Listen to the transition halfway through. Which two dials changed to launch the chorus?',
          options: [
            'Slower harmonic rhythm and lower register',
            'Faster harmonic rhythm and a lift from minor vi up to bright major I',
            'Switching from 4/4 to 7/8',
            'Dropping down to a single pedal note'
          ],
          answer: 1,
          explain: 'The first half sits on Am for two bars; the second half doubles the chord-change speed and lifts directly into bright C major → G major.'
        }
      },
      {
        title: 'Check 2: Diagnose a flat chorus',
        quiz: {
          prompt: 'Your verse melody already sits at the top of your vocal range and changes chords every two beats. Why might your chorus feel flat?',
          options: [
            'Because verses are not allowed to have melodies',
            'The verse already spent your peak register and momentum, leaving nowhere higher or wider for the chorus to go',
            'Because you used a major chord in the chorus',
            'Because chords should never repeat inside a song'
          ],
          answer: 1,
          explain: 'Contrast requires headroom — save your highest register and widest momentum for the chorus so the lift actually lands.'
        }
      }
    ]
  },

  'rm-sw-vocal-hooks': {
    duration: '5 min',
    slides: [
      {
        title: 'Space, timing, and the ache that sticks',
        body: 'Amateur vocal melodies cram words into every single beat. Unforgettable hooks leave <strong>breath space</strong> between short phrases, enter slightly <em>early</em> or <em>late</em> against beat 1, and lean on aching tension notes (<code>9</code> or <code>4</code>) right before landing home.',
        audio: [
          { label: '♪ 9th leaning into root over C (D5 → C5)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } }
        ]
      },
      {
        title: 'Three rules for sticky vocal hooks',
        body: '• <strong>Phrase + Air:</strong> Sing for 1.5–2 bars, then leave a clear gap so the lyric actually echoes in the listener’s head.<br>• <strong>Off-Beat Entry:</strong> Start the chorus hook on the <strong>“&amp; of 4”</strong> (pickup) or slightly <em>after</em> beat 1 so it glides over the drums instead of marching robotically.<br>• <strong>Tension → Anchor:</strong> Hit your most emotional word on the <code>9th</code> or <code>4th</code>, then step cleanly down into <code>1</code>, <code>3</code>, or <code>5</code>.',
        audio: [
          { label: '♪ Hear 9th → 1 sigh (Cadd9 → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Square march vs. Hook pocket',
        body: 'Compare a flat on-beat phrase against a phrase that kicks off on the <strong>“&amp; of 4”</strong> and leaves clean breathing room at the end.',
        audio: [
          { label: '♪ A: Square on-beat phrase (robotic rhythm)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 2, 0, 2, 0], bpm: 104, subdivision: 2 } },
          { label: '♪ B: Anticipated phrase + breath gap (hook pocket)', play: { kind: 'rhythm', pattern: [0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 2, 0, 1, 0, 0, 0], bpm: 104, subdivision: 2 } }
        ]
      },
      {
        title: 'The one-note hook trick',
        body: 'Try holding or repeating a single high vocal note (like <code>B4</code>) while the chords shift beneath it (<strong>C → F → Am → G</strong>). The harmony changes the emotional color of your voice automatically — shifting that exact same <code>B4</code> from dreamy <strong>Maj7 → floating ♯4 → aching 9 → settled 3</strong> without forcing acrobatic runs.',
        audio: [
          { label: '♪ Held B4 across C → F → Am → G', play: { kind: 'progression', chords: [[48, 55, 64, 71], [41, 53, 60, 71], [45, 57, 64, 71], [43, 55, 62, 71]] } }
        ],
        tip: '<strong>Vocal rule:</strong> If a chorus feels stiff, nudge your very first syllable half a beat early onto the <strong>“&amp; of 4”</strong> and drop one unnecessary filler word at the end of the bar.'
      },
      {
        title: 'Check 1: Blind ear check — Follow the top voice',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67, 74], [48, 60, 64, 67, 72]] } }
        ],
        quiz: {
          prompt: 'Listen to the top vocal note moving over the held chord. What melodic move did you hear?',
          options: [
            'Jumping up a full octave without resolving',
            'Leaning on an aching tension tone (9th) and stepping down into a stable chord tone',
            'Dropping down to a flat 5th',
            'Staying on the exact same root note'
          ],
          answer: 1,
          explain: 'The top note leans on D5 (the 9th) right above C5, creating yearning tension before stepping cleanly home to the root.'
        }
      },
      {
        title: 'Check 2: Build the aching 9th interval',
        pianoQuiz: {
          prompt: 'Tap <strong>A4</strong> and its aching 9th/2nd neighbor <strong>B4</strong> sitting a whole step above it.',
          target: [69, 71],
          explain: 'B sitting a whole step above A creates that unmistakable bittersweet indie longing over an A minor bed.'
        }
      }
    ]
  },

  'rm-sw-riffs-pocket': {
    duration: '5 min',
    slides: [
      {
        title: 'Three times locks them in. Bar 4 sets them free.',
        body: 'Repetition turns a random phrase into a hook — too much repetition turns it into a car alarm. The golden rule of riffs across grunge, alt-metal, indie, and hip-hop is <strong>A – A – A – B</strong>: repeat your motif three times to lock the brain in, then twist Bar 4 to slingshot back to Beat 1.',
        audio: [
          { label: '♪ A–A–A–B riff with Bar-4 Phrygian twist', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } }
        ]
      },
      {
        title: 'How to craft a Bar-4 twist',
        body: '• <strong>A (Bars 1–3):</strong> Lock a tight 1-bar rhythmic and melodic anchor (e.g., low <code>E – G – A – E</code>).<br>• <strong>B (Bar 4):</strong> Break <em>one</em> thing — drop a dark Phrygian half-step (<code>F → E</code>), jump an octave, or carve out a sudden half-bar rest before slamming back into Bar 1.',
        piano: { startMidi: 52, octaves: 1, highlights: [52, 53, 55, 57], rootMidi: 52 }
      },
      {
        title: 'A/B Ear Contrast: Static loop vs. A–A–A–B',
        body: 'Hear how identical 4x repetition quickly goes flat, whereas changing just the <strong>last 4 notes</strong> creates real momentum straight back to bar 1.',
        audio: [
          { label: '♪ A: Identical 4x loop (static)', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52] } },
          { label: '♪ B: A–A–A–B with Bar-4 turnaround (A → G → F → E)', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } }
        ]
      },
      {
        title: 'Rhythm beats note count every time',
        body: 'A 2-note riff with a memorable syncopated pocket (<code>E5</code> + <code>F5</code> with intentional rests) hits harder than a busy 12-note scale run.<br><br><strong>Practice drill:</strong> Hum a 3-note riff three times in a row, then leave the last two beats of Bar 4 completely silent before snapping back onto Beat 1.',
        tip: 'Stuck with a riff that feels boring after 10 seconds? Keep the first 3 bars untouched and change only the <em>final beat</em> of Bar 4.'
      },
      {
        title: 'Check 1: Blind ear check — Spot the structure',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [52, 55, 57, 52, 52, 55, 57, 52, 52, 55, 57, 52, 57, 55, 53, 52] } }
        ],
        quiz: {
          prompt: 'Listen across all four bars of this riff. Which structural pattern gives it forward pull?',
          options: [
            'A – B – C – D (four unrelated ideas)',
            'A – A – A – B (three identical anchor bars followed by a Bar-4 turnaround twist)',
            'A – A – A – A (no change anywhere)',
            'Continuous random chromatic scale'
          ],
          answer: 1,
          explain: 'Three locked anchor bars build expectation; the single Bar-4 descent (A→G→F→E) snaps the riff straight back into Beat 1.'
        }
      },
      {
        title: 'Check 2: Build the dark Bar-4 Phrygian twist',
        pianoQuiz: {
          prompt: 'Your A–A–A riff sits on E minor (E–G–A). For a dark Bar-4 Phrygian twist that drags back to E, tap the lowered <strong>♭2 (F)</strong> and home <strong>(E)</strong>.',
          target: [52, 53],
          explain: 'Dropping F → E creates that brutal, magnetic half-step turnaround straight back into Beat 1.'
        }
      }
    ]
  },

  'rm-sw-bridges': {
    duration: '5 min',
    slides: [
      {
        title: 'Reset the ear so the final chorus explodes',
        body: 'By Chorus 2, your listener knows the song’s main trick. The <strong>bridge</strong> (or breakdown) exists to break that spell for 8 bars — shifting gravity, tempo feel, or harmonic color so that when the final chorus crashes back in, it feels newly earned.',
        audio: [
          { label: '♪ Harmonic bridge climb (G7 → A♭ → B♭ → C)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Three high-impact bridge moves',
        body: '1. <strong>Avoid the Home Chord:</strong> Start the bridge on <code>IV</code>, <code>ii</code>, or <code>♭VI</code> and refuse to play <code>I</code> until Beat 1 of the final chorus — building unstoppable tension.<br>2. <strong>The Half-Time Drop:</strong> Keep the exact same BPM, drop the snare to Beat 3 only, and let heavy power chords or shoegaze washes drag in slow motion.<br>3. <strong>Harmonic Pivot:</strong> Drop a deceptive twist (<code>V7 → ♭VI</code>), borrow a parallel minor chord, or step through a chromatic mediant (<code>C → E♭</code>).'
      },
      {
        title: 'A/B Ear Contrast: Half-time drop vs. Harmonic dodge',
        body: 'Two completely different ways to break the listener’s autopilot right before the final payoff.',
        audio: [
          { label: '♪ A: Straight beat snapping into Half-Time Breakdown', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2, 3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4, 4, 4] } },
          { label: '♪ B: Harmonic bridge climb (G7 → A♭ → B♭ → C)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'The quiet breakdown → full explosion arc',
        body: 'Drop to bare voice + one clean guitar or pedal note for the first 4 bars of the bridge. Swell with a crescendo over bars 5–8 on <code>V</code> (or <code>♭VI → ♭VII</code>), and slam the final chorus in wide open.',
        tip: '<strong>Bridge check:</strong> If a bridge feels like a random tangent, try landing its very last bar firmly on <code>V7</code> or <code>♭VII</code> — it acts like a launchpad right back into your chorus.'
      },
      {
        title: 'Check 1: Blind ear check — Name the breakdown move',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2, 3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4, 4, 4] } }
        ],
        quiz: {
          prompt: 'Listen to what happens halfway through this drum groove. Which breakdown technique just kicked in?',
          options: [
            'Double-time blast beat',
            'Half-time drop (the snare shifts from beats 2 & 4 to beat 3 only)',
            'Switching from 4/4 into a 3/4 waltz',
            'Complete silence for 4 bars'
          ],
          answer: 1,
          explain: 'Keeping the BPM constant while halving the snare feel onto beat 3 instantly creates heavy, slow-motion breakdown weight.'
        }
      },
      {
        title: 'Check 2: Why starve the ear of home?',
        quiz: {
          prompt: 'Why do hit songwriters often avoid playing the tonic home chord (I) anywhere during an 8-bar bridge?',
          options: [
            'Because the tonic chord is forbidden in bridges',
            'Starving the ear of home builds tension so landing back on I for the final chorus feels like a massive release',
            'To make the bridge sound shorter than it is',
            'Because bridges must always modulate up a half-step'
          ],
          answer: 1,
          explain: 'Delaying home (I) builds magnetic harmonic hunger — making the final chorus arrival feel huge and deeply satisfying.'
        }
      }
    ]
  },

  'rm-sw-three-lanes': {
    duration: '5 min',
    slides: [
      {
        title: 'Fix mud with arrangement, not plugins',
        body: 'When a demo sounds muddy, boxy, or small, beginners blame their instruments or start reaching for mix plugins. 90% of the time, the real culprit is <strong>arrangement crowding</strong> — bass, chords, and melody all fighting inside the exact same octave.',
        audio: [
          { label: '♪ Clean 3-lane Cmaj9 spread', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
        ]
      },
      {
        title: 'The 3 vertical register lanes',
        body: '• <strong>Lane 1 — Low Foundation (below C3):</strong> Root notes and occasional 5ths only. Never stack tight 3rds or 7ths down here; low overtones turn instantly muddy.<br>• <strong>Lane 2 — Mid Chord Bed (C3–C5):</strong> Open triads, sus2/add9/7th voicings, rhythm guitars, and pads — holding emotional color without stealing the spotlight.<br>• <strong>Lane 3 — Top Hook &amp; Shimmer (C4–C6):</strong> Lead vocal, counter-melody, or glassy top-note arpeggio sitting clearly above the chord bed.',
        piano: { startMidi: 36, octaves: 4, highlights: [36, 52, 55, 59, 74], rootMidi: 36 }
      },
      {
        title: 'A/B Ear Contrast: Low mud vs. 3-lane clarity',
        body: 'Both hits below use C major harmony. Notice how moving notes out of the crowded low octave turns thick sludge into instant widescreen clarity.',
        audio: [
          { label: '♪ A: Crowded low mud (all 5 notes in C2–C3)', play: { kind: 'chord', midis: [36, 40, 43, 47, 48] } },
          { label: '♪ B: Clean 3-lane Cmaj9 spread (C2 | E3–G3–B3 | D5)', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
        ]
      },
      {
        title: 'Ask which lane is empty before adding a part',
        body: 'Before adding a new synth or guitar layer, ask <em>which vertical lane is currently empty</em>. If the mid bed is already full of distorted guitars, put your new layer up an octave as a thin glassy lead line — or drop a tight low root octave underneath.',
        tip: 'Wide vertical spacing makes a 3-instrument track sound bigger than a 12-track pileup.'
      },
      {
        title: 'Check 1: Blind ear check — Why is the second hit wider?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[36, 40, 43, 47, 48], [36, 52, 55, 59, 74]] } }
        ],
        quiz: {
          prompt: 'Both hits use the same C major harmony — why does the second sound dramatically clearer and wider?',
          options: [
            'It uses completely different chords in a minor key',
            'It separates the low root, mid chord tones, and high shimmer into distinct vertical register lanes',
            'It plays only a single note',
            'It removes the root note completely'
          ],
          answer: 1,
          explain: 'Moving tight 3rds and 7ths out of the low register clears out mud instantly while giving each musical role its own lane.'
        }
      },
      {
        title: 'Check 2: Build a clean 3-lane Cmaj9 spread',
        pianoQuiz: {
          prompt: 'Build a clean, mud-free 3-lane <strong>Cmaj9 spread</strong>: low root <strong>C3</strong>, mid guide tones <strong>E4 &amp; B4</strong>, and top 9th shimmer <strong>D5</strong>.',
          target: [48, 64, 71, 74],
          explain: 'C3 (low root) + E4/B4 (open mid guide tones) + D5 (crystalline 9th shimmer) leaves zero mud.'
        }
      }
    ]
  }
};
