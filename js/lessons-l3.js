/**
 * Sonata v2.0 — Advanced (L3) Micro-Step Lessons (18 handcrafted lessons: L38–L55)
 * Strict <=40 words/screen, 100% blind Check 1, guidedTouch, LIL-safe voicings,
 * dual-voice polyrhythms, and mixed-accidental noteLabels.
 */

export const LESSONS_L3 = {
  'rm-modal-thinking': {
    duration: '5 min',
    slides: [
      {
        title: 'One root, seven worlds',
        body: 'Lock your bass drone on <strong>C</strong> and shift only the color overhead — from sunrise Lydian down to dark Phrygian.',
        audio: [
          { label: '♪ C Lydian (♯4 sunrise)', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
          { label: '♪ C Dorian (groovy ♭3, ♮6)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72], preferFlats: true } },
          { label: '♪ C Phrygian (dark ♭2)', play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72], preferFlats: true } }
        ]
      },
      {
        title: 'Parallel vs. relative & bright 3 rungs',
        body: '<strong>Parallel</strong> = same root (borrow color). <strong>Relative</strong> = same notes. Bright rungs: <strong>Lydian</strong> (♯4) → <strong>Major</strong> → <strong>Mixolydian</strong> (♭7).',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 62, 64, 66, 67, 69, 71], accentMidis: [66], rootMidi: 60 }
      },
      {
        title: 'Dark 4 rungs',
        body: '<strong>Dorian</strong> (♭3, ♭7) → <strong>Aeolian</strong> (♭6) → <strong>Phrygian</strong> (♭2) → <strong>Locrian</strong> (♭5).',
        piano: { startMidi: 60, endMidi: 72, highlights: [60, 61, 63, 65, 66, 68, 70], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Drop one rung darker',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap <strong>B♭</strong> to drop one rung from C Major into C Mixolydian.',
          heldMidis: [60, 64, 67],
          targetMidi: 70,
          preferFlats: true,
          onSuccessAudio: { kind: 'chord', midis: [60, 64, 67, 70] },
          successText: 'Lowering the 7th shades sunny major straight into Mixolydian.'
        }
      },
      {
        title: 'Parallel ear contrast over C',
        body: 'Keep root <strong>C</strong> frozen and hear Ionian, Mixolydian, and Aeolian side by side.',
        audio: [
          { label: '♪ C Ionian (C–F–G–C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
          { label: '♪ C Mixolydian (C–B♭–F–C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [46, 58, 62, 65], [53, 60, 65, 69], [48, 60, 64, 67]], preferFlats: true } },
          { label: '♪ C Aeolian (Cm–A♭–B♭–Cm)', play: { kind: 'progression', chords: [[48, 60, 63, 67], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 63, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Anchor the mode',
        body: 'Hold the tonic drone and lean on the single signature note — keep loops to 2–3 chords so gravity stays locked.',
        tip: 'Always audition modes in parallel over the same root.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } }
        ],
        quiz: {
          prompt: 'Which rung did you just hear?',
          options: ['Brightest rung (Lydian ♯4)', 'Darkest crush (Phrygian ♭2)', 'Minor with flat 6th (Aeolian)', 'Major with flat 7th (Mixolydian)'],
          answer: 0,
          explain: 'C Lydian shines brightly with its raised F♯ (♯4).'
        }
      },
      {
        title: 'Check 2: Spot F Lydian’s core',
        pianoQuiz: {
          prompt: 'Tap F Lydian’s 4 core notes: <strong>F – A – B – C</strong>.',
          target: [65, 69, 71, 72],
          explain: 'B♮ (♯4) lifts F major directly onto the brightest rung.'
        }
      }
    ]
  },

  'rm-dorian': {
    duration: '5 min',
    slides: [
      {
        title: 'Start with normal minor',
        body: 'Hear a classic sad minor loop: <strong>Dm → Gm</strong>. Heavy, dark, and resigned.',
        audio: [
          { label: '♪ Dm → Gm → Dm → Gm', play: { kind: 'progression', chords: [[50, 53, 57], [55, 58, 62], [50, 53, 57], [55, 58, 62]], preferFlats: true } }
        ]
      },
      {
        title: 'One key lifts the curtain',
        body: 'Listen to the exact same loop with <strong>one single note</strong> moved up a half-step (<strong>B♭ → B</strong>).',
        compareMode: true,
        audio: [
          { label: 'A: Normal Minor (Dm → Gm)', play: { kind: 'progression', chords: [[50, 53, 57], [55, 58, 62]], preferFlats: true, accentMidis: [58] } },
          { label: 'B: Raised 6th (Dm → G)', play: { kind: 'progression', chords: [[50, 53, 57], [55, 59, 62]], accentMidis: [59] } }
        ]
      },
      {
        title: 'Flip the mood yourself',
        guidedTouch: {
          instruction: 'G and D are already held. Tap <strong>B</strong> to turn sad <strong>Gm</strong> into bright <strong>G</strong>.',
          heldMidis: [55, 62],
          targetMidi: 59,
          successText: 'Hear that cool, hopeful lift? You just switched out of regular minor into Dorian.'
        }
      },
      {
        title: 'Name what you built',
        body: 'That sound is <strong>Dorian</strong> — a regular minor scale with just <strong>one raised note</strong>: the 6th (<strong>B♭ → B</strong>).',
        piano: { startMidi: 60, endMidi: 76, highlights: [62, 64, 65, 67, 69, 71, 72, 74], accentMidis: [71], rootMidi: 62 },
        audio: [
          { label: '♪ D Dorian scale (bright B♮)', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74], accentMidis: [71] } }
        ]
      },
      {
        title: 'A/B scale contrast',
        body: 'Toggle both scales from <strong>D</strong> and listen purely for that 6th note near the top.',
        compareMode: true,
        audio: [
          { label: 'A: D Natural Minor (dark B♭)', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 70, 72, 74], accentMidis: [70], preferFlats: true } },
          { label: 'B: D Dorian (bright B♮)', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74], accentMidis: [71] } }
        ]
      },
      {
        title: 'The signature Dorian groove',
        body: 'Looping <strong>Dm7 → G7</strong> gives you instant moody-but-groovy indie &amp; neo-soul motion.',
        audio: [
          { label: '♪ Dm7 → G7 groove', play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65], [50, 57, 60, 65], [55, 59, 62, 65]], accentMidis: [59] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 66], [45, 57, 60, 64], [50, 57, 62, 66]] } }
        ],
        quiz: {
          prompt: 'Listen to this minor-rooted loop. Is it <strong>Natural Minor</strong> or <strong>Dorian</strong>?',
          options: ['Natural Minor (i → iv)', 'Dorian (i → IV)', 'Major (I → V)'],
          answer: 1,
          explain: 'Am → D major uses the raised 6th (F♯) — the unmistakable bright lift of A Dorian.'
        }
      },
      {
        title: 'Check 2: Apply in a new key',
        pianoQuiz: {
          prompt: 'In <strong>A minor</strong>, the 6th note is <strong>F</strong>. Tap the single note one half-step higher that turns A minor into <strong>A Dorian</strong>.',
          target: [66],
          explain: 'Raising F → F♯ turns A natural minor straight into A Dorian.'
        }
      },
      {
        title: 'Songwriter move',
        body: 'Keep your verse in sad minor (<strong>i → iv</strong>), then flip that <strong>iv</strong> chord major (<strong>IV</strong>) in the chorus to let light in without changing keys.',
        audio: [
          { label: '♪ Am → Dm → Am → D', play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 65], [45, 57, 60, 64], [50, 57, 62, 66]] } }
        ]
      }
    ]
  },

  'rm-mixolydian': {
    duration: '5 min',
    slides: [
      {
        title: 'Open-highway rock swagger',
        body: 'Lower the 7th note of major by a half step for effortless alt-rock and Slowdive <em>Alison</em> swagger.',
        audio: [
          { label: '♪ E → D → A → E (I–♭VII–IV–I)', play: { kind: 'progression', chords: [[40, 52, 56, 59], [50, 57, 62, 66], [45, 57, 61, 64], [40, 52, 56, 59]] } }
        ]
      },
      {
        title: 'Major + lowered ♭7',
        body: 'Degrees: <strong>1 – 2 – 3 – 4 – 5 – 6 – ♭7</strong>. Dropping the leading tone unlocks the gritty <strong>♭VII major chord</strong>.',
        piano: { startMidi: 60, endMidi: 76, highlights: [62, 64, 66, 67, 69, 71, 72, 74], accentMidis: [72], rootMidi: 62 }
      },
      {
        title: 'D Major vs. D Mixolydian',
        body: 'Compare stiff textbook resolution (D→A→D) against rolling Mixolydian (D→C→D).',
        compareMode: true,
        audio: [
          { label: 'A: D Major (D → A → D)', play: { kind: 'progression', chords: [[50, 57, 62, 66], [45, 57, 61, 64], [50, 57, 62, 66]] } },
          { label: 'B: D Mixolydian (D → C → D)', play: { kind: 'progression', chords: [[50, 57, 62, 66], [48, 55, 60, 64], [50, 57, 62, 66]], accentMidis: [60] } }
        ]
      },
      {
        title: 'Drop C major’s 7th to B♭',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap <strong>B♭</strong> to unlock C Mixolydian’s gritty dominant swagger.',
          heldMidis: [60, 64, 67],
          targetMidi: 70,
          preferFlats: true,
          onSuccessAudio: { kind: 'chord', midis: [60, 64, 67, 70] },
          successText: 'Dropping 7 → ♭7 sands off the polish of plain major.'
        }
      },
      {
        title: 'Scale contrast from D',
        body: 'Listen purely for the top note right below D — sharp C♯ versus relaxed C♮.',
        compareMode: true,
        audio: [
          { label: 'A: D Major (C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74], accentMidis: [73] } },
          { label: 'B: D Mixolydian (C♮)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 72, 74], accentMidis: [72] } }
        ]
      },
      {
        title: 'Endless chorus engine',
        body: 'With no sharp leading tone forcing a full stop, <strong>I → ♭VII → IV</strong> loops smoothly forever.',
        tip: 'Swap V for ♭VII anytime major feels too polite.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[40, 52, 56, 59], [50, 57, 62, 66], [45, 57, 61, 64], [40, 52, 56, 59]] } }
        ],
        quiz: {
          prompt: 'Which mode drives this progression?',
          options: ['Mixolydian (I → ♭VII → IV)', 'Dorian (i → IV)', 'Phrygian'],
          answer: 0,
          explain: 'E → D → A → E uses the lowered ♭7 (D♮) for unmistakable Mixolydian lift.'
        }
      },
      {
        title: 'Check 2: Build ♭VII in D',
        pianoQuiz: {
          prompt: 'In D Mixolydian, build the <strong>♭VII chord (C major: C – E – G)</strong>.',
          target: [60, 64, 67],
          explain: 'C major sits one whole step below D.'
        }
      }
    ]
  },

  'rm-lydian': {
    duration: '5 min',
    slides: [
      {
        title: 'Zero-gravity shoegaze wonder',
        body: 'Float an <strong>F♯</strong> high over C major and gravity switches off — pure Slowdive <em>When the Sun Hits</em> glow.',
        audio: [
          { label: '♪ Cmaj7♯11 spread', play: { kind: 'chord', midis: [48, 55, 64, 71, 78] } }
        ]
      },
      {
        title: 'Major + ♯4 unlocks II',
        body: 'Raising the 4th turns minor ii into a gleaming <strong>major II chord (D/C)</strong> floating over a held C bass.',
        piano: { startMidi: 48, endMidi: 72, highlights: [48, 52, 55, 59, 62, 66, 69], accentMidis: [66], rootMidi: 48 }
      },
      {
        title: 'Grounded major vs. floating Lydian',
        body: 'Compare ordinary <strong>C → Dm → C</strong> against hovering <strong>C → D/C → C</strong>.',
        compareMode: true,
        audio: [
          { label: 'A: C Major (C → Dm → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 57, 62, 65], [48, 60, 64, 67]] } },
          { label: 'B: C Lydian (C → D/C → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]], accentMidis: [66] } }
        ]
      },
      {
        title: 'Switch off gravity',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap <strong>F♯ (♯4)</strong> to float C major into Lydian.',
          heldMidis: [60, 64, 67],
          targetMidi: 66,
          onSuccessAudio: { kind: 'chord', midis: [48, 55, 64, 66, 71] },
          successText: 'In Lydian, that raised ♯4 is a resting color — let it bloom in reverb.'
        }
      },
      {
        title: 'Scale contrast from C',
        body: 'Hear natural F♮ against radiant F♯ right in the middle of the scale.',
        compareMode: true,
        audio: [
          { label: 'A: C Major (F♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72], accentMidis: [65] } },
          { label: 'B: C Lydian (F♯)', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72], accentMidis: [66] } }
        ]
      },
      {
        title: 'Wide F Lydian wall',
        body: 'Keep ♯11 voiced high so it sparkles cleanly above the chord bed.',
        audio: [
          { label: '♪ Fmaj7♯11 → G/F', play: { kind: 'progression', chords: [[41, 53, 57, 60, 71], [41, 55, 59, 62]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[41, 53, 57, 60], [41, 55, 59, 62], [41, 53, 57, 60]] } }
        ],
        quiz: {
          prompt: 'Which flavor did you hear over held bass F?',
          options: ['Plain Major (I → ii)', 'Floating Lydian (I → II/I, ♯4)', 'Mixolydian (I → ♭VII)', 'Natural Minor'],
          answer: 1,
          explain: 'G major over F bass introduces B♮ (♯4) — pure F Lydian wonder.'
        }
      },
      {
        title: 'Check 2: Build open Cmaj7♯11',
        pianoQuiz: {
          prompt: 'Build open <strong>Cmaj7♯11</strong> with ♯11 voiced high: <strong>C3 – E3 – B3 – F♯4</strong>.',
          startMidi: 48,
          octaves: 2,
          target: [48, 52, 59, 66],
          gradingMode: 'exactMidi',
          explain: 'Voicing F♯4 an octave above E3 avoids a crunch cluster and lets Lydian sparkle.'
        }
      }
    ]
  },

  'rm-phrygian': {
    duration: '5 min',
    slides: [
      {
        title: 'Feel the half-step crush',
        body: 'Nothing sounds colder or heavier than dropping a power chord down <strong>one single fret</strong> back to home.',
        audio: [
          { label: '♪ E5 → F5 → E5 → F5', play: { kind: 'progression', chords: [[40, 47, 52], [41, 48, 53], [40, 47, 52], [41, 48, 53]], accentMidis: [41, 53] } }
        ]
      },
      {
        title: 'One note makes it menacing',
        body: 'Normal E minor steps up a whole step (<strong>E → F♯</strong>). Crush that 2nd note down to <strong>F</strong> and you get <strong>Phrygian</strong>.',
        tip: 'DAW / Guitar: ♭2 sits just +1 semitone / 1 fret above your root — instant heavy drop.',
        compareMode: true,
        audio: [
          { label: 'A: E Natural Minor (F♯)', play: { kind: 'scale', midis: [52, 54, 55, 57, 59, 60, 62, 64], accentMidis: [54] } },
          { label: 'B: E Phrygian (crushed F♮)', play: { kind: 'scale', midis: [52, 53, 55, 57, 59, 60, 62, 64], accentMidis: [53] } }
        ]
      },
      {
        title: 'Trigger the drop',
        guidedTouch: {
          instruction: 'Tap <strong>F</strong> (directly one half-step above E) to hear the heavy <strong>♭II → i</strong> crush.',
          heldMidis: [52],
          targetMidi: 53,
          onSuccessAudio: { kind: 'progression', chords: [[41, 48, 53], [40, 47, 52]] },
          successText: 'That cold half-step anvil drop (F5 → E5) is the signature of alt-metal and heavy riffs.'
        }
      },
      {
        title: 'Heavy + dreamy contrast',
        body: 'The Deftones trick: pair a brutal low <strong>E5</strong> chug with a wide, shimmering <strong>Fmaj7</strong> chord floating over the same low E bass.',
        audio: [
          { label: '♪ E5 → Fmaj7/E → E5', play: { kind: 'progression', chords: [[40, 47, 52], [40, 53, 57, 60, 64], [40, 47, 52]] } }
        ]
      },
      {
        title: 'A/B dark riff compare',
        body: 'Hear how different normal minor feels next to Phrygian when starting from the exact same <strong>E minor</strong> root.',
        compareMode: true,
        audio: [
          { label: 'A: Natural Minor (Em → C → D → Em)', play: { kind: 'progression', chords: [[40, 52, 55, 59], [48, 55, 60, 64], [50, 57, 62, 66], [40, 52, 55, 59]] } },
          { label: 'B: Phrygian (Em → F → Em)', play: { kind: 'progression', chords: [[40, 52, 55, 59], [41, 53, 57, 60], [40, 52, 55, 59]], accentMidis: [53] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 57, 60, 64], [46, 58, 62, 65], [45, 57, 60, 64]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Listen to this dark riff anchored on <strong>A</strong>. Is it <strong>Natural Minor</strong>, <strong>Dorian</strong>, or <strong>Phrygian</strong>?',
          options: ['Natural Minor', 'Dorian', 'Phrygian', 'Lydian'],
          answer: 2,
          explain: 'Am → B♭ major drops down one half-step — the unmistakable signature of A Phrygian.'
        }
      },
      {
        title: 'Check 2: Apply in a new key',
        pianoQuiz: {
          prompt: 'In <strong>A Phrygian</strong>, build the heavy <strong>♭II</strong> chord sitting one half-step above A (<strong>B♭ major: B♭ – D – F</strong>).',
          target: [58, 62, 65],
          preferFlats: true,
          explain: 'B♭ major drops straight down a half-step back into A minor / A5.'
        }
      },
      {
        title: 'Arrangement rule',
        body: 'Keep low <strong>1 ↔ ♭2</strong> riffs lean (power chords or single notes) so distortion stays crushing — save lush <strong>♭IImaj7</strong> voicings for clean/reverb layers.',
        audio: [
          { label: '♪ E5 → F5 → Fmaj7/E → E5', play: { kind: 'progression', chords: [[40, 47, 52], [41, 48, 53], [40, 53, 57, 60, 64], [40, 47, 52]] } }
        ]
      }
    ]
  },

  'rm-harm-min': {
    duration: '5 min',
    slides: [
      {
        title: 'Gothic drama & exotic pull',
        body: 'Raise minor’s <strong>7th note</strong> one half step to sharpen sleepy minor into fierce gothic tension.',
        audio: [
          { label: '♪ Am → Dm → E7 → Am', play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 65], [52, 56, 59, 62], [45, 57, 60, 64]] } }
        ]
      },
      {
        title: 'One raise, two fireworks',
        body: 'Raising <strong>G → G♯</strong> creates both the magnetic <strong>V7 (E7)</strong> and the wide 3-semitone leap (<strong>F → G♯</strong>).',
        piano: { startMidi: 57, endMidi: 71, highlights: [57, 59, 60, 62, 64, 65, 68, 69], accentMidis: [68], rootMidi: 57 }
      },
      {
        title: 'Natural v7 vs. Harmonic V7',
        body: 'Hear hazy <strong>Em7 → Am</strong> turn razor sharp the instant G rises to G♯.',
        compareMode: true,
        audio: [
          { label: 'A: Natural Minor (Em7 → Am)', play: { kind: 'progression', chords: [[45, 57, 60, 64], [52, 55, 59, 62], [45, 57, 60, 64]] } },
          { label: 'B: Harmonic Minor (E7 → Am)', play: { kind: 'progression', chords: [[45, 57, 60, 64], [52, 56, 59, 62], [45, 57, 60, 64]], accentMidis: [56] } }
        ]
      },
      {
        title: 'Ignite E7’s pull',
        guidedTouch: {
          instruction: 'E, B, and D are held. Tap <strong>G♯</strong> to ignite E7’s fierce pull into Am.',
          heldMidis: [52, 59, 62],
          targetMidi: 56,
          onSuccessAudio: { kind: 'progression', chords: [[52, 56, 59, 62], [45, 57, 60, 64]] },
          successText: 'G♯ acts like a razor-sharp leading tone pulling straight home to A.'
        }
      },
      {
        title: 'Noir diminished climb',
        body: 'Harmonic minor also hides <strong>G♯°7</strong> — a shadowy connector climbing directly into Am.',
        audio: [
          { label: '♪ F → G♯°7 → Am', play: { kind: 'progression', chords: [[53, 57, 60], [56, 59, 62, 65], [57, 60, 64]] } }
        ]
      },
      {
        title: 'E7 shell resolution',
        body: 'Hear just the essential <strong>E7 shell (E–G♯–D)</strong> snap straight into Am.',
        audio: [
          { label: '♪ E7 shell (E–G♯–D) → Am', play: { kind: 'progression', chords: [[52, 56, 62], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[40, 52, 55, 59], [45, 57, 60, 64], [47, 54, 57, 63], [40, 52, 55, 59]] } }
        ],
        quiz: {
          prompt: 'Which turnaround did you hear in E minor?',
          options: ['Natural Minor (v7 → i)', 'Harmonic Minor (V7 → i)', 'Dorian (i → IV)', 'Phrygian (♭II → i)'],
          answer: 1,
          explain: 'B7 brings in D♯ — the raised leading tone of E Harmonic Minor.'
        }
      },
      {
        title: 'Check 2: Build E7',
        pianoQuiz: {
          prompt: 'Tap <strong>E7 (E – G♯ – B – D)</strong>.',
          target: [52, 56, 59, 62],
          explain: 'E–G♯–B–D drives hard into A minor.'
        }
      }
    ]
  },

  'rm-modal-int': {
    duration: '5 min',
    slides: [
      {
        title: 'Cloud shadows over daylight',
        body: 'Reach into the parallel minor to steal one aching chord — pure Radiohead <em>Creep</em> heartbreak.',
        audio: [
          { label: '♪ G → B → C → Cm', play: { kind: 'progression', chords: [[43, 55, 59, 62], [47, 54, 59, 63], [48, 55, 60, 64], [48, 55, 60, 63]], preferFlats: true } }
        ]
      },
      {
        title: 'Relative vs. parallel minor',
        body: '<strong>Relative</strong> minor shares the same notes (C major / A minor). <strong>Parallel</strong> minor shares the same root (C major / C minor) — modal interchange borrows from parallel keys.',
        tip: 'Same root = parallel (steal colors); same notes = relative (same key signature).'
      },
      {
        title: 'The descending 6 → ♭6 sigh',
        body: 'Keep your home root the same (C). Lowering <strong>A → A♭ → G</strong> turns bright <strong>IV (F)</strong> into heartbroken <strong>iv (Fm)</strong>.',
        piano: { startMidi: 48, endMidi: 65, highlights: [53, 56, 60], accentMidis: [56], rootMidi: 53, preferFlats: true }
      },
      {
        title: 'Diatonic vs. borrowed minor iv',
        body: 'One lowered note plunges the emotional temperature from sunny to bittersweet cinema.',
        compareMode: true,
        audio: [
          { label: 'A: Diatonic C → F → G → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
          { label: 'B: Borrowed C → Fm → G → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 56, 60, 65], [55, 59, 62, 67], [48, 60, 64, 67]], accentMidis: [56], preferFlats: true } }
        ]
      },
      {
        title: 'Drop the minor iv cloud',
        guidedTouch: {
          instruction: 'F and C are held. Lower A down one key to <strong>A♭</strong> to build borrowed minor <strong>iv (Fm)</strong>.',
          heldMidis: [53, 60],
          targetMidi: 56,
          preferFlats: true,
          onSuccessAudio: { kind: 'chord', midis: [53, 56, 60] },
          successText: 'Now A♭ sighs cleanly down one half step to G.'
        }
      },
      {
        title: 'Vocal pitfall to avoid',
        body: 'Whenever your chord drops to borrowed <strong>iv (Fm)</strong>, bend your melody down from <strong>A♮ to A♭</strong> so it blends seamlessly.',
        tip: 'Holding A♮ against A♭ creates an unintended harsh scrape.'
      },
      {
        title: 'Velvet Fm6 → Cmaj7',
        body: 'Add D on top of Fm for extra bittersweet haze resolving straight into Cmaj7.',
        audio: [
          { label: '♪ Fm6 → Cmaj7', play: { kind: 'progression', chords: [[53, 56, 60, 62], [48, 59, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[43, 55, 59, 62], [48, 55, 60, 64], [48, 55, 60, 63], [43, 55, 59, 62]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Which progression did you hear in G major?',
          options: ['Pure diatonic major', 'Borrowed minor iv', 'Phrygian ♭II crush', 'Lydian II lift'],
          answer: 1,
          explain: 'G → C → Cm → G steals Cm from parallel G minor.'
        }
      },
      {
        title: 'Check 2: Build borrowed Gm in D',
        pianoQuiz: {
          prompt: 'In D major, tap borrowed minor iv: <strong>Gm (G – B♭ – D)</strong>.',
          target: [55, 58, 62],
          preferFlats: true,
          explain: 'G–B♭–D is the bittersweet minor iv borrowed from parallel D minor.'
        }
      }
    ]
  },

  'rm-heroic-cadence': {
    duration: '5 min',
    slides: [
      {
        title: 'Stadium whole-step climb',
        body: 'Borrow <strong>♭VI → ♭VII</strong> from parallel minor, then crash triumphantly into bright major <strong>I</strong>.',
        audio: [
          { label: '♪ A♭ → B♭ → C (♭VI–♭VII–I)', play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Why the surprise hits hard',
        body: 'A♭ and B♭ brace your ear for dark <strong>Cm</strong>. Landing on bright <strong>E♮</strong> in C major bursts open like sunlight.',
        piano: { startMidi: 48, endMidi: 71, highlights: [60, 64, 67], accentMidis: [64], rootMidi: 60 }
      },
      {
        title: 'Dark Cm vs. heroic C',
        body: 'Identical setup — one single middle note decides tragedy or triumph.',
        compareMode: true,
        audio: [
          { label: 'A: A♭ → B♭ → Cm (dark)', play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 63, 67]], preferFlats: true } },
          { label: 'B: A♭ → B♭ → C (heroic)', play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], accentMidis: [64], preferFlats: true } }
        ]
      },
      {
        title: 'Break the clouds open',
        guidedTouch: {
          instruction: 'C and G are held after A♭→B♭. Tap <strong>E♮</strong> to burst into bright major I.',
          heldMidis: [60, 67],
          targetMidi: 64,
          onSuccessAudio: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] },
          successText: 'That radiant E♮ turns minor tension into stadium fireworks.'
        }
      },
      {
        title: 'The velvet backdoor cadence',
        body: 'Swap major triads for 7ths: <strong>Fm7 → B♭7 → Cmaj7</strong> (iv7 → ♭VII7 → Imaj7).',
        audio: [
          { label: '♪ Fm7 → B♭7 → Cmaj7', play: { kind: 'progression', chords: [[53, 56, 60, 63], [58, 62, 65, 68], [48, 59, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Bonus: Picardy lift',
        body: 'Writing in a dark minor key? Borrow the bright <strong>major I</strong> chord on the very final bar to break the storm.',
        tip: 'Both tricks borrow straight from the parallel key.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[51, 58, 63, 67], [53, 60, 65, 69], [55, 59, 62, 67]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Which cadence did you hear in G major?',
          options: ['Authentic (V → I)', 'Heroic borrowed ♭VI–♭VII–I', 'Plagal (IV → I)'],
          answer: 1,
          explain: 'E♭ → F → G climbs by whole steps into bright G major.'
        }
      },
      {
        title: 'Check 2: Build ♭VI in D',
        pianoQuiz: {
          prompt: 'In D major, tap borrowed ♭VI: <strong>B♭ major (B♭ – D – F)</strong>.',
          target: [58, 62, 65],
          preferFlats: true,
          explain: 'B♭ is the sweeping ♭VI chord borrowed from parallel D minor.'
        }
      }
    ]
  },

  'rm-chrom-mediant': {
    duration: '5 min',
    slides: [
      {
        title: 'Otherworldly portals',
        body: 'Jump between two same-quality chords a <strong>3rd apart</strong> — pure Nirvana, Deftones, and shoegaze portal drift.',
        audio: [
          { label: '♪ C → E♭ → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'One frozen common tone',
        body: '<strong>C (C–E–G) → E♭ (E♭–G–B♭)</strong> keeps <strong>G</strong> glued in place while the other notes bend sideways.',
        piano: { startMidi: 48, endMidi: 71, highlights: [51, 58, 63, 67], accentMidis: [67], rootMidi: 51, preferFlats: true }
      },
      {
        title: 'Diatonic 3rd vs. chromatic mediant',
        body: 'Polite diatonic <strong>C → Em</strong> shares 2 notes. Portal <strong>C → E♭</strong> shares just 1 note.',
        compareMode: true,
        audio: [
          { label: 'A: Diatonic C → Em → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 64, 67], [48, 60, 64, 67]] } },
          { label: 'B: Portal C → E♭ → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]], accentMidis: [63], preferFlats: true } }
        ]
      },
      {
        title: 'Anchor G into E♭',
        guidedTouch: {
          instruction: 'E♭ and G are held. Tap <strong>B♭</strong> to complete the E♭ chromatic mediant portal.',
          heldMidis: [63, 67],
          targetMidi: 58,
          preferFlats: true,
          onSuccessAudio: { kind: 'progression', chords: [[60, 64, 67], [58, 63, 67]] },
          successText: 'G holds both unrelated chords seamlessly together.'
        }
      },
      {
        title: 'Clean shoegaze Maj7 bloom',
        body: 'Stack an open <strong>Root + 5th</strong> shell on the bottom so <strong>Emaj7 → Gmaj7</strong> glows wide without low-end mud.',
        audio: [
          { label: '♪ Emaj7 → Gmaj7', play: { kind: 'progression', chords: [[40, 47, 56, 59, 63], [43, 50, 59, 62, 66]] } }
        ]
      },
      {
        title: 'Blinding bright mediant',
        body: 'Jump up a major 3rd (<strong>C → E</strong>) to flood the room with sudden surreal light.',
        audio: [
          { label: '♪ C → E → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 56, 59, 64], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[40, 52, 56, 59], [43, 55, 59, 62], [40, 52, 56, 59]] } }
        ],
        quiz: {
          prompt: 'Which chord shift did you just hear?',
          options: ['Diatonic 3rd', 'Chromatic Mediant', 'Borrowed minor iv', 'Plagal cadence (IV → I)'],
          answer: 1,
          explain: 'E → G jumps between two major chords a minor 3rd apart, sharing only B.'
        }
      },
      {
        title: 'Check 2: Build dark mediant C♯m',
        pianoQuiz: {
          prompt: 'From Am, tap its dark chromatic mediant <strong>C♯m (C♯ – E – G♯)</strong>.',
          target: [61, 64, 68],
          explain: 'C♯m shares E with Am while twisting sideways into stark darkness.'
        }
      },
      {
        title: 'Choose Bar 3 (DAW transfer)',
        audio: [
          { label: '♪ C → F → Fm → C (borrowed iv)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Your C → F → ? → C loop feels too predictable. Which chord adds the aching borrowed-shadow sigh on Bar 3?',
          options: ['Fm (borrowed minor iv)', 'G major (plain V)', 'C major (stay on I)'],
          answer: 0,
          explain: 'Lowering A to A♭ turns F major into borrowed minor iv (Fm), pulling tenderly back to C.'
        }
      }
    ]
  },

  'rm-sec-dom': {
    duration: '5 min',
    slides: [
      {
        title: 'Aim dominant gravity anywhere',
        body: 'Steal the urgent V7 slingshot and point it at <em>any</em> chord in the key — <strong>D7 → G</strong> or <strong>E7 → Am</strong>.',
        audio: [
          { label: '♪ C → D7 → G → C (V/V)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Plant a temporary pull note',
        body: 'Most secondary dominants raise a chromatic 3rd below the target root (<strong>V/V: F♯→G</strong>, <strong>V/vi: G♯→A</strong>). <strong>V/IV (C7→F)</strong> lowers the 7th (<strong>B→B♭</strong>) to pull down to F’s 3rd (A).',
        piano: { startMidi: 52, endMidi: 64, highlights: [52, 56, 59, 62], accentMidis: [56], rootMidi: 52 }
      },
      {
        title: 'Polite Em vs. charged E7',
        body: 'One chromatic sharp injects massive forward surge into the exact same progression.',
        compareMode: true,
        audio: [
          { label: 'A: Diatonic C → Em → Am → F', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 55, 59, 64], [45, 57, 60, 64], [53, 57, 60, 65]] } },
          { label: 'B: Charged C → E7 → Am → F', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 56, 59, 62], [45, 57, 60, 64], [53, 57, 60, 65]], accentMidis: [56] } }
        ]
      },
      {
        title: 'Charge Em into V/vi (E7)',
        guidedTouch: {
          instruction: 'E, B, and D are held. Tap <strong>G♯</strong> to magnetize the lunge into Am.',
          heldMidis: [52, 59, 62],
          targetMidi: 56,
          onSuccessAudio: { kind: 'progression', chords: [[52, 56, 59, 62], [45, 57, 60, 64]] },
          successText: 'G♯ pulls straight upward into A — pure secondary dominant lift.'
        }
      },
      {
        title: 'Chorus arc & deceptive V/vi',
        body: 'Try <strong>C → C7 → F → Fm → C</strong>, or aim <strong>E7</strong> at Am and drop into <strong>F</strong> instead (Radiohead style).',
        audio: [
          { label: '♪ C → C7 → F → Fm → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 58, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Chain of fifths',
        body: 'Stack secondary dominants back to back for unstoppable downward momentum.',
        audio: [
          { label: '♪ E7 → A7 → D7 → G7 → C', play: { kind: 'progression', chords: [[52, 56, 59, 62], [45, 55, 61, 64], [50, 54, 60, 69], [55, 59, 62, 65], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[43, 55, 59, 62], [45, 55, 61, 64], [50, 54, 57, 62], [43, 55, 59, 62]] } }
        ],
        quiz: {
          prompt: 'Which chord led into D in the key of G?',
          options: ['Diatonic ii (Am)', 'Secondary dominant V/V (A7)', 'Borrowed minor iv (Cm)', 'Chromatic mediant (E♭)'],
          answer: 1,
          explain: 'A7 supplies C♯ right below D, firing straight into V.'
        }
      },
      {
        title: 'Check 2: Build D7 (V/V in C)',
        pianoQuiz: {
          prompt: 'Tap <strong>D7 (D – F♯ – A – C)</strong>.',
          target: [62, 66, 69, 72],
          explain: 'D7 introduces F♯ to slingshot into G major.'
        }
      }
    ]
  },

  'rm-extensions': {
    duration: '5 min',
    slides: [
      {
        title: 'Space makes extensions glow',
        body: 'Stacking 9ths, 11ths, and 13ths tight down low sounds muddy. Spread them wide and they bloom.',
        compareMode: true,
        audio: [
          { label: 'A: Muddy low cluster', play: { kind: 'chord', midis: [36, 40, 43, 47, 50] } },
          { label: 'B: Wide Cmaj9 spread', play: { kind: 'chord', midis: [48, 55, 59, 64, 74] } }
        ]
      },
      {
        title: 'Extensions are just 2, 4, and 6',
        body: '<strong>9th = 2nd</strong> · <strong>11th = 4th</strong> · <strong>13th = 6th</strong>, floated up an octave.',
        piano: { startMidi: 48, endMidi: 76, highlights: [48, 55, 59, 64, 74], accentMidis: [74], rootMidi: 48 }
      },
      {
        title: 'Clarity rule: drop the 5th first',
        body: 'Below C3, tight 3rds collide inside one critical band. Since bass overtones imply the 5th, drop the 5th for instant clarity.',
        tip: 'Keep only roots and 5ths below C3.'
      },
      {
        title: 'Float D5 onto Cmaj9',
        guidedTouch: {
          instruction: 'C3, B3, and E4 are spread cleanly. Tap <strong>D5</strong> on top to crown Cmaj9.',
          heldMidis: [59, 64],
          targetMidi: 74,
          gradingMode: 'exactMidi',
          onSuccessAudio: { kind: 'chord', midis: [48, 59, 64, 74] },
          successText: 'Wide spacing lets the 9th shimmer cleanly above the chord bed.'
        }
      },
      {
        title: 'Plain triads vs. extended spreads',
        body: 'Hear Dm → G → C blossom into neo-soul / dream-pop depth.',
        compareMode: true,
        audio: [
          { label: 'A: Plain Dm → G → C', play: { kind: 'progression', chords: [[50, 53, 57], [55, 59, 62], [48, 52, 55]] } },
          { label: 'B: Spread Dm11 → G13 → Cmaj9', play: { kind: 'progression', chords: [[50, 60, 65, 67, 69], [43, 53, 59, 64, 69], [48, 59, 64, 67, 74]] } }
        ]
      },
      {
        title: 'Rootless upper structure',
        body: 'When bass holds <strong>C</strong>, play just <strong>E–G–B–D</strong> (an Em7 chord) — ears fuse it into spotless Cmaj9.',
        tip: 'Use natural 11 freely on minor (Dm11); raise to ♯11 on major.'
      },
      {
        title: 'Dreamy spread loop',
        body: 'Hear wide extensions glide effortlessly without clutter.',
        audio: [
          { label: '♪ Fmaj9 → Am11 → G6/9', play: { kind: 'progression', chords: [[41, 52, 57, 60, 67], [45, 55, 60, 62, 67], [43, 52, 59, 62, 69]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[36, 40, 43, 47, 50], [48, 55, 59, 64, 74]] } }
        ],
        quiz: {
          prompt: 'Which voicing eliminates low-end critical-band mud?',
          options: ['First clustered voicing', 'Second spread voicing', 'Both equally muddy', 'Neither contains a chord'],
          answer: 1,
          explain: 'Spreading tones out of the low register keeps intervals crystal clear.'
        }
      },
      {
        title: 'Check 2: Rootless Gmaj9 upper structure',
        pianoQuiz: {
          prompt: 'Over a bass G, build <strong>Gmaj9</strong>’s upper glow: <strong>B3 – D4 – F♯4 – A4</strong>.',
          startMidi: 53,
          octaves: 2,
          target: [59, 62, 66, 69],
          gradingMode: 'exactMidi',
          explain: 'B–D–F♯–A (Bm7) supplies 3–5–7–9 over low G.'
        }
      }
    ]
  },

  'rm-guide-tones': {
    duration: '4 min',
    slides: [
      {
        title: 'Two notes carry the whole harmony',
        body: 'Strip every chord down to just its <strong>3rd and 7th</strong> (guide tones) — the full progression still reads loud and clear.',
        audio: [
          { label: '♪ Dm7 → G7 → Cmaj7 shells', play: { kind: 'progression', chords: [[50, 60, 65], [55, 59, 65], [48, 59, 64]] } }
        ]
      },
      {
        title: 'Why 3rds & 7ths rule',
        body: 'The <strong>3rd</strong> defines Major vs. Minor. The <strong>7th</strong> defines dreamy vs. pulling. Across 5ths, <strong>7 drops ½ step to the next 3rd</strong>.',
        piano: { startMidi: 53, endMidi: 71, highlights: [55, 59, 65], accentMidis: [59, 65], rootMidi: 55 }
      },
      {
        title: 'Jumpy blocks vs. minimalist shells',
        body: 'Hear how dropping the 5th leaves wide-open space for vocals and lead guitars.',
        compareMode: true,
        audio: [
          { label: 'A: Full root blocks', play: { kind: 'progression', chords: [[57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]] } },
          { label: 'B: Smooth guide-tone shells', play: { kind: 'progression', chords: [[45, 55, 60], [50, 53, 60], [43, 53, 59], [48, 52, 59]] } }
        ]
      },
      {
        title: 'Drop C down one half step',
        guidedTouch: {
          instruction: 'Dm7 held C and F over bass. Tap <strong>B</strong> (½ step below C) to build G7’s guide-tone shell.',
          heldMidis: [55, 65],
          targetMidi: 59,
          onSuccessAudio: { kind: 'chord', midis: [55, 59, 65] },
          successText: 'Moving just one finger transforms Dm7 into G7 cleanly.'
        }
      },
      {
        title: 'Track the half-step line',
        body: 'Follow the smooth upper threads: <strong>C → B → B</strong> and <strong>F → F → E</strong>.',
        tip: 'Common tones stay still while active tones step gently.'
      },
      {
        title: 'Vocal & guitar breathing room',
        body: 'Sparse guide-tone shells stay out of the singer’s lane while keeping chord identity razor sharp.',
        audio: [
          { label: '♪ Just guide tones: C/F → B/F → B/E', play: { kind: 'progression', chords: [[60, 65], [59, 65], [59, 64]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[50, 60, 65], [55, 59, 65], [48, 59, 64]] } }
        ],
        quiz: {
          prompt: 'Which approach did you hear?',
          options: ['Jumpy root-position blocks', 'Minimalist guide-tone shells', 'Locked parallel 5ths', 'Low mud cluster'],
          answer: 1,
          explain: 'Each chord keeps only its root, 3rd, and 7th gliding smoothly.'
        }
      },
      {
        title: 'Check 2: Build D7’s guide tones',
        pianoQuiz: {
          prompt: 'Tap the two guide tones of <strong>D7</strong>: <strong>F♯ and C</strong>.',
          target: [66, 72],
          explain: 'F♯ (3rd) and C (♭7) carry D7’s tritone pull straight into G.'
        }
      }
    ]
  },

  'rm-tritone-sub': {
    duration: '5 min',
    slides: [
      {
        title: 'Silk-smooth chromatic bass slide',
        body: 'Replace G7 with <strong>D♭7</strong> and watch the bass melt straight down by half steps: <strong>D → D♭ → C</strong>.',
        audio: [
          { label: '♪ Dm7 → D♭7 → Cmaj7', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Same tritone, swapped jobs',
        body: '<strong>G7</strong> (B–F) and <strong>D♭7</strong> (F–C♭) sit 6 semitones apart — sharing the exact same guide-tone tritone.',
        piano: { startMidi: 48, endMidi: 71, highlights: [49, 59, 65, 68], accentMidis: [49], rootMidi: 49, preferFlats: true, noteLabels: { 49: 'D♭', 59: 'C♭' } }
      },
      {
        title: '5th leap vs. half-step glide',
        body: 'Compare the bouncy leap of a 5th against the hypnotic slide of tritone substitution.',
        compareMode: true,
        audio: [
          { label: 'A: Classic Dm7 → G7 → Cmaj7', play: { kind: 'progression', chords: [[50, 60, 65, 69], [55, 59, 62, 65], [48, 59, 64, 67]] } },
          { label: 'B: Sub Dm7 → D♭7 → Cmaj7', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], accentMidis: [49], preferFlats: true, noteLabels: { 49: 'D♭', 59: 'C♭' } } }
        ]
      },
      {
        title: 'Morph G7 into D♭7',
        guidedTouch: {
          instruction: 'G7’s B–F tritone is frozen. Tap <strong>D♭</strong> below to morph it into D♭7.',
          heldMidis: [59, 65],
          targetMidi: 49,
          preferFlats: true,
          noteLabels: { 49: 'D♭', 59: 'C♭' },
          onSuccessAudio: { kind: 'progression', chords: [[49, 59, 65, 68], [48, 59, 64, 67]] },
          successText: 'Same tritone, fresh chromatic bass slide into Cmaj7.'
        }
      },
      {
        title: 'Chain tritone subs together',
        body: 'Slip them between any falling 5ths for velvet lo-fi chains: <strong>Em7 → E♭7 → Dm7 → D♭7 → Cmaj7</strong>.',
        audio: [
          { label: '♪ Full chromatic chain', play: { kind: 'progression', chords: [[52, 62, 67, 71], [51, 61, 67, 70], [50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Keep the bass clear',
        body: 'The entire magic lives in <strong>D → D♭ → C</strong> dropping clearly underneath calm upper voices.',
        tip: 'Works on any dominant 7th chord — always 6 semitones away.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[43, 53, 58, 62], [42, 52, 58, 61], [41, 52, 57, 60]], preferFlats: true, noteLabels: { 52: 'F♭' } } }
        ],
        quiz: {
          prompt: 'How did the bass move into Fmaj7?',
          options: ['Root-5th drop (C7 → F)', 'Chromatic Tritone Sub (G♭7 → F)', 'Plagal sigh (B♭ → F)', 'Locked pedal bass'],
          answer: 1,
          explain: 'G♭7 replaces C7 so the bass glides down half steps: G → G♭ → F.'
        }
      },
      {
        title: 'Check 2: Build D♭7',
        pianoQuiz: {
          prompt: 'Tap <strong>D♭7 (D♭ – F – A♭ – C♭)</strong>.',
          target: [61, 65, 68, 71],
          preferFlats: true,
          noteLabels: { 61: 'D♭', 68: 'A♭', 71: 'C♭' },
          explain: 'D♭7 shares the F–C♭ (=B) tritone with G7.'
        }
      }
    ]
  },

  'rm-modulation': {
    duration: '5 min',
    slides: [
      {
        title: 'Open a brand-new room',
        body: 'Changing keys mid-song (<strong>modulation</strong>) turns a bridge or final chorus into pure sunlight.',
        audio: [
          { label: '♪ Pivot C → Am → D7 → G', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67]] } }
        ]
      },
      {
        title: 'Three key-change doors',
        body: '<strong>Pivot chord</strong> (shared by both keys), <strong>Common-tone warp</strong> (hold 1 pitch, bend beneath), or <strong>Direct lift</strong> (+1/+2 semitones).',
        tip: 'Confirm the new key clearly with its own V7 → I.'
      },
      {
        title: 'Sneaky pivot vs. electric jump',
        body: 'Hear how smoothly Am sneaks into G compared to jumping straight into E♭.',
        compareMode: true,
        audio: [
          { label: 'A: Pivot C → Em → D7 → G', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67]] } },
          { label: 'B: Jump C → G → E♭', play: { kind: 'progression', chords: [[48, 60, 64, 67], [55, 59, 62, 67], [51, 58, 63, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Lock in the new key G',
        guidedTouch: {
          instruction: 'You pivoted on Am. D, A, and C are held — tap <strong>F♯</strong> to complete D7 and lock G major.',
          heldMidis: [62, 69, 72],
          targetMidi: 66,
          onSuccessAudio: { kind: 'progression', chords: [[62, 66, 69, 72], [55, 59, 62, 67]] },
          successText: 'F♯ makes G major officially feel like home.'
        }
      },
      {
        title: 'Bridge-and-return arc',
        body: 'Modulate out for the bridge, then drop a <strong>G7</strong> on the final bar to snap right back home to C.',
        audio: [
          { label: '♪ C → Am → D7 → G → G7 → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67], [55, 59, 62, 65], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Check vocal headroom first',
        body: 'A direct half-step lift raises energy fast — verify your top chorus note still sits comfortably in range.',
        audio: [
          { label: '♪ Direct lift: C → D♭', play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 65, 68]], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67]] } }
        ],
        quiz: {
          prompt: 'Which key-change technique did you hear?',
          options: ['Smooth Pivot Modulation', 'Direct Half-Step Jump', 'Borrowed minor iv sigh', 'Plagal cadence (IV → I)'],
          answer: 0,
          explain: 'Am belongs to both C major (vi) and G major (ii), leading smoothly into D7 → G.'
        }
      },
      {
        title: 'Check 2: Build arrival D7',
        pianoQuiz: {
          prompt: 'Tap <strong>D7 (D – F♯ – A – C)</strong> to confirm G major.',
          target: [62, 66, 69, 72],
          explain: 'D7 brings in F♯ to establish G as the new home.'
        }
      }
    ]
  },

  'rm-out-of-key': {
    duration: '5 min',
    slides: [
      {
        title: 'Three jobs out-of-key chords do',
        body: 'Non-diatonic chords never wander randomly — they <strong>borrow</strong> a shadow, <strong>aim</strong> a slingshot, or <strong>modulate</strong> home.',
        audio: [
          { label: '♪ V/vi aiming briefly at Am', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Ask: “Where did gravity go?”',
        body: '<strong>Borrow:</strong> C stays home. <strong>V/x:</strong> brief pull, snaps back to C. <strong>Modulate:</strong> abandons C and stays in G.',
        tip: 'Check where the ear rests two bars later.'
      },
      {
        title: 'Borrow vs. Aim vs. Modulate',
        body: 'Click each example and watch the Keyboard sync cleanly to that exact move.',
        audio: [
          { label: '♪ A: Borrow (C → F → Fm → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true } },
          { label: '♪ B: Aim V/vi (C → E7 → Am → G → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
          { label: '♪ C: Modulate (C → Am → D7 → G → Em → D7 → G)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67], [52, 59, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67]] } }
        ]
      },
      {
        title: 'Aim V/IV into F',
        guidedTouch: {
          instruction: 'C, E, and G are held. Tap <strong>B♭</strong> to fire a temporary V/IV slingshot straight into F.',
          heldMidis: [60, 64, 67],
          targetMidi: 70,
          preferFlats: true,
          onSuccessAudio: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 65]] },
          successText: 'Adding B♭ turns home C into a temporary dominant aiming at F.'
        }
      },
      {
        title: 'Songwriter’s decision rule',
        body: 'Verse ache → <strong>Borrow</strong>. Pre-chorus surge → <strong>Aim V/x</strong>. Final chapter lift → <strong>Modulate</strong>.',
        tip: 'Match the strength of the move to the size of the section.'
      },
      {
        title: 'The 2-bar gravity test',
        body: 'If your original tonic still feels like home two bars later, you borrowed or aimed — you didn’t modulate.',
        audio: [
          { label: '♪ Test: C → F → Fm → C', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Which out-of-key move did you hear?',
          options: ['Borrowed minor', 'Secondary dominant (V/vi)', 'True modulation'],
          answer: 1,
          explain: 'E7 fires briefly at Am before G brings gravity straight back to C.'
        }
      },
      {
        title: 'Check 2: Build E7 (V/vi)',
        pianoQuiz: {
          prompt: 'Tap <strong>E7 (E – G♯ – B – D)</strong> aiming into A minor.',
          target: [64, 68, 71, 74],
          explain: 'E7 uses chromatic G♯ to slingshot straight into Am.'
        }
      },
      {
        title: 'Swap Bar 2 (DAW transfer)',
        audio: [
          { label: '♪ Dm7 → D♭7 → Cmaj7', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'In Dm7 → ? → Cmaj7, you want a smooth chromatic bass slide down into C instead of jumping from G. What swaps in for G7?',
          options: ['D♭7 (tritone sub, shares B/F)', 'Em7 (diatonic iii)', 'F major (plagal IV)'],
          answer: 0,
          explain: 'D♭7 preserves G7’s exact tritone tension (F–C♭/B) while gliding the bass chromatically D♭ → C.'
        }
      }
    ]
  },

  'rm-counterpoint': {
    duration: '5 min',
    slides: [
      {
        title: 'Two lines, twice as wide',
        body: 'Give bass and lead opposite directions for clarity — or lock them in <strong>parallel 5ths</strong> for one crushing rock wall.',
        compareMode: true,
        audio: [
          { label: 'A: Contrary motion (wide)', play: { kind: 'progression', chords: [[48, 64], [47, 65], [45, 67], [43, 69]] } },
          { label: 'B: Parallel 5ths (heavy wall)', play: { kind: 'progression', chords: [[40, 47], [43, 50], [45, 52], [43, 50]] } }
        ]
      },
      {
        title: 'Four ways voices move',
        body: '<strong>Contrary</strong> (opposite) · <strong>Oblique</strong> (one holds) · <strong>Similar</strong> (same direction) · <strong>Parallel</strong> (locked gap — sweet 3rds or heavy 5ths).',
        piano: { startMidi: 48, endMidi: 72, highlights: [48, 55, 64, 67], rootMidi: 48 }
      },
      {
        title: 'Parallel blocks vs. wide contrary',
        body: 'Notice how much cleaner both lines breathe when the bass descends while the lead climbs.',
        compareMode: true,
        audio: [
          { label: 'A: Locked parallel octaves', play: { kind: 'progression', chords: [[48, 60], [50, 62], [52, 64], [53, 65]] } },
          { label: 'B: Wide contrary motion', play: { kind: 'progression', chords: [[48, 67], [47, 69], [45, 71], [43, 72]] } }
        ]
      },
      {
        title: 'Create contrary motion',
        guidedTouch: {
          instruction: 'Melody stepped up from E to F. Tap <strong>B2</strong> (down from C3) to open wide contrary motion.',
          heldMidis: [65],
          targetMidi: 47,
          onSuccessAudio: { kind: 'progression', chords: [[48, 64], [47, 65]] },
          successText: 'Moving bass down while melody rises widens the mix immediately.'
        }
      },
      {
        title: 'Call-and-response pocket',
        body: 'Tuck guitar counter-melodies strictly into the empty breaths between vocal phrases.',
        tip: 'Mute everything except bass and vocal to check your arrangement core.'
      },
      {
        title: 'Power riff + floating pedal',
        body: 'Combine heavy low parallel 5ths with a held high pedal note for instant alt-rock depth.',
        audio: [
          { label: '♪ Power riff + high pedal', play: { kind: 'progression', chords: [[40, 47, 71], [43, 50, 71], [41, 48, 72], [40, 47, 71]] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 67], [47, 69], [45, 71], [43, 72]] } }
        ],
        quiz: {
          prompt: 'Which motion did you just hear?',
          options: ['Locked parallel block', 'Wide contrary motion', 'Oblique static pedal', 'Single unison line'],
          answer: 1,
          explain: 'Bass steps downward while the upper line climbs cleanly upward.'
        }
      },
      {
        title: 'Check 2: Modern parallel 5ths',
        quiz: {
          prompt: 'Why do heavy rock and shoegaze tracks intentionally use parallel 5ths?',
          options: [
            'To fuse voices into one distortion-clear wall',
            'Because 3rds are forbidden on guitars',
            'To keep everything quiet'
          ],
          answer: 0,
          explain: 'Power chords stay crisp and thunderous under high gain.'
        }
      }
    ]
  },

  'rm-odd-meters': {
    duration: '5 min',
    slides: [
      {
        title: 'Feel 2s and 3s, never digits',
        body: 'Odd meters groove like uneven dances built from tiny 2s and 3s — <strong>5/4 = 3+2</strong> and <strong>7/8 = 2+2+3</strong>.',
        audio: [
          { label: '♪ 5/4 (3 + 2)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 120, subdivision: 1, groups: [3, 2, 3, 2] } }
        ]
      },
      {
        title: 'Syllable chant cheat code',
        body: 'In fast 7/8, chant <strong>“TA-ka TA-ka TA-ka-ta”</strong> (2+2+3). Your body locks right onto the swing.',
        audio: [
          { label: '♪ 7/8 (2 + 2 + 3)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2, groups: [2, 2, 3, 2, 2, 3] } }
        ]
      },
      {
        title: '7/8: rolling vs. front-heavy',
        body: 'Exact same 7 eighth notes — shifting the cell order flips the physical weight.',
        compareMode: true,
        audio: [
          { label: 'A: 2 + 2 + 3 (rolling lift)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 136, subdivision: 2, groups: [2, 2, 3, 2, 2, 3] } },
          { label: 'B: 3 + 2 + 2 (front-heavy)', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 1], bpm: 136, subdivision: 2, groups: [3, 2, 2, 3, 2, 2] } }
        ]
      },
      {
        title: 'Watch the grouped accents',
        body: 'Follow the highlighted blocks along the bar — lock your kick and bass straight onto each group’s first hit.',
        rhythmTap: {
          prompt: 'Tap the 3 group accents for 7/8 (2 + 2 + 3):',
          slots: 7,
          groups: [2, 2, 3],
          labels: ['1', '2', '3', '4', '5', '6', '7'],
          targetIndices: [0, 2, 4],
          explain: 'Accents on 1, 3 & 5 lock in the buoyant 2 + 2 + 3 groove.'
        },
        audio: [
          { label: '♪ Practice 7/8 (2 + 2 + 3) @124', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 124, subdivision: 2, groups: [2, 2, 3, 2, 2, 3] } }
        ]
      },
      {
        title: '5/4: sway vs. spy-drive',
        body: 'Flip 3+2 into 2+3 and hear relaxed sway snap into urgent forward push.',
        compareMode: true,
        audio: [
          { label: 'A: 5/4 as 3 + 2', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 124, subdivision: 1, groups: [3, 2, 3, 2] } },
          { label: 'B: 5/4 as 2 + 3', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 1, 3, 1, 2, 1, 1], bpm: 124, subdivision: 1, groups: [2, 3, 2, 3] } }
        ]
      },
      {
        title: 'Lock riffs to accents',
        body: 'If you can’t nod your head to an odd-meter riff, simplify the accents until it swings naturally.',
        tip: 'Group everything into combinations of 2 and 3.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 128, subdivision: 2, groups: [2, 2, 3, 2, 2, 3] } }
        ],
        quiz: {
          prompt: 'Which odd meter did you hear?',
          options: ['5/4 (3 + 2)', '7/8 (2 + 2 + 3)', '4/4 straight'],
          answer: 1,
          explain: 'Short–short–LONG across two bars defines 7/8 (2+2+3).'
        }
      },
      {
        title: 'Check 2: 7/8 grouping',
        quiz: {
          prompt: 'Which grouping gives 7/8 a buoyant long finish right before beat 1?',
          options: ['2 + 2 + 3', '3 + 3 + 2', '2 + 3 + 3'],
          answer: 0,
          explain: '2 + 2 + 3 sums to 7 with a lifted 3-beat tail.'
        }
      }
    ]
  },

  'rm-polyrhythms': {
    duration: '5 min',
    slides: [
      {
        title: 'Two clocks on one 6-unit cycle',
        body: 'A <strong>3:2 polyrhythm</strong> runs a <strong>6-unit cycle</strong>: low 2-pulse (<strong>1, 4</strong>) against high 3-pulse (<strong>1, 3, 5</strong>) — not compound 6/8.',
        audio: [
          {
            label: '♪ Dual-voice 3:2 polyrhythm',
            play: {
              kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6],
              layers: {
                low:  [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0],
                high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0]
              }
            }
          }
        ]
      },
      {
        title: 'Why a 6-unit cycle holds both',
        body: '<strong>3 × 2 = 6.</strong> Inside each 6-unit cycle, low hits <strong>1 &amp; 4</strong> and high hits <strong>1, 3 &amp; 5</strong> — composite: <strong>1, 3, 4, 5</strong>.',
        tip: 'Chant: “Nice cup of tea” (BOTH – right – left – right).'
      },
      {
        title: 'Solo 2 vs. solo 3 vs. locked 3:2',
        body: 'Hear each clock separately, then lock both lanes together.',
        audio: [
          { label: '♪ Solo 2-pulse (1, 4)', play: { kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6], layers: { low: [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0], high: [] } } },
          { label: '♪ Solo 3-pulse (1, 3, 5)', play: { kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6], layers: { low: [], high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0] } } },
          { label: '♪ Dual-voice 3:2 locked', play: { kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6], layers: { low: [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0], high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0] } } }
        ]
      },
      {
        title: 'Tap both hands on the 6-unit cycle',
        body: 'Left hand taps the low 2-pulse (1, 4). Right hand taps the high 3-pulse (1, 3, 5) — keep the cycle even.',
        rhythmTap: {
          prompt: 'Tap all 4 composite hits of 3:2 in the 6-unit cycle:',
          slots: 6,
          groups: [6],
          labels: ['1', '2', '3', '4', '5', '6'],
          targetIndices: [0, 2, 3, 4],
          explain: 'Composite hits on 1, 3, 4 & 5 spell “Nice cup of tea” (both – right – left – right).'
        },
        audio: [
          {
            label: '♪ Slow dual-voice practice @88',
            play: {
              kind: 'rhythm', bpm: 88, subdivision: 2, groups: [6, 6],
              layers: {
                low:  [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0],
                high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0]
              }
            }
          }
        ]
      },
      {
        title: 'Hemiola & metric shifting',
        body: 'Flip two bars of 3+3 into 2+2+2, or float a smooth 4/4 vocal over a 7/8 riff until both reunite.',
        tip: 'Instant prog, math-rock, and Radiohead tension.'
      },
      {
        title: 'Metric shift into half-time',
        body: 'Sudden half-time drops use the exact same brain trick — halving the perceived grid while BPM holds still.',
        audio: [
          { label: '♪ Full-time → half-time shift', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 0, 2, 0], bpm: 120, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          {
            label: '♪ Listen carefully',
            play: {
              kind: 'rhythm', bpm: 108, subdivision: 2, groups: [6, 6],
              layers: {
                low:  [3, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0],
                high: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0]
              }
            }
          }
        ],
        quiz: {
          prompt: 'Which groove did you just hear?',
          options: ['3:2 Polyrhythm', 'Straight 4/4', '3/4 Waltz'],
          answer: 0,
          explain: 'Low 2-pulse (1, 4) interlocking with high 3-pulse (1, 3, 5) forms 3:2.'
        }
      },
      {
        title: 'Check 2: Locate the 2-pulse',
        quiz: {
          prompt: 'On a 6-step 3:2 grid, where does the 2-pulse land?',
          options: ['Counts 1 and 3', 'Counts 1 and 4', 'Counts 1 and 5'],
          answer: 1,
          explain: 'Splitting 6 into two equal halves hits counts 1 and 4.'
        }
      }
    ]
  },

  'rm-line-cliche': {
    duration: '5 min',
    slides: [
      {
        title: 'The minor line cliché',
        body: 'Hold one static minor root while a single inner voice creeps down by half-steps: <strong>C → B → B♭ → A</strong> across 4 bars.',
        audio: [
          {
            label: '♪ Cm → Cm(maj7) → Cm7 → Cm6',
            play: {
              kind: 'progression',
              chords: [[48, 55, 60, 63], [48, 55, 59, 63], [48, 55, 58, 63], [48, 55, 57, 63]],
              accentMidis: [60, 59, 58, 57],
              preferFlats: true
            }
          }
        ]
      },
      {
        title: 'Four colors, one static root',
        body: 'Only one note moves at a time—turning a flat minor chord into a cinematic spy-theme or ballad story.',
        piano: {
          startMidi: 48,
          endMidi: 65,
          highlights: [48, 55, 57, 58, 59, 60, 63],
          accentMidis: [57, 58, 59, 60],
          rootMidi: 48,
          preferFlats: true
        },
        tip: 'Treat each note layer like an independent singer stepping smoothly.'
      },
      {
        title: 'Static block vs. inner countermelody',
        body: 'Compare repeating plain Cm against walking one inner voice chromatically downward.',
        compareMode: true,
        audio: [
          { label: 'A: Static Cm × 4', play: { kind: 'progression', chords: [[48, 55, 60, 63], [48, 55, 60, 63], [48, 55, 60, 63], [48, 55, 60, 63]], preferFlats: true } },
          { label: 'B: Cm → Cm(maj7) → Cm7 → Cm6', play: { kind: 'progression', chords: [[48, 55, 60, 63], [48, 55, 59, 63], [48, 55, 58, 63], [48, 55, 57, 63]], accentMidis: [60, 59, 58, 57], preferFlats: true } }
        ]
      },
      {
        title: 'Walk C down to B',
        guidedTouch: {
          instruction: 'C3, G3, and E♭4 are held. Tap <strong>B3</strong> to turn Cm into haunting Cm(maj7).',
          heldMidis: [48, 55, 63],
          targetMidi: 59,
          onSuccessAudio: { kind: 'chord', midis: [48, 55, 59, 63] },
          successText: 'That lone half-step drop creates instant noir suspense.'
        }
      },
      {
        title: 'Minor secondary dominant (Cm → C7 → Fm)',
        body: 'In C minor, raise E♭ up to <strong>E♮</strong> right before Fm. That borrowed <strong>C7</strong> (V/iv) magnetically pulls the ear into F minor.',
        audio: [
          { label: '♪ Cm → C7 → Fm', play: { kind: 'progression', chords: [[48, 55, 60, 63], [48, 55, 58, 64], [41, 53, 56, 60]], accentMidis: [64], preferFlats: true } }
        ]
      },
      {
        title: 'Minor upper structures (E♭/C & Gm/C)',
        body: 'Separate bass from upper chords: stack <strong>E♭ major</strong> over C for open <strong>Cm7</strong>, or <strong>Gm</strong> over C for wide <strong>Cm9</strong>.',
        audio: [
          { label: '♪ E♭/C (Cm7) → Gm/C (Cm9)', play: { kind: 'progression', chords: [[48, 63, 67, 70], [48, 67, 70, 74]], preferFlats: true } }
        ],
        tip: 'Keeps bass clean and gives midrange triads lush 7th/9th shimmer.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 55, 60, 63], [48, 55, 59, 63], [48, 55, 58, 63], [48, 55, 57, 63]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'What gives this static-root minor progression its hypnotic movement?',
          options: ['A descending chromatic inner line', 'Jumping roots up an octave', 'Switching to 3/4 waltz time', 'Adding a bright major key change'],
          answer: 0,
          explain: 'The inner voice walks chromatically C → B → B♭ → A while the root stays locked on C.'
        }
      },
      {
        title: 'Check 2: Build Am/D upper structure',
        pianoQuiz: {
          prompt: 'Over an implied bass <strong>D</strong>, tap <strong>Am (A4 – C5 – E5)</strong> to create wide <strong>Dm9</strong>.',
          startMidi: 60,
          octaves: 2,
          target: [69, 72, 76],
          gradingMode: 'exactMidi',
          explain: 'A–C–E supplies the 5th, ♭7th, and 9th above low D.'
        }
      }
    ]
  }
};
