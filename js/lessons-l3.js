/**
 * Sonata — Advanced (L3) Interactive Lessons (13 handcrafted lessons)
 */

export const LESSONS_L3 = {
  'rm-sec-dom': {
    duration: '3 min',
    slides: [
      {
        title: 'Borrowing gravity for ANY chord',
        body: 'Normally only V7 pulls strongly back to I. A <strong>secondary dominant</strong> temporarily aims a dominant 7th at <em>any other</em> diatonic chord — like putting <strong>D7 (V/V)</strong> right before G, or <strong>E7 (V/vi)</strong> right before Am.',
        audio: [{ label: '♪ C → D7 → G → C (V/V)', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [67, 71, 74], [60, 64, 67]] } }],
        tip: 'Formula: count a Perfect 5th above your target chord and make it a dominant 7th!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In the key of C major, which chord is the secondary dominant V/vi (pulling into A minor)?',
          options: ['G7', 'D7', 'E7', 'F7'],
          answer: 2,
          explain: 'E is a 5th above A, so E7 pulls powerfully into A minor.'
        }
      }
    ]
  },

  'rm-modal-int': {
    duration: '3 min',
    slides: [
      {
        title: 'Borrowing chords from parallel minor',
        body: '<strong>Modal interchange</strong> borrows chords from the parallel minor key (e.g., borrowing from C minor while in C major). The single most iconic move is the bittersweet <strong>major IV → minor iv → I</strong> (<strong>F → Fm → C</strong>).',
        audio: [{ label: '♪ C → F → Fm → C', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } }],
        tip: 'Notice the crying half-step line inside the chords: <strong>A → A♭ → G</strong>!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord is borrowed from C minor in the classic heartache move C → F → Fm → C?',
          options: ['Fm (minor iv)', 'G7 (V7)', 'Am (vi)', 'Dm (ii)'],
          answer: 0,
          explain: 'Fm introduces A♭ (♭6) from parallel minor, creating an aching descent into G.'
        }
      }
    ]
  },

  'rm-tritone-sub': {
    duration: '3 min',
    slides: [
      {
        title: 'Two chords, one shared tritone',
        body: 'G7 contains the tritone <strong>B–F</strong>. Go up 6 semitones (a tritone) to <strong>D♭7</strong> — it contains <strong>F–C♭</strong>, the <em>exact same two pitches</em>! Swapping D♭7 for G7 gives jazz its silky descending chromatic bass line: <strong>Dm7 → D♭7 → Cmaj7</strong>.',
        audio: [
          { label: '♪ Standard: Dm7 → G7 → Cmaj7', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
          { label: '♪ Tritone sub: Dm7 → D♭7 → Cmaj7', play: { kind: 'progression', chords: [[62, 65, 69, 72], [61, 65, 68, 71], [60, 64, 67, 71]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord is the tritone substitution for G7 in the key of C?',
          options: ['A♭7', 'D♭7', 'B♭7', 'E7'],
          answer: 1,
          explain: 'D♭ sits exactly a tritone (6 semitones) away from G and shares the B–F guide-tone tritone.'
        }
      }
    ]
  },

  'rm-b6-b7': {
    duration: '2 min',
    slides: [
      {
        title: 'The heroic film & game cadence',
        body: 'Borrow both <strong>♭VI (A♭)</strong> and <strong>♭VII (B♭)</strong> from parallel minor and march upward in whole steps into tonic major <strong>I (C)</strong>. Known as the <em>Mario cadence</em>, it explodes with triumphant lift!',
        audio: [{ label: '♪ A♭ → B♭ → C', play: { kind: 'progression', chords: [[56, 60, 63], [58, 62, 65], [60, 64, 67]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In C Major, what are the chords of the heroic ♭VI – ♭VII – I cadence?',
          options: ['F → G → C', 'A♭ → B♭ → C', 'Am → B° → C', 'D♭ → E♭ → C'],
          answer: 1,
          explain: '♭VI = A♭, ♭VII = B♭, I = C — climbing two whole steps into bright tonic!'
        }
      }
    ]
  },

  'rm-extensions': {
    duration: '4 min',
    slides: [
      {
        title: 'Extensions: stacking past the 7th',
        body: 'Keep skipping scale notes above a 7th chord to reach <strong>upper extensions</strong>:<br>• <strong>9th</strong> (same letter as 2nd): lush sweetness.<br>• <strong>11th</strong> (4th): open, modern color (often ♯11 on major chords!).<br>• <strong>13th</strong> (6th): rich, wide-screen warmth.',
        audio: [
          { label: '♪ Cmaj9 (1–3–5–7–9)', play: { kind: 'chord', midis: [60, 64, 67, 71, 74] } },
          { label: '♪ G13 (with F & E)', play: { kind: 'chord', midis: [55, 59, 65, 69, 76] } }
        ]
      },
      {
        title: 'Altered dominants & rootless voicings',
        body: 'On dominant chords, jazz players alter the 5th and 9th (<strong>♭9, ♯9, ♭13, ♯11</strong>) to supercharge the magnetic pull back home. With a bassist handling the root, pianists often drop the root entirely for silky <strong>rootless voicings</strong>.',
        tip: 'Rule of thumb: the <strong>3rd and 7th</strong> define the chord’s function; the <strong>9th/13th</strong> paint its color!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which two notes inside a 9th or 13th chord define its core harmonic identity?',
          options: ['Root and 5th', '3rd and 7th', '5th and 11th', '9th and 13th'],
          answer: 1,
          explain: 'The 3rd (major/minor) and 7th (maj7/♭7) tell the ear the chord’s exact quality and pull.'
        }
      }
    ]
  },

  'rm-modulation': {
    duration: '3 min',
    slides: [
      {
        title: 'Tonicization vs. true modulation',
        body: 'A secondary dominant briefly leans toward another chord for a beat or two (<strong>tonicization</strong>). A true <strong>modulation</strong> moves the entire home key permanently — confirmed by a cadence in the new key.',
        audio: [{ label: '♪ Pivot from C → G major (C – Am – D7 – G)', play: { kind: 'progression', chords: [[60, 64, 67], [69, 72, 76], [62, 66, 69, 72], [67, 71, 74]] } }]
      },
      {
        title: 'Three classic ways to change keys',
        body: '• <strong>Pivot chord</strong>: Use a chord that belongs to <em>both</em> keys (e.g., Am is vi in C AND ii in G).<br>• <strong>Direct (truck-driver) modulation</strong>: Jump straight up a half-step or whole-step for instant chorus lift.<br>• <strong>Chromatic modulation</strong>: Shift one voice smoothly by half-step into the new dominant.',
        tip: 'The smoother your pivot chord shares notes with the new key, the more invisible the key change feels.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a modulation from C Major to G Major, why is A minor such a smooth pivot chord?',
          options: ['It has no shared notes', 'It is diatonic in both keys (vi in C, ii in G)', 'It is a diminished chord', 'It contains a tritone'],
          answer: 1,
          explain: 'Am functions simultaneously as vi in C and ii in G, seamlessly handing the listener over to D7 → G.'
        }
      }
    ]
  },

  'rm-symmetrical': {
    duration: '3 min',
    slides: [
      {
        title: 'Scales that dissolve gravity',
        body: 'Normal major/minor scales are asymmetric, which helps your ear find home. <strong>Symmetrical scales</strong> repeat identical step patterns so home dissolves:<br>• <strong>Whole-tone</strong> (W–W–W–W–W–W): dreamy, floating impressionism (Debussy).<br>• <strong>Octatonic / Diminished</strong>: <strong>Whole–Half</strong> (W–H–W–H…) fits diminished 7th chords (°7), while <strong>Half–Whole</strong> (H–W–H–W…: 1–♭2–♯2–3–♯4–5–6–♭7) is the classic jazz dominant diminished scale (7♭9♯9♯11).<br>• <strong>Harmonic Major</strong> (1–2–3–4–5–♭6–7): major brightness with a poignant minor-iv glow.',
        audio: [
          { label: '♪ Whole-Tone scale', play: { kind: 'scale', midis: [60, 62, 64, 66, 68, 70, 72] } },
          { label: '♪ Diminished (W–H for °7)', play: { kind: 'scale', midis: [60, 62, 63, 65, 66, 68, 69, 71, 72] } },
          { label: '♪ Dominant Dim (H–W for 7♭9)', play: { kind: 'scale', midis: [60, 61, 63, 64, 66, 67, 69, 70, 72] } },
          { label: '♪ Harmonic Major (♭6)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 68, 71, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How many unique pitches make up a Whole-Tone scale?',
          options: ['5 notes', '6 notes', '7 notes', '8 notes'],
          answer: 1,
          explain: '12 semitones divided into 2-semitone whole steps leaves exactly 6 pitches.'
        }
      }
    ]
  },

  'rm-counterpoint': {
    duration: '3 min',
    slides: [
      {
        title: 'Four ways two melodies can move',
        body: '<strong>Counterpoint</strong> weaves independent lines so each voice still sounds singable:<br>• <strong>Contrary motion</strong> (opposite directions) — creates the clearest independence!<br>• <strong>Oblique motion</strong> (one holds, one moves).<br>• <strong>Similar / Parallel</strong> (same direction — use sparingly with 5ths/8ves so voices don’t fuse).',
        audio: [{ label: '♪ Contrary motion (C–G → D–F → E–E)', play: { kind: 'progression', chords: [[60, 67], [62, 65], [64, 64], [60, 67]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which type of melodic motion gives two independent voices the clearest separation?',
          options: ['Parallel octaves', 'Contrary motion', 'Unison doubling', 'Static drones'],
          answer: 1,
          explain: 'Moving voices in opposite directions keeps the ear tracking both lines effortlessly.'
        }
      }
    ]
  },

  'rm-guide-tones': {
    duration: '3 min',
    slides: [
      {
        title: 'Glue progressions with 3rds & 7ths',
        body: 'Track just the <strong>3rd and 7th (guide tones)</strong> through a <strong>ii–V–I (Dm7 → G7 → Cmaj7)</strong>:<br>• Dm7: <strong>F</strong> (3) & <strong>C</strong> (7)<br>• G7: <strong>F</strong> (7, holds!) & <strong>B</strong> (3, C drops ½ step)<br>• Cmaj7: <strong>E</strong> (3, F drops ½ step) & <strong>B</strong> (7, holds!).',
        audio: [{ label: '♪ Guide tones moving smoothly', play: { kind: 'progression', chords: [[60, 65], [59, 65], [59, 64]] } }],
        tip: 'Notice that every voice moves either by <strong>staying put</strong> or stepping just <strong>1 half-step</strong>!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In Dm7 → G7 → Cmaj7, which two chord tones form the smooth “guide-tone” line?',
          options: ['Root and 5th', '3rd and 7th', '2nd and 6th', 'Root and 9th'],
          answer: 1,
          explain: '3rds and 7ths swap roles seamlessly across falling-fifths progressions.'
        }
      }
    ]
  },

  'rm-slash': {
    duration: '2 min',
    slides: [
      {
        title: 'Pedal tones & cinematic slash chords',
        body: 'A <strong>pedal point</strong> anchors one unchanging bass note while chords float overhead (e.g., <strong>C → F/C → G/C → C</strong>). It builds hypnotic anticipation before finally releasing the bass.',
        audio: [{ label: '♪ C pedal bass under shifting chords', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71, 74], [60, 64, 67]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What is a “pedal bass” (pedal point)?',
          options: ['Rapidly changing bass notes', 'A sustained/repeated bass note held under changing chords', 'Dropping the bass completely', 'Always playing the 3rd'],
          answer: 1,
          explain: 'Holding one bass pitch anchors harmony and heightens harmonic contrast above it.'
        }
      }
    ]
  },

  'rm-dim-pass': {
    duration: '2 min',
    slides: [
      {
        title: 'Chromatic bridges with °7 chords',
        body: 'Whenever two chords sit a whole step apart (like <strong>C → Dm7</strong>), slip a <strong>diminished 7th</strong> in between: <strong>C → C♯°7 → Dm7</strong>. The bass glides smoothly up in half-steps: C → C♯ → D!',
        audio: [{ label: '♪ C → C♯°7 → Dm7', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What makes C♯°7 connect so smoothly between C and Dm7?',
          options: ['It shares the root of C', 'It creates rising chromatic bass motion (C → C♯ → D)', 'It removes the 3rd', 'It is a sus4 chord'],
          answer: 1,
          explain: 'Rising half-step bass motion plus strong leading-tone tension links C to Dm7 effortlessly.'
        }
      }
    ]
  },

  'rm-quartal': {
    duration: '2 min',
    slides: [
      {
        title: 'Stacking 4ths instead of 3rds',
        body: 'Traditional chords stack 3rds (<em>tertian</em>). Stacking <strong>Perfect 4ths (quartal harmony)</strong> — like McCoy Tyner’s <strong>D–G–C–F</strong> — produces wide, open, ambiguous modern jazz textures that sit beautifully behind modal melodies.',
        audio: [
          { label: '♪ Quartal voicing (D–G–C–F)', play: { kind: 'chord', midis: [62, 67, 72, 77] } },
          { label: '♪ Compare: Standard Dm7 (D–F–A–C)', play: { kind: 'chord', midis: [62, 65, 69, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which interval is stacked to build quartal chords?',
          options: ['Minor 3rds', 'Major 3rds', 'Perfect 4ths', 'Tritones'],
          answer: 2,
          explain: '“Quartal” comes from stacking 4ths rather than traditional 3rds.'
        }
      }
    ]
  },

  'rm-odd-meters': {
    duration: '3 min',
    slides: [
      {
        title: 'Odd meters feel natural when grouped',
        body: 'Don’t count to 7 evenly — break odd meters into familiar <strong>2s and 3s</strong>:<br>• <strong>5/4</strong> = <strong>3+2</strong> (“Take Five”: ONE-two-three, FOUR-five)<br>• <strong>7/8</strong> = <strong>2+2+3</strong> (ONE-two, ONE-two, ONE-two-three)',
        audio: [
          { label: '♪ 5/4 (3 + 2 groove)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 120 } },
          { label: '♪ 7/8 (2 + 2 + 3 groove)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2 } }
        ]
      },
      {
        title: 'Polyrhythms: 3 against 2',
        body: 'A <strong>polyrhythm</strong> layers two steady subdivisions inside the same span of time. To feel <strong>3:2</strong>, say: <em>“Nice cup of tea”</em> — both hands hit beat 1 together, then weave unevenly until meeting cleanly again!',
        tip: 'Try clapping <strong>3:2</strong> on your lap (left hand = 2 even taps, right hand = 3 even taps) — physical embodiment locks polyrhythms into muscle memory.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How do musicians usually feel a 7/8 measure so it grooves effortlessly?',
          options: ['Count 1–7 robotically', 'Group it into twos & threes (e.g., 2+2+3)', 'Double the tempo', 'Play only whole notes'],
          answer: 1,
          explain: 'Asymmetric groupings like 2+2+3 or 3+2+2 turn odd meters into natural danceable pulses.'
        }
      }
    ]
  }
};
