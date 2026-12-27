/**
 * Sonata — Intermediate (L2) Interactive Lessons (17 handcrafted lessons)
 */

export const LESSONS_L2 = {
  'rm-maj7-min7': {
    duration: '3 min',
    slides: [
      {
        title: 'Adding the 7th transforms triads',
        body: 'Stack one more skip on top of a triad to add the <strong>7th</strong>:<br>• <strong>Maj7 (1–3–5–7)</strong>: bright triad + major 7th = lush, dreamy, lo-fi nostalgia.<br>• <strong>min7 (1–♭3–5–♭7)</strong>: minor triad + minor 7th = smooth, velvet R&B warmth.',
        audio: [
          { label: '♪ Cmaj7 (C–E–G–B)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Dm7 (D–F–A–C)', play: { kind: 'chord', midis: [62, 65, 69, 72] } }
        ]
      },
      {
        title: 'Quick check: Build Cmaj7',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of a <strong>Cmaj7 chord (C – E – G – B)</strong>.',
          target: [60, 64, 67, 71],
          explain: 'Major triad (C–E–G) crowned by the major 7th (B) just one half-step below C!'
        }
      }
    ]
  },

  'rm-dom7': {
    duration: '3 min',
    slides: [
      {
        title: 'Why G7 pulls so hard to C',
        body: 'Take a G major triad (G–B–D) and add a minor 7th on top (F) to make <strong>G7</strong>. Hidden inside G7 is a restless <strong>tritone</strong> between <strong>B and F</strong>.',
        staff: { midis: [55, 59, 62, 65], stacked: true },
        audio: [
          { label: '♪ Just the tritone (B–F)', play: { kind: 'interval', midis: [59, 65] } },
          { label: '♪ G7 → C resolution', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Gravity inside the chord',
        body: 'When resolving from G7 to C, <strong>B</strong> glides up a half-step to <strong>C</strong> while <strong>F</strong> glides down a half-step to <strong>E</strong>. That inward squeeze is one of the strongest forces in music!',
        piano: { startMidi: 55, octaves: 2, highlights: [55, 59, 62, 65], rootMidi: 55 }
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What hidden interval inside a dominant 7th chord drives its pull to resolve?',
          options: ['Perfect 5th', 'Octave', 'Tritone', 'Major 2nd'],
          answer: 2,
          explain: 'The tritone between the 3rd (B) and ♭7th (F) resolves stepwise to C and E.'
        }
      }
    ]
  },

  'rm-half-dim-dim7': {
    duration: '3 min',
    slides: [
      {
        title: 'Two kinds of diminished 7th chords',
        body: 'Both start with a diminished triad (<strong>1–♭3–♭5</strong>), then differ by just one half-step on the top note:<br>• <strong>Half-diminished (ø7 / m7♭5)</strong>: adds a <strong>♭7</strong> (Bm7♭5: B–D–F–A). Noir, bittersweet tension.<br>• <strong>Fully diminished (°7)</strong>: adds a <strong>𝄫7 (enharmonic 6th)</strong> (C°7: C–E♭–G♭–B𝄫, same pitch as A). Pure symmetry — every note is 3 semitones apart!',
        audio: [
          { label: '♪ Bm7♭5 (ø7)', play: { kind: 'chord', midis: [59, 62, 65, 69] } },
          { label: '♪ C°7 (dim7)', play: { kind: 'chord', midis: [60, 63, 66, 69] } }
        ]
      },
      {
        title: 'Where they shine',
        body: 'Use <strong>iiø7</strong> to kick off minor turnarounds (<strong>Bm7♭5 → E7 → Am</strong>). Use <strong>°7</strong> to pass smoothly between chords or pivot dramatically into unexpected keys.',
        audio: [{ label: '♪ Minor iiø–V–i (Bm7♭5 → E7 → Am)', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which interval separates every adjacent pair of notes in a fully diminished 7th (°7) chord?',
          options: ['Major 2nd (2 semitones)', 'Minor 3rd (3 semitones)', 'Major 3rd (4 semitones)', 'Perfect 4th (5 semitones)'],
          answer: 1,
          explain: '°7 divides the 12-semitone octave symmetrically into four minor 3rds (0, 3, 6, 9).'
        }
      }
    ]
  },

  'rm-sus': {
    duration: '2 min',
    slides: [
      {
        title: 'Suspending the 3rd creates airiness',
        body: 'Replace the 3rd of a triad with either the <strong>2nd (sus2: 1–2–5)</strong> or the <strong>4th (sus4: 1–4–5)</strong>. With no 3rd to tell your ear “major” or “minor,” suspended chords float in open, cinematic suspense.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Csus4 → C resolution', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
          { label: '♪ Csus2 (C–D–G)', play: { kind: 'chord', midis: [60, 62, 67] } }
        ]
      },
      {
        title: 'Quick check: Build Csus4',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>Csus4 (C – F – G)</strong>.',
          target: [60, 65, 67],
          explain: 'Replace E with F (the 4th) — feel how strongly F wants to fall back to E!'
        }
      }
    ]
  },

  'rm-add9': {
    duration: '2 min',
    slides: [
      {
        title: 'Color without complexity',
        body: '<strong>add9 (1–3–5–9)</strong> keeps the triad intact and tacks on the 2nd an octave higher — skipping the 7th. <strong>6th chords (1–3–5–6)</strong> add warm vintage sparkle used everywhere from classic jazz endings to indie pop.',
        audio: [
          { label: '♪ Cadd9 (C–E–G–D)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ C6 (C–E–G–A)', play: { kind: 'chord', midis: [60, 64, 67, 69] } }
        ],
        tip: 'Notice the difference: <strong>Cadd9</strong> has NO B/B♭; <strong>Cmaj9</strong> includes the major 7th (B) too.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How is a Cadd9 chord different from a Cmaj9 chord?',
          options: ['Cadd9 drops the 5th', 'Cadd9 omits the 7th', 'Cadd9 lowers the 3rd', 'They are identical'],
          answer: 1,
          explain: '“add9” adds the 9th directly onto a plain triad with no 7th underneath.'
        }
      }
    ]
  },

  'rm-dorian': {
    duration: '3 min',
    slides: [
      {
        title: 'Dorian: minor with a hopeful glow',
        body: 'Research in ear pedagogy shows modes click fastest when compared in <strong>parallel</strong> (same root C!). Start with C Natural Minor, then raise ONLY degree <strong>6 (A♭ → A♮)</strong>. That single bright note creates the cool, soulful <strong>Dorian</strong> mode.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 63, 65, 67, 69, 70, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Natural Minor (A♭)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 68, 70, 72] } },
          { label: '♪ C Dorian (A♮)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72] } }
        ]
      },
      {
        title: 'The signature Dorian vamp',
        body: 'Because of that raised 6th, the <strong>IV chord in Dorian is MAJOR</strong>! Vamping <strong>i7 → IV7 (Cm7 → F7)</strong> delivers instant Santana, Daft Punk, and Miles Davis mood.',
        audio: [{ label: '♪ Hear Cm7 → F7 vamp', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 57, 60, 63], [60, 63, 67, 70], [53, 57, 60, 63]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Compared to Natural Minor, which single scale degree is raised in Dorian?',
          options: ['3rd', '4th', '6th', '7th'],
          answer: 2,
          explain: 'Raising the 6th degree gives Dorian its signature bright, major IV chord.'
        }
      }
    ]
  },

  'rm-mixo': {
    duration: '2 min',
    slides: [
      {
        title: 'Mixolydian: relaxed major with a flat 7',
        body: 'Take a bright C Major scale and lower ONLY degree <strong>7 (B → B♭)</strong>. Without the sharp leading-tone pull, Mixolydian feels sunny, grounded, and endlessly groovy — the sound of classic rock, blues, and funk.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 70, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major (B♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Mixolydian (B♭)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 70, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which note change turns C Major into C Mixolydian?',
          options: ['Raising F to F♯', 'Lowering E to E♭', 'Lowering B to B♭', 'Lowering A to A♭'],
          answer: 2,
          explain: 'Mixolydian is simply a Major scale with a flat 7th (♭7).'
        }
      }
    ]
  },

  'rm-lydian': {
    duration: '2 min',
    slides: [
      {
        title: 'Lydian: floating wonder',
        body: 'Raise ONLY degree <strong>4 (F → F♯)</strong> in a Major scale and you unlock <strong>Lydian</strong> — the brightest mode of all. Film composers love its soaring, magical lift.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 66, 67, 69, 71, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major (F♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Lydian (F♯)', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What is the signature altered note of Lydian mode?',
          options: ['♭7', '♯4', '♭2', '♭6'],
          answer: 1,
          explain: 'The raised 4th (♯4) eliminates the downward gravity of the normal 4th, making Lydian float.'
        }
      }
    ]
  },

  'rm-phrygian-locrian': {
    duration: '3 min',
    slides: [
      {
        title: 'The two darkest modes',
        body: '• <strong>Phrygian (1–♭2–♭3–4–5–♭6–♭7)</strong>: Natural minor with a lowered <strong>♭2</strong>. That tight half-step above home creates instant Spanish, flamenco, and cinematic suspense.<br>• <strong>Locrian (1–♭2–♭3–4–♭5–♭6–♭7)</strong>: Lowers the 5th too (<strong>♭5</strong>), making even the home chord diminished and restless.',
        audio: [
          { label: '♪ C Phrygian (♭2 = D♭)', play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72] } },
          { label: '♪ C Locrian (♭2 & ♭5)', play: { kind: 'scale', midis: [60, 61, 63, 65, 66, 68, 70, 72] } }
        ]
      },
      {
        title: 'Mode brightness ladder (bright → dark)',
        body: 'Remember all 7 diatonic modes in one sweep — each step lowers one more note:<br><strong>Lydian</strong> (♯4) → <strong>Ionian</strong> → <strong>Mixolydian</strong> (♭7) → <strong>Dorian</strong> (♭3,♭7) → <strong>Aeolian</strong> (+♭6) → <strong>Phrygian</strong> (+♭2) → <strong>Locrian</strong> (+♭5).'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which note gives Phrygian its unmistakable dark half-step pull down to home?',
          options: ['♯4', '♭2', '♮6', '♮7'],
          answer: 1,
          explain: 'The lowered 2nd degree (♭2) sits just one half-step above the tonic.'
        }
      }
    ]
  },

  'rm-harm-min': {
    duration: '3 min',
    slides: [
      {
        title: 'Creating a strong V7 → i in minor',
        body: 'Natural minor has a minor v chord (Em → Am), which feels gentle. Raising the <strong>7th degree (G → G♯)</strong> creates the <strong>Harmonic Minor</strong> scale — turning v into a magnetic <strong>E7 dominant</strong> pulling powerfully home to A minor!',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 59, 60, 62, 64, 65, 68, 69], rootMidi: 57 },
        audio: [
          { label: '♪ A Harmonic Minor', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
          { label: '♪ E7 → Am cadence', play: { kind: 'progression', chords: [[52, 56, 59, 62], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Why was Harmonic Minor invented?',
          options: ['To remove all sharps', 'To create a leading tone & strong V7 → i pull', 'To sound like pentatonic', 'To match Lydian'],
          answer: 1,
          explain: 'Raising degree 7 adds a half-step leading tone into tonic, giving minor keys dominant resolution.'
        }
      }
    ]
  },

  'rm-melodic-min': {
    duration: '3 min',
    slides: [
      {
        title: 'Melodic minor: smooth & sleek',
        body: 'Harmonic minor leaves a wide 3-semitone leap between ♭6 and ♮7. Raising the <strong>6th degree too</strong> creates <strong>Melodic Minor (1–2–♭3–4–5–6–7)</strong> — literally a Major scale with just a minor 3rd!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 63, 65, 67, 69, 71, 72], rootMidi: 60 },
        audio: [{ label: '♪ C Melodic Minor', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 71, 72] } }],
        tip: 'In classical music it descends as natural minor; in modern jazz it keeps ♮6 & ♮7 both ways and spawns the <em>Lydian Dominant</em> and <em>Altered</em> scales!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How does ascending Melodic Minor differ from a Major scale?',
          options: ['It lowers the 3rd only (♭3)', 'It lowers 3, 6, and 7', 'It raises the 4th (♯4)', 'It lowers the 2nd (♭2)'],
          answer: 0,
          explain: '1–2–♭3–4–5–6–7 differs from major by only one note: the minor 3rd!'
        }
      }
    ]
  },

  'rm-authentic': {
    duration: '2 min',
    slides: [
      {
        title: 'The musical period: V → I',
        body: 'An <strong>Authentic Cadence (V → I)</strong> is the strongest sense of “finished” in Western harmony. It pairs the dominant chord’s leading-tone & tritone pull with a confident drop down a 5th into home.',
        audio: [{ label: '♪ G7 → C (Authentic)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }],
        tip: 'When both chords are in root position with the tonic note on top of I, it’s called a <strong>Perfect Authentic Cadence (PAC)</strong>.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord motion creates an Authentic Cadence?',
          options: ['IV → I', 'V → I', 'V → vi', 'I → IV'],
          answer: 1,
          explain: 'V → I delivers the strongest dominant-to-tonic closure.'
        }
      }
    ]
  },

  'rm-plagal': {
    duration: '2 min',
    slides: [
      {
        title: 'The “Amen” cadence: IV → I',
        body: 'A <strong>Plagal Cadence (IV → I)</strong> resolves warmly without dominant tritone tension. The root C acts as a comforting common tone while F and A glide gently down to E and G.',
        audio: [
          { label: '♪ F → C (Plagal)', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
          { label: '♪ Compare: G7 → C (Authentic)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord pair forms a Plagal (“Amen”) cadence?',
          options: ['IV → I', 'ii → V', 'V → vi', 'iii → I'],
          answer: 0,
          explain: 'IV → I gives a warm, relaxed release without a dominant tritone.'
        }
      }
    ]
  },

  'rm-deceptive': {
    duration: '2 min',
    slides: [
      {
        title: 'Plot twist harmony: V → vi',
        body: 'Your ear expects <strong>V7</strong> to land on <strong>I</strong>. When it sidesteps to <strong>vi</strong> instead (G7 → Am), you hear a <strong>Deceptive Cadence</strong> — keeping the phrase alive with a bittersweet emotional twist.',
        audio: [
          { label: '♪ G7 → Am (Deceptive)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
          { label: '♪ G7 → C (Expected)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a deceptive cadence in C major, G7 resolves to which surprise chord?',
          options: ['F Major', 'A minor (vi)', 'D minor (ii)', 'C Major (I)'],
          answer: 1,
          explain: 'vi shares two notes with I (C and E), making it a believable yet bittersweet detour.'
        }
      }
    ]
  },

  'rm-1564': {
    duration: '3 min',
    slides: [
      {
        title: 'Four chords, hundreds of songs',
        body: '<strong>I – V – vi – IV</strong> (in C: <strong>C → G → Am → F</strong>) blends the three strongest major chords with the warm, emotional vi chord. Rotating where you start gives it a completely new vibe.',
        audio: [
          { label: '♪ Bright pop (I–V–vi–IV)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: '♪ Emotional minor start (vi–IV–I–V)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In the key of C Major, what are the chords of I – V – vi – IV?',
          options: ['C – F – G – Am', 'C – G – Am – F', 'C – Dm – G – F', 'Am – F – G – C'],
          answer: 1,
          explain: 'I = C, V = G, vi = Am, IV = F.'
        }
      }
    ]
  },

  'rm-form': {
    duration: '3 min',
    slides: [
      {
        title: 'How melodies tell a story',
        body: 'Great music balances <strong>repetition</strong> (so listeners remember it) with <strong>contrast</strong> (so they stay engaged). Small <strong>motifs</strong> build into 4-bar <strong>phrases</strong>. A pair of phrases — question ending on V, answer ending on I — forms a classic <strong>period</strong>.',
        audio: [
          { label: '♪ Question phrase (ends on D / V)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
          { label: '♪ Answer phrase (resolves to C / I)', play: { kind: 'scale', midis: [60, 64, 67, 65, 62, 60] } }
        ]
      },
      {
        title: 'Classic song forms',
        body: '• <strong>AABA (32-bar)</strong>: Jazz standards & timeless ballads (B is the bridge).<br>• <strong>Verse – Chorus – Bridge</strong>: Pop & rock — verses tell the story, chorus delivers the emotional payoff, bridge shifts perspective.',
        tip: 'Next time you listen to a favorite song, tap your fingers and count bars in groups of 4 and 8 — you’ll instantly spot the architecture!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a classic question-and-answer musical period, which chord does the “question” phrase typically pause on?',
          options: ['I (tonic)', 'V (dominant half-cadence)', 'vi', '♭II'],
          answer: 1,
          explain: 'Ending the first phrase on V leaves tension hanging open until the answer phrase closes on I.'
        }
      }
    ]
  },

  'rm-blues-12': {
    duration: '3 min',
    slides: [
      {
        title: 'The 12-Bar Blues blueprint',
        body: 'One of the most influential forms ever created uses just three dominant 7th chords across 12 bars:<br>• Bars 1–4: <strong>I7</strong> (4 bars)<br>• Bars 5–6: <strong>IV7</strong> (2 bars) · Bars 7–8: <strong>I7</strong> (2 bars)<br>• Bars 9–12: <strong>V7 → IV7 → I7 → V7</strong> (turnaround)',
        audio: [{ label: '♪ Hear C7 → F7 → G7 → C7', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } }]
      },
      {
        title: 'Harmonic rhythm shapes momentum',
        body: '<strong>Harmonic rhythm</strong> means how fast chords change. Notice the blues holds I7 slowly for 4 bars, then speeds up to one chord per bar at the end — building excitement right back into bar 1!',
        tip: 'Try pairing a C minor pentatonic melody right on top of C7 — that ♭3 vs ♮3 rub IS the blues sound.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What does “harmonic rhythm” describe?',
          options: ['The tempo in BPM', 'How fast chords change per measure', 'How loud the bass plays', 'The drum kit pattern'],
          answer: 1,
          explain: 'Harmonic rhythm is the pace at which harmony shifts from one chord to the next.'
        }
      }
    ]
  }
};
