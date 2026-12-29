/**
 * Sonata — Phase 5 (L3) Interactive Lessons (13 modern, ear-first lessons)
 * Dark Modes, Chromatic Shifts & Modern Harmony
 */

export const LESSONS_L3 = {
  'rm-modal-thinking': {
    duration: '6 min',
    slides: [
      {
        title: 'One Root, Seven Completely Different Worlds',
        body: 'Forget memorizing seven disconnected scale shapes. Start by locking one bass drone — say, <strong>C</strong> — and shifting the color above it. In a single breath you can go from floating, sci-fi daylight (<strong>C Lydian</strong>) down to warm pop brightness (<strong>C Major</strong>), groovy velvet (<strong>C Dorian</strong>), brooding indie melancholy (<strong>C Aeolian</strong>), and finally crushing, drop-tuned metal dread (<strong>C Phrygian</strong> and <strong>C Locrian</strong>). Same home note. Seven completely different emotional climates.',
        audio: [
          {
            label: '♪ C Lydian (weightless sunrise: ♯4)',
            play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] }
          },
          {
            label: '♪ C Dorian (moody groove: ♭3, ♮6, ♭7)',
            play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72], preferFlats: true }
          },
          {
            label: '♪ C Phrygian (dark crush: ♭2, ♭3, ♭6, ♭7)',
            play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72], preferFlats: true }
          }
        ],
        tip: 'Always audition modes <strong>in parallel</strong> (keeping the exact same root <strong>C</strong>) instead of relative (“D Dorian is just white keys”). Your ear only learns a mode’s real flavor when the home base doesn’t move.'
      },
      {
        title: 'The Brightness Ladder (One Note Lowers Each Rung)',
        body: 'Every time you lower <strong>one single note</strong> from the top of the Brightness Ladder, the mood darkens by exactly one shade:<br>• <strong>Lydian</strong>: 1 – 2 – 3 – <strong>♯4</strong> – 5 – 6 – 7 <em>(brightest — dreamy, floating)</em><br>• <strong>Ionian (Major)</strong>: 1 – 2 – 3 – 4 – 5 – 6 – 7 <em>(open, resolved)</em><br>• <strong>Mixolydian</strong>: 1 – 2 – 3 – 4 – 5 – 6 – <strong>♭7</strong> <em>(anthem, swagger)</em><br>• <strong>Dorian</strong>: 1 – 2 – <strong>♭3</strong> – 4 – 5 – 6 – <strong>♭7</strong> <em>(soulful, nocturnal groove)</em><br>• <strong>Aeolian (Natural Minor)</strong>: 1 – 2 – <strong>♭3</strong> – 4 – 5 – <strong>♭6</strong> – <strong>♭7</strong> <em>(aching, classic dark)</em><br>• <strong>Phrygian</strong>: 1 – <strong>♭2</strong> – <strong>♭3</strong> – 4 – 5 – <strong>♭6</strong> – <strong>♭7</strong> <em>(heavy, sinister half-step)</em><br>• <strong>Locrian</strong>: 1 – <strong>♭2</strong> – <strong>♭3</strong> – 4 – <strong>♭5</strong> – <strong>♭6</strong> – <strong>♭7</strong> <em>(unstable, fractured tension)</em>',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 66, 67, 69, 71], rootMidi: 60 },
        audio: [
          {
            label: '♪ Top rung: C Lydian (C–D–E–F♯–G–A–B)',
            play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] }
          },
          {
            label: '♪ Bottom rung: C Locrian (C–D♭–E♭–F–G♭–A♭–B♭)',
            play: { kind: 'scale', midis: [60, 61, 63, 65, 66, 68, 70, 72], preferFlats: true }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Brightest vs. Darkest Over C',
        body: 'Lock your ears onto the single note that turns a happy chord progression wistful or ominous. Compare <strong>C Ionian</strong> (natural 4 and 7), <strong>C Mixolydian</strong> (lowered ♭7), and <strong>C Aeolian</strong> (lowered ♭3, ♭6, ♭7) — all anchored on the exact same root <strong>C</strong>.',
        audio: [
          {
            label: '♪ C Major / Ionian (C → F → G → C)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]] }
          },
          {
            label: '♪ C Mixolydian (C → B♭ → F → C)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [46, 58, 62, 65], [53, 60, 65, 69], [48, 60, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ C Aeolian (Cm → A♭ → B♭ → Cm)',
            play: { kind: 'progression', chords: [[48, 60, 63, 67], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 63, 67]], preferFlats: true }
          }
        ]
      },
      {
        title: 'Using Modes in Real Tracks (No Wandering)',
        body: 'If you write a song in “D Dorian” using all the white keys and land on a big C major chord at the end of the bar, your listener’s ear will snap right back to <strong>C major</strong>. To keep a mode alive in a mix or arrangement:<br>• <strong>Anchor the tonic</strong> with a bass drone, pedal tone, or repeating root riff.<br>• <strong>Lean on the color note</strong> — the <em>one</em> pitch that proves you’re not in plain major or minor (♯4 for Lydian, ♮6 for Dorian, ♭7 for Mixolydian, ♭2 for Phrygian).<br>• <strong>Keep chord loops short</strong> (2–3 chords) so gravity never slips away to the relative major.',
        audio: [
          {
            label: '♪ D Dorian vamp anchored on D (Dm7 → G7)',
            play: { kind: 'progression', chords: [[50, 57, 60, 65], [50, 55, 59, 65], [50, 57, 60, 65], [50, 55, 59, 65]] }
          }
        ],
        tip: '<strong>Common trap:</strong> Practicing “C Major starting on D” trains your fingers, not your ear. Next time you jam on a mode, hold the tonic in a synth pad or bass drone and sing every degree against it.'
      },
      {
        title: 'Check 1: Follow the Brightness Ladder',
        quiz: {
          prompt: 'Which mode sits <strong>one single rung brighter</strong> than Natural Minor (Aeolian) on the Brightness Ladder?',
          options: [
            'Phrygian (adds a dark ♭2)',
            'Dorian (raises the ♭6 to a natural 6)',
            'Locrian (lowers the 5th to ♭5)',
            'Lydian (has a major 3rd and ♯4)'
          ],
          answer: 1,
          explain: 'Aeolian is 1–2–♭3–4–5–♭6–♭7. Raise the ♭6 up one half-step to ♮6 and you land directly on Dorian (1–2–♭3–4–5–6–♭7) — one notch brighter and instantly groovier.'
        }
      },
      {
        title: 'Check 2: Spot the One-Note Shift to Lydian',
        pianoQuiz: {
          prompt: 'Tap the 4 notes that turn C Major into <strong>C Lydian’s signature brightness</strong>: root C, 3rd E, the raised ♯4 (F♯), and 5th G.',
          target: [60, 64, 66, 67],
          explain: 'Raising the 4th degree (F → F♯) while keeping C, E, and G fixed instantly lifts major into weightless, radiant Lydian.'
        }
      }
    ]
  },

  'rm-dorian-mixo': {
    duration: '6 min',
    slides: [
      {
        title: 'The Two Groove Engines of Modern Pop, Indie & Alt-Rock',
        body: 'Plain major can feel too squeaky-clean; plain minor can feel too heavy. That’s why half of your favorite indie, funk, neo-soul, and alt-rock records live in the sweet middle of the ladder: <strong>Dorian (i7 → IV7)</strong> for cool, bittersweet motion, and <strong>Mixolydian (I → ♭VII → IV)</strong> for wide-open, festival-ready swagger.',
        audio: [
          {
            label: '♪ Dorian groove: Dm7 → G7 → Dm7 → G7',
            play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65], [50, 57, 60, 65], [55, 59, 62, 65]] }
          },
          {
            label: '♪ Mixolydian anthem: D → C → G → D',
            play: { kind: 'progression', chords: [[50, 57, 62, 66], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 66]] }
          }
        ],
        tip: 'Notice the sneaky secret: <strong>both</strong> modes feature a <strong>♭7</strong>! Mixolydian gives you a major triad with a gritty ♭7; Dorian gives you a minor triad lifted by a glowing <strong>♮6</strong>.'
      },
      {
        title: 'The Two Color Notes: ♮6 (Dorian) & ♭7 (Mixolydian)',
        body: 'Compare both modes directly on root <strong>D</strong> so your ear hears the exact pivot:<br>• <strong>D Dorian</strong> = D – E – F – G – A – <strong>B♮</strong> – C<br>That natural <strong>B♮ (♮6)</strong> turns the minor key’s usual sad iv chord (Gm) into a bright, buoyant <strong>IV chord (G or G7)</strong>!<br>• <strong>D Mixolydian</strong> = D – E – F♯ – G – A – B – <strong>C♮</strong><br>That lowered <strong>C♮ (♭7)</strong> erases the classical leading tone (C♯) and gives you the swaggering <strong>♭VII chord (C major)</strong> — no stiff V → I resolution needed.',
        piano: { startMidi: 50, octaves: 2, highlights: [50, 53, 57, 60, 55, 59, 62, 65], rootMidi: 50 },
        audio: [
          {
            label: '♪ D Dorian scale (bright ♮6 = B)',
            play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74] }
          },
          {
            label: '♪ D Mixolydian scale (relaxed ♭7 = C)',
            play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 72, 74] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Aeolian vs. Dorian & Major vs. Mixolydian',
        body: 'Listen to how flipping a <strong>single chord quality</strong> transforms the whole mood. First, <strong>Dm → Gm</strong> (sad, heavy) becomes <strong>Dm7 → G7</strong> (cool, sunlit, hip-swaying). Next, <strong>D → A → D</strong> (textbook, polite) becomes <strong>D → C → D</strong> (raw, cinematic rock anthem).',
        audio: [
          {
            label: '♪ Aeolian (sad iv): Dm7 → Gm7',
            play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 58, 62, 65]], preferFlats: true }
          },
          {
            label: '♪ Dorian (bright IV): Dm7 → G7',
            play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65]] }
          },
          {
            label: '♪ Major (V–I): D → A → D',
            play: { kind: 'progression', chords: [[50, 57, 62, 66], [45, 57, 61, 64], [50, 57, 62, 66]] }
          },
          {
            label: '♪ Mixolydian (♭VII–I): D → C → D',
            play: { kind: 'progression', chords: [[50, 57, 62, 66], [48, 55, 60, 64], [50, 57, 62, 66]] }
          }
        ]
      },
      {
        title: 'Songwriting & Production Moves',
        body: '• <strong>Dorian (i7 → IV7):</strong> The heartbeat of funk, neo-soul, Santana jams, and dark disco/indie tracks (think Daft Punk, Pink Floyd’s “Breathe,” Gorillaz). Hold the <strong>♮6</strong> in a vocal line, electric piano, or dreamy guitar bend over the IV chord.<br>• <strong>Mixolydian (I → ♭VII → IV):</strong> The arena-rock, psychedelic, and indie-pop engine (think Beatles, Oasis, Arctic Monkeys). Because there’s no sharp leading tone dragging it to a full stop, the loop rolls effortlessly forever.',
        audio: [
          {
            label: '♪ Dorian indie shimmer: Am9 → D9',
            play: { kind: 'progression', chords: [[45, 55, 60, 64, 71], [50, 54, 60, 64, 69]] }
          }
        ],
        tip: '<strong>Mixing & writing trick:</strong> Want to lift a moody minor verse into a glowing chorus <em>without changing keys</em>? Flip your verse’s minor <strong>iv</strong> chord into a major <strong>IV</strong> chord — instant Dorian daylight!'
      },
      {
        title: 'Check 1: Blind ear check — Dorian or Aeolian?',
        audio: [
          { label: '♪ Listen to this two-chord loop', play: { kind: 'progression', chords: [[50, 57, 60, 65], [55, 59, 62, 65], [50, 57, 60, 65], [55, 59, 62, 65]] } }
        ],
        quiz: {
          prompt: 'Listen carefully — which mode drives this minor-rooted groove?',
          options: [
            'Aeolian / Natural Minor (i7 → iv7)',
            'Dorian (i7 → IV7, bright ♮6)',
            'Phrygian (i → ♭II)',
            'Major (I → V7)'
          ],
          answer: 1,
          explain: 'The bright major IV7 chord (G7 over Dm7) carries the raised natural 6th (B♮) — the unmistakable sunlit groove of Dorian.'
        }
      },
      {
        title: 'Check 2: Build the Mixolydian ♭VII Chord',
        pianoQuiz: {
          prompt: 'In <strong>D Mixolydian</strong>, tap the three keys of the anthem <strong>♭VII chord (C major: C–E–G)</strong>.',
          target: [60, 64, 67],
          explain: 'C major sits one whole step below D. It gives D Mixolydian its gritty, unpolished I → ♭VII → IV lift.'
        }
      }
    ]
  },

  'rm-lydian': {
    duration: '6 min',
    slides: [
      {
        title: 'Zero-Gravity Shoegaze & Wide-Screen Film Wonder',
        body: 'Play a plain C major chord, then drop an <strong>F♯</strong> right into the sparkle above it. Suddenly gravity switches off. <strong>Lydian</strong> is the brightest mode on the ladder — weightless, nostalgic, slightly uncanny, and endlessly cinematic. It’s the secret wash behind shoegaze fuzz walls, sci-fi synth scores, and floating dream-pop choruses.',
        audio: [
          {
            label: '♪ Cmaj7♯11 (floating, sunlit shimmer)',
            play: { kind: 'chord', midis: [48, 55, 64, 71, 78] }
          },
          {
            label: '♪ Classic Lydian lift: C → D/C → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]] }
          }
        ],
        tip: 'In Lydian, the <strong>♯4 (also called ♯11 when voiced high)</strong> isn’t a mistake to resolve — it’s a resting color! Let it ring through reverb and chorus.'
      },
      {
        title: 'The Single Mechanic: Major + ♯4 (I → II)',
        body: 'Lydian changes <strong>only one note</strong> from a standard major scale:<br>• <strong>F Lydian</strong>: F – G – A – <strong>B♮</strong> – C – D – E <em>(no flats!)</em><br>• <strong>C Lydian</strong>: C – D – E – <strong>F♯</strong> – G – A – B<br><br>Why does it unlock magic chords? Raising the 4th degree creates a gleaming <strong>major II chord</strong> right above I: in C Lydian, <strong>Dm</strong> becomes <strong>D major (D–F♯–A)</strong>. Keep the bass rooted on <strong>C</strong> while playing <strong>D</strong> above it (<strong>D/C</strong>) for an instant hovering chord.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 52, 55, 59, 62, 66, 69], rootMidi: 48 },
        audio: [
          {
            label: '♪ C Lydian scale (with bright F♯)',
            play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] }
          },
          {
            label: '♪ F Lydian scale (all white keys over F)',
            play: { kind: 'scale', midis: [53, 55, 57, 59, 60, 62, 64, 65] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Major vs. Lydian Over the Same Root',
        body: 'Hear why the <strong>♯4</strong> dissolves tension instead of creating mud. In regular major, the natural 4th (F over C) clashes against the 3rd (E) by a tight half-step and wants to drop. In Lydian, <strong>F♯</strong> sits a wide whole-step above E — giving the chord pure air and glowing lift.',
        audio: [
          {
            label: '♪ C Major (I → ii → I: grounded, everyday)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 57, 62, 65], [48, 60, 64, 67]] }
          },
          {
            label: '♪ C Lydian (I → II/C → I: zero-gravity wonder)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]] }
          }
        ]
      },
      {
        title: 'Shoegaze, Post-Rock & Film Voicing Tips',
        body: '• <strong>Guitar / Synth Pedal:</strong> Keep a droning open root (like C or F) ringing underneath while moving a major triad up a whole step (<strong>C ↔ D</strong> over C, or <strong>F ↔ G</strong> over F).<br>• <strong>Wide Maj7♯11 Voicing:</strong> Put the root and 5th low, then put the 3rd, 7th, and <strong>♯11</strong> up an octave so the tritone between 1 and ♯4 shimmers cleanly instead of turning muddy.<br>• <strong>Vocal Hook:</strong> Land on the ♯4 on a long sustained syllable over the I chord — instant goosebumps (heard in dream-pop, Björk, My Bloody Valentine vibes, and every hopeful film climax).',
        audio: [
          {
            label: '♪ Lush F Lydian wall: Fmaj7♯11 → G/F',
            play: { kind: 'progression', chords: [[41, 52, 57, 60, 71], [41, 55, 59, 62], [41, 52, 57, 60, 71]] }
          }
        ],
        tip: '<strong>Common trap:</strong> Don’t accidentally lean on a <strong>G → C</strong> or <strong>F → C</strong> cadence too hard — it yanks your listener back to plain C major. Stay glued to <strong>I and II</strong> (with the bass anchored on 1) to stay floating.'
      },
      {
        title: 'Check 1: Blind ear check — Major or Lydian?',
        audio: [
          { label: '♪ Listen to this two-chord shift', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 62, 66, 69], [48, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Listen carefully — which flavor did you just hear over the held C bass?',
          options: [
            'Plain Major (I → ii/I)',
            'Lydian (I → II/I, floating ♯4)',
            'Phrygian (i → ♭II)',
            'Borrowed minor (I → iv)'
          ],
          answer: 1,
          explain: 'D major floating over a C bass introduces F♯ — the radiant ♯4 that turns grounded major into hovering Lydian.'
        }
      },
      {
        title: 'Check 2: Voice Cmaj7♯11 on the Keyboard',
        pianoQuiz: {
          prompt: 'Build the glowing upper sparkle of <strong>Cmaj7♯11</strong> (leaving out the 5th so ♯11 breathes cleanly): <strong>C – E – F♯ – B</strong>.',
          target: [60, 64, 66, 71],
          explain: 'Skipping G lets F♯ ring cleanly between E and B, producing a crystalline Cmaj7♯11 with zero muddy half-step rub.'
        }
      }
    ]
  },

  'rm-phrygian': {
    duration: '6 min',
    slides: [
      {
        title: 'The Half-Step Crush: Heavy Alt-Metal & Menace',
        body: 'Nothing sounds heavier, colder, or more hypnotically menacing than dropping a power chord down <strong>one single half-step</strong> back into the tonic. <strong>Phrygian</strong> replaces the normal whole-step tension with a razor-sharp <strong>♭2 → 1</strong> slide. It’s the DNA of heavy alt-metal, Deftones-style droptuned chugs, industrial tension, dark trap beats, and desert psychedelia.',
        audio: [
          {
            label: '♪ Heavy E Phrygian crush: E5 → F5 → E5 → F5',
            play: { kind: 'progression', chords: [[40, 47, 52], [41, 48, 53], [40, 47, 52], [41, 48, 53]] }
          },
          {
            label: '♪ E Phrygian scale (hear the lethal F♮ = ♭2)',
            play: { kind: 'scale', midis: [52, 53, 55, 57, 59, 60, 62, 64] }
          }
        ],
        tip: 'In guitar-friendly <strong>E Phrygian</strong>, there are <strong>no sharps or flats</strong> — just all white keys starting on E! That open low E string chugging against F (1st fret) is one of rock’s nastiest intervals.'
      },
      {
        title: 'The Single Mechanic: i ↔ ♭II (That Evil Half-Step)',
        body: 'Take Natural Minor and crush the 2nd degree down by one half-step:<br>• <strong>E Natural Minor</strong>: E – <strong>F♯</strong> – G – A – B – C – D<br>• <strong>E Phrygian</strong>: E – <strong>F♮</strong> – G – A – B – C – D<br><br>That single lowered note (<strong>♭2</strong>) flips the ii° chord into a massive, brutal <strong>♭II major chord (F or F5)</strong> sitting literally one fret above your home note. When <strong>F → E</strong> drops, it drags down like an anvil.',
        piano: { startMidi: 52, octaves: 1, highlights: [52, 53, 55, 59], rootMidi: 52 },
        audio: [
          {
            label: '♪ Just the Phrygian interval: E ↔ F (minor 2nd)',
            play: { kind: 'interval', midis: [52, 53] }
          },
          {
            label: '♪ Lush dark contrast: Em → Fmaj7 → Em',
            play: { kind: 'progression', chords: [[40, 52, 55, 59], [41, 52, 57, 60], [40, 52, 55, 59]] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Aeolian vs. Phrygian vs. Phrygian Dominant',
        body: 'Compare all three dark flavors on the exact same root <strong>E</strong>:<br>• <strong>Aeolian (Em)</strong>: smooth, sorrowful, classic minor.<br>• <strong>Phrygian (E–F)</strong>: crushing, claustrophobic, cold half-step grind.<br>• <strong>Phrygian Dominant (E–F–G♯)</strong>: raise the minor 3rd (G) to a major 3rd (<strong>G♯</strong>) and suddenly the riff turns fiery, dramatic, and cinematic (Spain, Middle Eastern modes, metal solos!).',
        audio: [
          {
            label: '♪ E Aeolian: Em → C → D → Em',
            play: { kind: 'progression', chords: [[40, 52, 55, 59], [48, 55, 60, 64], [50, 57, 62, 66], [40, 52, 55, 59]] }
          },
          {
            label: '♪ E Phrygian: Em → F → Em',
            play: { kind: 'progression', chords: [[40, 52, 55, 59], [41, 53, 57, 60], [40, 52, 55, 59]] }
          },
          {
            label: '♪ E Phrygian Dominant: E → F → E',
            play: { kind: 'progression', chords: [[40, 52, 56, 59], [41, 53, 57, 60], [40, 52, 56, 59]] }
          }
        ]
      },
      {
        title: 'Heavy Guitar, Bass & Vocal Writing Tips',
        body: '• <strong>Keep Chugs Lean:</strong> Heavy Phrygian riffs sound biggest with <strong>open 5ths (power chords)</strong> or single-note low bass/guitar ostinatos alternating between 1 and ♭2. Too many fuzzy 3rds down low turn the distortion into mush.<br>• <strong>Clean Ethereal Layer:</strong> Contrast the brutal low <strong>E ↔ F</strong> riff with a high, shimmering <strong>Fmaj7</strong> arpeggio or breathy vocal melody holding the <strong>E (natural 7 of Fmaj7)</strong> — instant Deftones / shoegaze-metal contrast.<br>• <strong>Watch the Bass:</strong> Remember that in <strong>♭II → i</strong>, the bass moves down a half-step (F → E), not down a 5th. Give that sub-bass room to breathe!',
        audio: [
          {
            label: '♪ Dark riff + airy pedal: E5 → Fmaj7/E',
            play: { kind: 'progression', chords: [[40, 47, 52], [40, 53, 57, 60, 64], [40, 47, 52]] }
          }
        ],
        tip: '<strong>Mixing note:</strong> Low <strong>♭2</strong> intervals (like E2 and F2 played simultaneously) beat violently in distortion. Alternate them in rhythm rather than strumming both notes together at the same time — unless you want pure industrial chaos.'
      },
      {
        title: 'Check 1: Blind ear check — Aeolian or Phrygian?',
        audio: [
          { label: '♪ Listen to this dark riff', play: { kind: 'progression', chords: [[40, 52, 55, 59], [41, 53, 57, 60], [40, 52, 55, 59]] } }
        ],
        quiz: {
          prompt: 'Listen carefully — which dark mode creates this crushing half-step pull?',
          options: [
            'Dorian (raised ♮6)',
            'Phrygian (lowered ♭2 half-step crush)',
            'Aeolian / Natural Minor (i → ♭VII)',
            'Lydian (raised ♯4)'
          ],
          answer: 1,
          explain: 'That cold, heavy drop down one half-step (F → E, ♭II → i) is the unmistakable signature of Phrygian.'
        }
      },
      {
        title: 'Check 2: Build the Heavy ♭II Chord in E Phrygian',
        pianoQuiz: {
          prompt: 'In <strong>E Phrygian</strong>, tap the three notes of the crushing <strong>♭II major chord (F major: F–A–C)</strong>.',
          target: [53, 57, 60],
          explain: 'F major (F–A–C) drops straight down a single half-step back into E minor / E5 — pure Phrygian weight.'
        }
      }
    ]
  },

  'rm-harm-min': {
    duration: '6 min',
    slides: [
      {
        title: 'Dark Gothic Drama & The Exotic Leap',
        body: 'Natural minor floats smoothly, almost wistfully. The moment you raise its <strong>7th note by a half-step</strong>, the mood snaps into sharp focus: dramatic, velvet-dark, slightly theatrical, and magnetic. That single note change creates <strong>Harmonic Minor</strong> — fueling classical requiems, neo-classical metal leads, gothic alt-rock, dramatic pop bridges, and cinematic film cues.',
        audio: [
          {
            label: '♪ A Harmonic Minor scale (hear G♯ magnet)',
            play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] }
          },
          {
            label: '♪ Gothic cadence: Am → Dm → E7 → Am',
            play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 65], [52, 56, 59, 62], [45, 57, 60, 64]] }
          }
        ],
        tip: 'Spell it carefully: in A minor, the raised 7th is <strong>G♯</strong> (never A♭), because it leans directly upward by a half-step into <strong>A</strong>.'
      },
      {
        title: 'Two Fireworks From One Note (V7 → i & The Aug 2nd)',
        body: 'Raising <strong>G → G♯</strong> in A minor (1–2–♭3–4–5–♭6–<strong>♮7</strong>) unleashes two signature sounds at once:<br>1. <strong>A Major V7 chord (E7: E–G♯–B–D)</strong> — turning minor’s sleepy Em chord into a ferocious magnet pulling home to Am.<br>2. <strong>The Augmented 2nd leap (F → G♯)</strong> — a wide <strong>3-semitone gap</strong> right between the ♭6 and raised ♮7 that instantly sounds hypnotic, ornate, and unmistakable.',
        piano: { startMidi: 57, octaves: 1, highlights: [57, 60, 64, 65, 68], rootMidi: 57 },
        audio: [
          {
            label: '♪ The signature gap: F → G♯ → A',
            play: { kind: 'scale', midis: [65, 68, 69, 68, 65] }
          },
          {
            label: '♪ E7 shell (E–G♯–D) → Am',
            play: { kind: 'progression', chords: [[52, 56, 62], [57, 60, 64]] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Natural Minor v7 vs. Harmonic Minor V7',
        body: 'Hear how one chromatic pitch (G → G♯) completely changes the gravity of a minor chorus. <strong>Em7 → Am</strong> feels resigned, circular, and indie-chill. <strong>E7 → Am</strong> feels fierce, decisive, and climactic.',
        audio: [
          {
            label: '♪ Natural Minor: Am → Dm → Em7 → Am',
            play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 65], [52, 55, 59, 62], [45, 57, 60, 64]] }
          },
          {
            label: '♪ Harmonic Minor: Am → Dm → E7 → Am',
            play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 65], [52, 56, 59, 62], [45, 57, 60, 64]] }
          }
        ]
      },
      {
        title: 'Modern Songwriting & Soloing Moves',
        body: '• <strong>The Drama Switch:</strong> Write your entire verse in relaxed <strong>Natural Minor</strong> (using ♭VII and v). Then, on the very last bar of the pre-chorus, drop a sudden <strong>V7 (E7)</strong> with the raised ♮7 to slam the door open into the chorus.<br>• <strong>Diminished Pass:</strong> Harmonic minor also hides a creepy <strong>vii°7</strong> chord on the raised 7th (<strong>G♯°7</strong> = G♯–B–D–F), which resolves cleanly upward to Am for instant noir tension.<br>• <strong>Vocal & Lead Tip:</strong> Don’t overuse the <strong>F ↔ G♯</strong> leap on every beat unless you want a consciously theatrical/exotic hook — save it as a sharp dramatic highlight.',
        audio: [
          {
            label: '♪ Noir climb: F → G♯°7 → Am',
            play: { kind: 'progression', chords: [[53, 57, 60], [56, 59, 62, 65], [57, 60, 64]] }
          }
        ],
        tip: '<strong>Common trap:</strong> Remember to adjust your melody when <strong>V7</strong> hits! Singing a natural minor <strong>G♮</strong> against an <strong>E7 (G♯)</strong> chord creates a raw minor-9th/major-7th scrape — great if intentional, brutal if accidental.'
      },
      {
        title: 'Check 1: Blind ear check — Natural or Harmonic Minor?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[45, 57, 60, 64], [50, 57, 62, 65], [52, 56, 59, 62], [45, 57, 60, 64]] } }
        ],
        quiz: {
          prompt: 'Did the turnaround before Am use <strong>Natural Minor (Em7)</strong> or <strong>Harmonic Minor (E7 with raised G♯)</strong>?',
          options: [
            'Natural Minor (Em7 → Am)',
            'Harmonic Minor (E7 with raised G♯ → Am)',
            'Phrygian (F → Em)',
            'Dorian (D7 → Am)'
          ],
          answer: 1,
          explain: 'That sharp, magnetic pull into Am comes from E7 — the raised G♯ leading tone of A Harmonic Minor.'
        }
      },
      {
        title: 'Check 2: Build the Dominant V7 in A Minor',
        pianoQuiz: {
          prompt: 'In A Harmonic Minor, tap the 4 notes of the magnetic <strong>V7 chord (E7: E–G♯–B–D)</strong>.',
          target: [52, 56, 59, 62],
          explain: 'Raising G to G♯ turns Em into E7 (E–G♯–B–D), creating the intense G♯→A leading-tone pull back home to Am.'
        }
      }
    ]
  },

  'rm-modal-int': {
    duration: '6 min',
    slides: [
      {
        title: 'Cloud Shadows Over a Bright Sky',
        body: 'You don’t have to stay locked inside one key’s seven chords. <strong>Modal interchange</strong> (mode mixture) lets you reach across the hall into the <strong>parallel minor</strong> — same root, darker paint — and steal one aching chord for a single bar. Drop a minor <strong>iv (Fm)</strong> into bright C major and the whole room sighs. Drop <strong>♭VI → ♭VII → I (A♭ → B♭ → C)</strong> and suddenly the chorus lifts like stadium fireworks.',
        audio: [
          {
            label: '♪ Heartache sigh: C → F → Fm → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ Heroic lift: C → A♭ → B♭ → C (♭VI–♭VII–I)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true }
          }
        ],
        tip: 'The rule is dead simple: keep your <strong>home root</strong> the same (C major borrows from C minor: <strong>E♭, A♭, B♭</strong>). Your ear instantly feels the color shift without getting lost.'
      },
      {
        title: 'The Single Mechanic: Lowering the 6th (A → A♭)',
        body: 'Almost every heartbreaking borrowed chord in pop, shoegaze, indie, and film relies on <strong>one descending chromatic sigh</strong>: lowering scale degree <strong>6 → ♭6</strong> (in C major: <strong>A → A♭</strong>).<br>• Borrow <strong>iv (Fm)</strong>: <strong>A → A♭ → G</strong> melts straight into the 5th of C.<br>• Borrow <strong>♭VI (A♭)</strong>: grand, sweeping tragedy.<br>• Borrow <strong>♭VII (B♭)</strong>: soaring, defiant resolution.<br>• Pair them: <strong>♭VI → ♭VII → I</strong> (the classic cinematic “level-up” cadence).',
        piano: { startMidi: 48, octaves: 2, highlights: [53, 56, 60, 62], rootMidi: 53, preferFlats: true },
        audio: [
          {
            label: '♪ Upper voice sigh: A → A♭ → G',
            play: { kind: 'scale', midis: [69, 68, 67], preferFlats: true }
          },
          {
            label: '♪ Velvet minor-6 borrow: Fm6 → Cmaj7',
            play: { kind: 'progression', chords: [[53, 56, 60, 62], [48, 59, 64, 67]], preferFlats: true }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Diatonic vs. Borrowed Chords',
        body: 'Compare pure C major against the exact same bars tinted with parallel minor chords. Notice how the bass barely changes, yet the emotional temperature plunges from sunny to bittersweet cinema.',
        audio: [
          {
            label: '♪ Diatonic: C → F → G → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Borrowed iv: C → Fm → G → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 56, 60, 65], [55, 59, 62, 67], [48, 60, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ Backdoor sneak: Fm7 → B♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[53, 56, 60, 63], [58, 62, 65, 68], [48, 59, 64, 67]], preferFlats: true }
          }
        ]
      },
      {
        title: 'Where Modern Writers Use Modal Interchange',
        body: '• <strong>IV → iv → I</strong>: Radiohead (“Creep”), Oasis, Elliott Smith, and endless indie ballads use this gut-punch resolve at the peak of a chorus.<br>• <strong>♭VI → ♭VII → I</strong>: The universal heroic/widescreen lift — huge in post-rock, alt-rock, video-game scores, and cinematic finales.<br>• <strong>Bonus — Picardy Lift:</strong> Writing in a dark minor key? Borrow the bright <strong>major I</strong> chord on the very final bar to break the clouds wide open.',
        audio: [
          {
            label: '♪ In G major: G → E♭ → F → G',
            play: { kind: 'progression', chords: [[55, 59, 62, 67], [51, 55, 58, 63], [53, 57, 60, 65], [55, 59, 62, 67]], preferFlats: true }
          }
        ],
        tip: '<strong>Vocal / melody pitfall:</strong> When your track drops onto a borrowed <strong>iv (Fm)</strong> in C major, bend or move your vocal note from <strong>A♮ down to A♭</strong>! Leaving an A♮ hanging against A♭ creates an unintended harsh clash.'
      },
      {
        title: 'Check 1: Blind ear check — Diatonic or borrowed?',
        audio: [
          { label: '♪ Listen to this 4-chord progression', play: { kind: 'progression', chords: [[48, 60, 64, 67], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Listen carefully — which progression did you just hear?',
          options: [
            'ii → V → I (Dm → G7 → C)',
            'Borrowed lift: ♭VI → ♭VII → I (A♭ → B♭ → C)',
            'Diatonic circle: Em → Am → C',
            'Plain F → G → C'
          ],
          answer: 1,
          explain: 'Those dramatic whole-step climbs back into C major are A♭ (♭VI) and B♭ (♭VII), borrowed directly from parallel C minor.'
        }
      },
      {
        title: 'Check 2: Build the Heartache Borrow (Minor iv)',
        pianoQuiz: {
          prompt: 'In C major, tap the 3 notes of the borrowed minor <strong>iv chord (Fm: F–A♭–C)</strong>.',
          target: [53, 56, 60],
          preferFlats: true,
          explain: 'Lowering A to A♭ turns bright F major into bittersweet Fm (F–A♭–C), creating the classic sighing descent into G.'
        }
      }
    ]
  },

  'rm-chrom-mediant': {
    duration: '6 min',
    slides: [
      {
        title: 'Otherworldly Portals: Non-Diatonic Shifts',
        body: 'Normal chords share a scale and move predictably like hallways in one house. <strong>Chromatic mediants</strong> knock out the wall and teleport you into another dimension. Jump between two chords of the <strong>same quality</strong> (both major, or both minor) whose roots are a <strong>3rd apart</strong> (3 or 4 semitones) — like <strong>C → E♭</strong>, <strong>E → G</strong>, or <strong>Am → C♯m</strong>. One note stays glued in place while the other two twist in neon light. That’s the unmistakable spine-tingling drift of Deftones, shoegaze, alt-metal, Radiohead, and sci-fi scores.',
        audio: [
          {
            label: '♪ Major → Major m3 up: C → E♭ → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ Minor → Minor M3 up: Am → C♯m → Am',
            play: { kind: 'progression', chords: [[45, 57, 60, 64], [49, 56, 61, 64], [45, 57, 60, 64]] }
          },
          {
            label: '♪ Heavy shoegaze shift: E → G → E',
            play: { kind: 'progression', chords: [[40, 52, 56, 59], [43, 55, 59, 62], [40, 52, 56, 59]] }
          }
        ],
        tip: 'Why doesn’t a chromatic mediant sound broken? Because of its <strong>one-note anchor (common tone)</strong>! Your ear clings to that shared pitch like a tether while the harmony shifts sideways.'
      },
      {
        title: 'The Single Mechanic: One Common Tone, Two Chromatic Slides',
        body: 'Watch what happens inside <strong>C → E♭</strong>:<br>• <strong>C major</strong> = C – E – <strong>G</strong><br>• <strong>E♭ major</strong> = E♭ – <strong>G</strong> – B♭<br>The note <strong>G stays frozen</strong> while C slides down to B♭ and E bends down to E♭!<br><br>Now check <strong>Am → C♯m</strong>:<br>• <strong>Am</strong> = A – C – <strong>E</strong><br>• <strong>C♯m</strong> = C♯ – <strong>E</strong> – G♯<br>The note <strong>E stays frozen</strong> while the rest shifts into eerie, hypnotic darkness. Same exact trick, zero shared key signature.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 52, 55, 51, 58, 63], rootMidi: 55, preferFlats: true },
        audio: [
          {
            label: '♪ C → E♭ (listen for frozen G holding steady)',
            play: { kind: 'progression', chords: [[60, 64, 67], [58, 63, 67], [60, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ Am → C♯m (listen for frozen E holding steady)',
            play: { kind: 'progression', chords: [[57, 60, 64], [56, 61, 64], [57, 60, 64]] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Diatonic 3rd vs. Chromatic Mediant',
        body: 'Normal diatonic 3rds (<strong>C → Em</strong>) share <strong>two</strong> notes and feel gentle, familiar, and polite. Chromatic mediants (<strong>C → E♭</strong> or <strong>C → E</strong>) share only <strong>one</strong> note and flip the entire color palette — like stepping through a fog machine.',
        audio: [
          {
            label: '♪ Diatonic 3rd: C → Em → C (2 shared notes)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 64, 67], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Chromatic mediant (darker): C → E♭ → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ Chromatic mediant (blinding bright): C → E → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 56, 59, 64], [48, 60, 64, 67]] }
          }
        ]
      },
      {
        title: 'How to Write & Mix Chromatic Mediants Smoothly',
        body: '• <strong>Sustain the Anchor:</strong> Hold the single shared note in a dreamy vocal, synth pad, or delay tail right across the chord change. That glues both chords together effortlessly.<br>• <strong>Add 7ths or Maj7s:</strong> Turn <strong>C → E♭</strong> into <strong>Cmaj7 → E♭maj7</strong> or <strong>E → G</strong> into <strong>Emaj7 → Gmaj7</strong> for huge widescreen shoegaze bloom.<br>• <strong>Double-Dark Metal Shift:</strong> Alternate <strong>E5 → G5</strong> or <strong>Am → Fm → C♯m</strong> for menacing, hypnotic riffs that never settle into a normal radio key.',
        audio: [
          {
            label: '♪ Lush shoegaze bloom: Emaj7 → Gmaj7 → Emaj7',
            play: { kind: 'progression', chords: [[40, 51, 56, 59, 64], [43, 54, 59, 62, 67], [40, 51, 56, 59, 64]] }
          }
        ],
        tip: '<strong>Vocal pitfall:</strong> Because the scale shifts under your feet, don’t keep noodling on old key notes without checking! Lock onto the <strong>shared common tone</strong> first, then step cleanly into the new chord’s 3rd.'
      },
      {
        title: 'Check 1: Blind ear check — Diatonic 3rd or Chromatic Mediant?',
        audio: [
          { label: '♪ Listen to this two-chord shift', play: { kind: 'progression', chords: [[48, 60, 64, 67], [51, 58, 63, 67], [48, 60, 64, 67]], preferFlats: true } }
        ],
        quiz: {
          prompt: 'Listen carefully — what kind of chord shift did you just hear?',
          options: [
            'Diatonic 3rd (C → Em, shares 2 notes)',
            'Chromatic mediant (C → E♭, shares only G)',
            'Plagal cadence (F → C)',
            'Authentic cadence (G → C)'
          ],
          answer: 1,
          explain: 'That sudden neon portal shift is a chromatic mediant: C major (C–E–G) and E♭ major (E♭–G–B♭) share only G while the other voices bend.'
        }
      },
      {
        title: 'Check 2: Build the Eerie Chromatic Mediant (C♯m)',
        pianoQuiz: {
          prompt: 'Starting from <strong>Am (A–C–E)</strong>, tap the three notes of its dark chromatic mediant a major 3rd up: <strong>C♯m (C♯–E–G♯)</strong>.',
          target: [61, 64, 68],
          explain: 'C♯m (C♯–E–G♯) keeps E locked in place while twisting A and C into stark, hypnotic darkness.'
        }
      }
    ]
  },

  'rm-sec-dom': {
    duration: '6 min',
    slides: [
      {
        title: 'Stealing Gravity: Aiming a V7 Anywhere',
        body: 'In a normal major key, only <strong>V7</strong> has that urgent tritone pull toward home. A <strong>secondary dominant</strong> steals that exact slingshot and points it at <em>any</em> other chord in the key — giving indie choruses, alt-rock bridges, and emotional pop pre-choruses a sudden chromatic rush forward. In C major, turn <strong>Dm into D7 (V/V)</strong> to launch into G, <strong>Em into E7 (V/vi)</strong> to slam into Am, or <strong>C into C7 (V/IV)</strong> to bloom into F.',
        audio: [
          {
            label: '♪ V/V lift: C → D7 → G → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67], [48, 60, 64, 67]] }
          },
          {
            label: '♪ V/vi lunge: C → E7 → Am → F',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [53, 60, 65, 69]] }
          }
        ],
        tip: 'Instant formula in any key: pick any major or minor chord you want to hit harder, go up a <strong>Perfect 5th</strong> (7 semitones), and drop a <strong>major or dominant 7th chord</strong> right before it.'
      },
      {
        title: 'The Single Mechanic: The Temporary Leading Tone',
        body: 'Every secondary dominant works by planting a <strong>chromatic major 3rd</strong> just one half-step below its target’s root:<br>• <strong>E7 (V/vi) → Am</strong>: <strong>G♯</strong> rises ½ step to <strong>A</strong> while <strong>D</strong> relaxes ½ step down to <strong>C</strong>.<br>• <strong>D7 (V/V) → G</strong>: <strong>F♯</strong> rises ½ step to <strong>G</strong> while <strong>C</strong> drops ½ step to <strong>B</strong>.<br>• <strong>C7 (V/IV) → F</strong>: <strong>B♭</strong> drops ½ step to <strong>A</strong> while <strong>E</strong> climbs ½ step to <strong>F</strong>.<br>It’s the same inward/outward half-step squeeze every time.',
        piano: { startMidi: 52, octaves: 1, highlights: [52, 56, 59, 62], rootMidi: 52 },
        audio: [
          {
            label: '♪ E7 tritone (G♯–D) snapping into Am (A–C)',
            play: { kind: 'progression', chords: [[56, 62], [57, 60]] }
          },
          {
            label: '♪ D7 (F♯–C) snapping into G (G–B)',
            play: { kind: 'progression', chords: [[54, 60], [55, 59]] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Diatonic vs. Chromatic Push',
        body: 'Listen to how replacing a mellow minor chord with its dominant twin injects sudden forward velocity into the same exact progression — turning polite motion into a dramatic gut-punch arrival.',
        audio: [
          {
            label: '♪ Diatonic: C → Em → Am → F',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 55, 59, 64], [45, 57, 60, 64], [53, 57, 60, 65]] }
          },
          {
            label: '♪ With V/vi: C → E7 → Am → F',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 56, 59, 62], [45, 57, 60, 64], [53, 57, 60, 65]] }
          },
          {
            label: '♪ Gospel / indie lift: C → C7 → F → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 58, 64, 67], [53, 57, 60, 65], [48, 60, 64, 67]], preferFlats: true }
          }
        ]
      },
      {
        title: 'Modern Tricks: Deceptive Hits & Chains',
        body: '• <strong>V/IV → IV → iv → I:</strong> One of the most emotional chorus arcs in modern songwriting (<strong>C → C7 → F → Fm → C</strong>).<br>• <strong>Chain of Fifths:</strong> Stack dominants back to back for unstoppable momentum: <strong>E7 → A7 → D7 → G7 → C</strong>.<br>• <strong>Deceptive Surprise:</strong> Aim <strong>E7 (V/vi)</strong> at Am — then drop into <strong>Fmaj7</strong> instead! Your listener gets both the spicy chromatic lift and a sudden dreamy twist.',
        audio: [
          {
            label: '♪ Emotional arc: C → C7 → F → Fm → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 58, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true }
          }
        ],
        tip: '<strong>Vocal / synth pitfall:</strong> Notice that the chromatic note (like <strong>G♯</strong> in E7 or <strong>F♯</strong> in D7) is the whole point of the chord! Hold it confidently — don’t clash it against the old natural note (G♮ or F♮) in the same octave.'
      },
      {
        title: 'Check 1: Blind ear check — Spot the chromatic lift',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Which chord right before G gave this progression its chromatic lift?',
          options: [
            'Diatonic Dm (ii)',
            'Secondary dominant D7 (V/V)',
            'Borrowed Fm (iv)',
            'Diminished C♯°7'
          ],
          answer: 1,
          explain: 'D7 (V/V) introduces F♯ right beneath G, slingshotting straight into the V chord before coming home to C.'
        }
      },
      {
        title: 'Check 2: Build V/V on the Keyboard',
        pianoQuiz: {
          prompt: 'In C major, build the secondary dominant <strong>D7 (V/V)</strong> that slingshots into G: <strong>D–F♯–A–C</strong>.',
          target: [62, 66, 69, 72],
          explain: 'D7 introduces F♯, forming the F♯–C tritone that snaps straight into G major (G–B).'
        }
      }
    ]
  },

  'rm-extensions': {
    duration: '6 min',
    slides: [
      {
        title: 'Wide, Airy Producer Voicings (No Low-End Mud)',
        body: 'Stacking 9ths, 11ths, and 13ths tight together in one hand sounds like a muddy fist. <strong>Space is what makes extensions glow.</strong> Spread the root low, open up the middle, and let the 9th, 11th, or 13th float on top — that’s how neo-soul keys, shoegaze guitars, lo-fi synths, and cinematic strings sound massive without choking the mix.',
        audio: [
          {
            label: '♪ Muddy close cluster vs. open Cmaj9 spread',
            play: { kind: 'progression', chords: [[48, 52, 55, 59, 62], [48, 55, 59, 64, 74]] }
          },
          {
            label: '♪ Airy Dm11 (stacked modern gloss)',
            play: { kind: 'chord', midis: [50, 57, 60, 65, 67] }
          }
        ],
        tip: 'Producer rule of thumb: keep <strong>only roots and 5ths</strong> below C3 (MIDI 48). Push 3rds, 7ths, 9ths, and 11ths up into the clear midrange and shimmer zone.'
      },
      {
        title: 'The Single Mechanic: Upper Extensions Are Just 2, 4, and 6',
        body: 'Don’t let big jazz numbers intimidate you — extensions simply repeat scale degrees one octave higher:<br>• <strong>9th = 2nd</strong> (warm, glossy shimmer — <strong>Cmaj9</strong> adds D, <strong>Am9</strong> adds B)<br>• <strong>11th = 4th</strong> (suspended, open air — incredible on minor chords like <strong>Dm11</strong>)<br>• <strong>13th = 6th</strong> (rich, golden sunset — silky on dominant or major chords like <strong>G13</strong>)<br><br><strong>Cheat code:</strong> To save hands and clean up your mix, you can almost always <strong>drop the 5th</strong>! The root, 3rd, and 7th already tell the whole story.',
        piano: { startMidi: 48, octaves: 3, highlights: [48, 59, 64, 67, 74], rootMidi: 48 },
        audio: [
          {
            label: '♪ Cmaj9 spread (C – B – E – G – D)',
            play: { kind: 'chord', midis: [48, 59, 64, 67, 74] }
          },
          {
            label: '♪ G13 open dominant (G – F – B – E)',
            play: { kind: 'chord', midis: [43, 53, 59, 64] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Plain Triads vs. Extended Spreads',
        body: 'Hear the exact same progression — <strong>Dm → G → C</strong> — bloom from bare-bones campfire chords into wide-screen neo-soul / dream-pop texture simply by opening the voicing and crowning each chord with a 9th, 11th, or 13th.',
        audio: [
          {
            label: '♪ Basic triads: Dm → G → C',
            play: { kind: 'progression', chords: [[50, 53, 57], [55, 59, 62], [48, 52, 55]] }
          },
          {
            label: '♪ Extended spreads: Dm11 → G13 → Cmaj9',
            play: { kind: 'progression', chords: [[50, 60, 65, 67, 69], [43, 53, 59, 64, 69], [48, 59, 64, 67, 74]] }
          }
        ]
      },
      {
        title: 'Arrangement & Mixing Rules That Actually Matter',
        body: '• <strong>Rootless Keys With a Bassist:</strong> If a bass guitar or sub-synth is already playing <strong>C</strong>, don’t double it in your left hand! Play just <strong>E–G–B–D</strong> (which is actually an Em7 chord!) — your ear fuses the two into a spotless, stereo-wide <strong>Cmaj9</strong>.<br>• <strong>Watch the Avoid Note:</strong> A natural 11th (F) over a plain <em>major</em> chord rubs harshly against its major 3rd (E). Use <strong>11ths freely on minor chords</strong> (Dm11), or raise it to <strong>♯11</strong> on major chords (Cmaj7♯11).<br>• <strong>Upper Structures:</strong> Build a quick triad from the 5th of a chord on top of its root/7th (like G major over C–B) for instant film-score depth.',
        audio: [
          {
            label: '♪ Dreamy spread loop: Fmaj9 → Am11 → G6/9',
            play: { kind: 'progression', chords: [[41, 52, 57, 60, 67], [45, 55, 60, 62, 67], [43, 52, 59, 62, 69]] }
          }
        ],
        tip: '<strong>Quick producer check:</strong> If a big synth pad sounds cloudy in your mix, mute the lowest chord note — or move the 3rd up one octave. Instant clarity without even touching EQ.'
      },
      {
        title: 'Check 1: Decode Upper Extensions Quickly',
        quiz: {
          prompt: 'Which simple scale degree is the <strong>9th</strong> of any chord, just shifted up an octave?',
          options: [
            'The 2nd',
            'The 4th',
            'The 5th',
            'The 7th'
          ],
          answer: 0,
          explain: 'Counting past the octave (8), the 9th is the 2nd (e.g., D inside Cmaj9), the 11th is the 4th, and the 13th is the 6th.'
        }
      },
      {
        title: 'Check 2: Voice the Upper Glow of Cmaj9',
        pianoQuiz: {
          prompt: 'Imagine a bass synth is already holding a low <strong>C</strong>. Play the clean 4-note upper voicing that turns it into <strong>Cmaj9</strong>: <strong>E–G–B–D</strong>.',
          target: [64, 67, 71, 74],
          explain: 'E–G–B–D over a bass C gives you 3–5–7–9 — effortless neo-soul and dream-pop gloss with zero mud.'
        }
      }
    ]
  },

  'rm-tritone-sub': {
    duration: '6 min',
    slides: [
      {
        title: 'The Silk-Smooth Chromatic Bass Slide',
        body: 'Hear how a plain <strong>Dm7 → G7 → Cmaj7</strong> drops cleanly home — now listen when you swap out G7 for <strong>D♭7</strong>: <strong>Dm7 → D♭7 → Cmaj7</strong>. The bass glides smoothly down by half-steps (<strong>D → D♭ → C</strong>) while the chord colors melt straight into home. It’s the slickest velvet turn in lo-fi, R&amp;B, neo-soul, indie pop, and moody film cues.',
        audio: [
          {
            label: '♪ Standard turnaround: Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [55, 59, 62, 65], [48, 59, 64, 67]] }
          },
          {
            label: '♪ Tritone sub slide: Dm7 → D♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], preferFlats: true }
          }
        ],
        tip: 'Rule of thumb: <em>any</em> dominant 7th chord can be replaced by the dominant 7th exactly <strong>6 semitones (a tritone)</strong> away.'
      },
      {
        title: 'The Single Mechanic: Shared Tritone, Swapped Jobs',
        body: 'Why does a chord built on the “wrong” root (<strong>D♭7</strong>) still pull straight into <strong>C</strong>? Look at the two guide tones (3rd and 7th) inside both chords:<br>• <strong>G7</strong> = G – <strong>B (3rd)</strong> – D – <strong>F (7th)</strong><br>• <strong>D♭7</strong> = D♭ – <strong>F (3rd)</strong> – A♭ – <strong>C♭/B (7th)</strong><br><br>They share the <strong>exact same tritone (B and F)</strong>! When resolving to Cmaj7, both voices slide smoothly by a single half-step: <strong>F → E</strong> and <strong>B → C</strong> (or hold B as the dreamy maj7 of Cmaj7!).',
        piano: { startMidi: 49, octaves: 2, highlights: [49, 59, 65, 68], rootMidi: 49, preferFlats: true },
        audio: [
          {
            label: '♪ Shared guide-tone tritone: B–F',
            play: { kind: 'interval', midis: [59, 65] }
          },
          {
            label: '♪ Guide tones only: D♭7 (F–C♭) → Cmaj7 (E–B)',
            play: { kind: 'progression', chords: [[59, 65], [59, 64]], preferFlats: true }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Root Leaps vs. Half-Step Glides',
        body: 'Compare the bouncy, classic leap of a 5th (<strong>D → G → C</strong>) against the hypnotic, gravity-sliding chromatic bass of tritone substitution (<strong>D → D♭ → C</strong>). You can even chain them back to back!',
        audio: [
          {
            label: '♪ Classic 5th leap: Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [55, 59, 62, 65], [48, 59, 64, 67]] }
          },
          {
            label: '♪ Chromatic glide: Dm7 → D♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], preferFlats: true }
          },
          {
            label: '♪ Full chromatic chain: Em7 → E♭7 → Dm7 → D♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[52, 62, 67, 71], [51, 61, 67, 70], [50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]], preferFlats: true }
          }
        ]
      },
      {
        title: 'Modern Lo-Fi, R&B & Alt-Pop Uses',
        body: '• <strong>Keep Your Right Hand Still:</strong> In <strong>Dm7 → D♭7 → Cmaj7</strong>, barely move your upper voicing! Let the <strong>D♭7’s</strong> top notes stay smooth while the bass drops by half-steps — instant pro keyboardist touch.<br>• <strong>Add 9 or ♯11 Spice:</strong> Turning <strong>D♭7</strong> into <strong>D♭9</strong> or <strong>D♭7♯11</strong> matches the diatonic notes of C major (G and E♭/D♯) even more luxuriously.<br>• <strong>Sub Any Secondary Dominant:</strong> Instead of <strong>A7 → Dm7</strong>, try <strong>E♭7 → Dm7</strong>! Anytime your bass wants to melt down by one fret into a chord, a tritone sub works.',
        audio: [
          {
            label: '♪ Subbing V/ii: Cmaj7 → E♭7 → Dm9 → D♭9 → Cmaj9',
            play: { kind: 'progression', chords: [[48, 59, 64, 67], [51, 58, 61, 67], [50, 53, 57, 60, 64], [49, 59, 63, 65], [48, 59, 62, 64, 67]], preferFlats: true }
          }
        ],
        tip: '<strong>Mixing & bass pitfall:</strong> A tritone sub’s whole magic lives in the <strong>bass line dropping by half-steps</strong> (D → D♭ → C). Don’t bury the D♭ root behind noisy chords — give it a clear bass note!'
      },
      {
        title: 'Check 1: Blind ear check — Follow the bass line',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Listen to the bass line moving into Cmaj7. How did it move?',
          options: [
            'Dropped a 5th (G → C)',
            'Slid down a half-step (D♭ → C, tritone sub)',
            'Climbed a whole step (B♭ → C)',
            'Stayed on a pedal note'
          ],
          answer: 1,
          explain: 'D♭7 replaces G7 (a tritone away) so the bass glides chromatically down by half-steps: D → D♭ → C.'
        }
      },
      {
        title: 'Check 2: Build the Tritone Sub (D♭7)',
        pianoQuiz: {
          prompt: 'Build <strong>D♭7</strong> (the tritone substitute for G7) using its root, 3rd, 5th, and ♭7: <strong>D♭–F–A♭–C♭(B)</strong>.',
          target: [61, 65, 68, 71],
          preferFlats: true,
          explain: 'D♭7 (D♭–F–A♭–C♭) drops straight down a half-step into Cmaj7 while keeping the F–B tritone seamlessly linked.'
        }
      }
    ]
  },

  'rm-modulation': {
    duration: '6 min',
    slides: [
      {
        title: 'Opening a Brand-New Room Mid-Song',
        body: 'Changing keys mid-song (<strong>modulation</strong>) isn’t just for cheesy 80s ballads. Modern producers, film scorers, and alt-rock bands use key changes to make a bridge feel like stepping out of a tunnel into open sunlight — or dropping the floor out underneath the verse. The three smoothest doors: the <strong>pivot chord</strong>, the <strong>common-tone warp</strong>, and the <strong>sudden half-step lift</strong>.',
        audio: [
          {
            label: '♪ Pivot modulation (C → G): C → Am → D7 → G',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67]] }
          },
          {
            label: '♪ Dramatic half-step lift (C → D♭): C → D♭',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 65, 68]], preferFlats: true }
          }
        ],
        tip: 'A key change only feels official once the new key lands on its own <strong>home chord</strong> clearly — usually backed by a V7 or strong bass arrival.'
      },
      {
        title: 'Three Key-Change Doors Explained',
        body: '1. <strong>Pivot Chord (Smoothest):</strong> Pick one chord that exists in <em>both</em> keys. Going <strong>C → G major</strong>, <strong>Am</strong> is <strong>vi</strong> in C and <strong>ii</strong> in G. Step onto Am, follow it with <strong>D7 (V in G)</strong>, and suddenly you’re living in G.<br>2. <strong>Common-Tone Shift (Dreamiest):</strong> Hold one single ringing pitch (like <strong>G</strong>) while every chord beneath it morphs from <strong>C major</strong> into <strong>E♭ major</strong> — instant movie-trailer awe.<br>3. <strong>Direct / Half-Step Lift (Highest Energy):</strong> Zero prep — jump the entire chorus straight up <strong>1 semitone</strong> (C → D♭) or <strong>2 semitones</strong> (C → D) for raw goosebumps.',
        piano: { startMidi: 45, octaves: 2, highlights: [45, 57, 60, 64, 50, 54, 60, 69], rootMidi: 55 },
        audio: [
          {
            label: '♪ Common-tone warp (hold G): C → E♭ → A♭ → E♭',
            play: { kind: 'progression', chords: [[48, 55, 64, 67], [51, 58, 63, 67], [44, 56, 60, 67], [51, 58, 63, 67]], preferFlats: true }
          },
          {
            label: '♪ Direct whole-step lift: C → D',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 62, 66, 69]] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Seamless Pivot vs. Electric Jump',
        body: 'Notice how the exact same destination feels completely different depending on the doorway you choose. A <strong>pivot chord</strong> sneaks you into the new key before your listener even realizes it; a <strong>direct lift</strong> slams open the sunroof.',
        audio: [
          {
            label: '♪ Sneaky pivot (C → G): C → Em → D7 → G',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67]] }
          },
          {
            label: '♪ Sudden electric jump (C → E♭): C → G → E♭',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [55, 59, 62, 67], [51, 58, 63, 67]], preferFlats: true }
          }
        ]
      },
      {
        title: 'Songwriting & Production Moves',
        body: '• <strong>Bridge Escape Hatch:</strong> Use a pivot chord heading into a bridge so the harmony feels genuinely fresh, then drop a <strong>V7 of your original key</strong> at the end of the bridge to snap right back home.<br>• <strong>Vocal Energy Check:</strong> Moving up a half-step or whole step pushes your singer’s tone slightly brighter and more strained — huge for final-chorus emotion, just check your top note doesn’t blow out their range.<br>• <strong>Common-Tone Pad:</strong> Let a shimmering synth or guitar sustain the shared note across the exact barline of the modulation to erase any seam.',
        audio: [
          {
            label: '♪ Bridge-and-return: C → Am → D7 → G → G7 → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67], [55, 59, 62, 65], [48, 60, 64, 67]] }
          }
        ],
        tip: '<strong>Mixing pitfall:</strong> A sudden key change works best when the <strong>arrangement changes with it</strong> — pull instruments back for one bar, add a drum fill, or widen the guitars on beat 1 of the new key.'
      },
      {
        title: 'Check 1: How a Pivot Chord Works',
        quiz: {
          prompt: 'When modulating smoothly from <strong>C major</strong> to <strong>G major</strong>, why is <strong>Am</strong> an ideal pivot chord?',
          options: [
            'Because it shares no notes with either key',
            'Because it belongs to both keys (vi in C major, ii in G major)',
            'Because it is a tritone away from C',
            'Because it forces a sudden half-step jump'
          ],
          answer: 1,
          explain: 'Am lives naturally inside both C major (vi) and G major (ii), allowing your ear to cross over smoothly into D7 → G.'
        }
      },
      {
        title: 'Check 2: Build the New Key’s Arrival V7',
        pianoQuiz: {
          prompt: 'You just pivoted on <strong>Am</strong> heading from C major into <strong>G major</strong>. Tap the 4 notes of the chord that locks in G major: <strong>D7 (D–F♯–A–C)</strong>.',
          target: [62, 66, 69, 72],
          explain: 'D7 brings in F♯ — the leading tone of G major — making the new home base feel totally official.'
        }
      }
    ]
  },

  'rm-out-of-key': {
    duration: '5 min',
    slides: [
      {
        title: 'Out-of-key notes aren’t random — they do three jobs',
        body: 'The moment a chord steps outside your home key, your ears perk up. Almost every out-of-key moment in modern music does one of three exact jobs:<br>• <strong>Borrow (Modal Interchange):</strong> Tints the sky for a beat without leaving home.<br>• <strong>Aim (Secondary Dominant, V/x):</strong> Fires a slingshot into one target chord.<br>• <strong>Modulate:</strong> Packs up and moves you into a brand-new house.',
        audio: [
          { label: '♪ Hear V/vi aiming briefly at Am', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'The 3-way diagnostic',
        body: 'Ask yourself: <em>“Where did gravity go?”</em><br>• <strong>Borrowing (Modal Interchange):</strong> Steals from parallel minor (<strong>C → F → Fm → C</strong>). Home never moves; gravity stays squarely on C.<br>• <strong>Secondary Dominant (V/x):</strong> Drops a temporary dominant 7th a 5th above a target (<strong>C → E7 → Am → G → C</strong>). Brief chromatic pull, then straight back to C.<br>• <strong>Modulation:</strong> Establishes a <em>new</em> tonal center with its own cadence (<strong>C → Am → D7 → G → Em → D7 → G</strong>). Old home is left behind.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 52, 56, 62, 68], rootMidi: 48 }
      },
      {
        title: 'A/B/C Ear Contrast: All three in C major',
        body: 'Hear all three side by side starting from the exact same C major home chord. Notice which one sighs, which one lunges, and which one truly relocates.',
        audio: [
          { label: '♪ A: Borrowing (C → F → Fm → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]], preferFlats: true } },
          { label: '♪ B: Secondary Dominant V/vi (C → E7 → Am → G → C)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } },
          { label: '♪ C: True Modulation (C → G)', play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [50, 54, 60, 69], [55, 59, 62, 67], [52, 59, 64, 67], [50, 54, 60, 69], [55, 59, 62, 67]] } }
        ]
      },
      {
        title: 'Songwriter’s decision rule',
        body: 'When arranging a bridge, pre-chorus, or final drop:<br>• Want bittersweet ache <em>without</em> leaving the verse groove? <strong>Borrow</strong> (IV → iv → I).<br>• Want a punchy surge into the next chord? <strong>Aim a secondary dominant</strong> (V/vi or V/IV).<br>• Want the final chorus to feel like a brand-new chapter? <strong>Modulate</strong> and confirm the new key with its own V7 → I.',
        tip: '<strong>Quick ear test:</strong> If the original tonic still feels like home two bars later, you didn’t modulate — you either borrowed a shadow or fired a temporary V/x.'
      },
      {
        title: 'Check 1: Blind ear check — Which out-of-key move?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 67], [48, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Listen to this progression in C major — which out-of-key move did you just hear?',
          options: [
            'Modal interchange (borrowed minor chord)',
            'Secondary dominant (V/vi aiming at Am)',
            'True modulation to a new key',
            'Diatonic 4-chord loop'
          ],
          answer: 1,
          explain: 'E7 (V/vi) drops a brief chromatic G♯ pull into Am, then G returns straight home to C major.'
        }
      },
      {
        title: 'Check 2: Build V/IV in C major',
        pianoQuiz: {
          prompt: 'In C major, build the secondary dominant <strong>V/IV (C7)</strong> that slingshots straight into F: <strong>C – E – G – B♭</strong>.',
          target: [60, 64, 67, 70],
          preferFlats: true,
          explain: 'Adding B♭ turns home C major into dominant C7 (V/IV), pulling irresistibly into F major.'
        }
      }
    ]
  },

  'rm-counterpoint': {
    duration: '6 min',
    slides: [
      {
        title: 'Making Two Lines Sound Twice as Wide',
        body: 'Great arrangements aren’t about stuffing five guitars onto the same notes. They’re about giving your <strong>vocal, bass, and counter-melody</strong> their own lanes so every line cuts through the mix without fighting. The two timeless weapons: <strong>contrary motion</strong> (when one line climbs, the other falls) and <strong>pocket</strong> (when the vocal holds, the counter-melody answers). And remember: in modern rock, shoegaze, and metal, <strong>parallel 5ths (power chords!) aren’t a crime — they’re pure thickness.</strong>',
        audio: [
          {
            label: '♪ Contrary motion: bass falls while top line rises',
            play: { kind: 'progression', chords: [[48, 64], [47, 65], [45, 67], [43, 69]] }
          },
          {
            label: '♪ Deliberate parallel 5ths (heavy power-chord wall)',
            play: { kind: 'progression', chords: [[40, 47], [43, 50], [45, 52], [43, 50]] }
          }
        ],
        tip: 'Use <strong>contrary motion</strong> when you want clarity and emotional pull between two independent voices. Use <strong>parallel 5ths</strong> when you want two instruments to fuse into one giant aggressive sound.'
      },
      {
        title: 'Four Ways Two Voices Move Together',
        body: 'Think of any pair of lines (like <strong>bass + vocal</strong> or <strong>guitar + synth</strong>):<br>• <strong>Contrary motion</strong> (opposite directions): maximum independence and width — the secret weapon of memorable choruses.<br>• <strong>Oblique motion</strong> (one holds, one moves): dreamy tension over a pedal tone or sustained vocal note.<br>• <strong>Similar motion</strong> (same direction, different gap): smooth, natural harmony.<br>• <strong>Parallel motion</strong> (exact same gap): locked power — parallel 3rds/6ths sound sweet; <strong>parallel 5ths</strong> sound massive, hollow, and heavy!',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 55, 64, 67], rootMidi: 48 },
        audio: [
          {
            label: '♪ Oblique motion (drone holds C, melody floats above)',
            play: { kind: 'progression', chords: [[48, 64], [48, 65], [48, 67], [48, 71]] }
          },
          {
            label: '♪ Sweet parallel 3rds (duet harmony)',
            play: { kind: 'progression', chords: [[60, 64], [62, 65], [64, 67], [65, 69]] }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: Fighting in Unison vs. Wide Contrary Space',
        body: 'Notice how much larger and cleaner the same two notes feel when the bass drops down to meet the chord while the lead climbs upward, compared to both voices trudging up together in rigid parallel motion.',
        audio: [
          {
            label: '♪ Locked parallel (fuses into one block)',
            play: { kind: 'progression', chords: [[48, 60], [50, 62], [52, 64], [53, 65]] }
          },
          {
            label: '♪ Wide contrary (two distinct, breathing voices)',
            play: { kind: 'progression', chords: [[48, 67], [47, 69], [45, 71], [43, 72]] }
          }
        ]
      },
      {
        title: 'Real-World Arrangement & Mixing Pocket',
        body: '• <strong>Call & Response:</strong> Don’t let your lead guitar or synth busy-noodle <em>while</em> the vocalist sings! Tuck your counter-melody into the empty breath right between vocal phrases.<br>• <strong>Frequency Lanes:</strong> Keep the bass below the vocal’s low end, and park your bright counter-melody slightly above or panned to the sides — zero EQ battle needed.<br>• <strong>Celebrate Texture:</strong> 1700s textbooks outlawed parallel 5ths because they wanted four invisible choir singers. You’re making modern records: parallel 5ths give you Black Sabbath, Nirvana, and massive synth leads. Choose them on purpose!',
        audio: [
          {
            label: '♪ Power riff + floating high pedal (best of both)',
            play: { kind: 'progression', chords: [[40, 47, 71], [43, 50, 71], [41, 48, 72], [40, 47, 71]] }
          }
        ],
        tip: '<strong>Arrangement hack:</strong> Mute everything except your <strong>bass and vocal</strong> for 10 seconds. If those two lines feel great all by themselves — moving with contrary motion and rhythmic pocket — your chorus is already unbreakable.'
      },
      {
        title: 'Check 1: Spotting Contrary Motion',
        quiz: {
          prompt: 'Which motion gives a bass line and vocal melody the <strong>clearest separation and widest sense of space</strong>?',
          options: [
            'Exact unison on the same note',
            'Contrary motion (one climbs while the other descends)',
            'Rigid parallel octaves everywhere',
            'Two lines fighting in the exact same rhythm and register'
          ],
          answer: 1,
          explain: 'Contrary motion separates two lines naturally to the ear, widening the arrangement while building stronger harmonic tension and release.'
        }
      },
      {
        title: 'Check 2: Modern Use of Parallel 5ths',
        quiz: {
          prompt: 'In modern rock, shoegaze, and heavy production, why do writers intentionally use <strong>parallel 5ths</strong> (power chords)?',
          options: [
            'Because they are a mistake that weakens the mix',
            'To fuse voices into one thick, aggressive, high-gain wall of sound',
            'Because 5ths cannot be played on distorted guitars',
            'To create a soft classical string quartet texture'
          ],
          answer: 1,
          explain: 'Parallel 5ths lack a clashing 3rd, so they stay crystal-clear and thunderous under heavy fuzz and distortion — turning two notes into one massive sonic block.'
        }
      }
    ]
  },

  'rm-odd-meters': {
    duration: '6 min',
    slides: [
      {
        title: 'Lopsided Grooves: Feel 2s and 3s, Never Count Robotically',
        body: 'Odd time signatures sound stiff only when you count “1-2-3-4-5-6-7” like a spreadsheet. In modern prog, math rock, alt-metal, Radiohead, Tool, and film scores, odd meters <strong>groove like uneven dances built from tiny 2s and 3s</strong>:<br>• <strong>5/4</strong> = <strong>3+2</strong> (<em>ONE-two-three, FOUR-five</em>) or <strong>2+3</strong> (<em>ONE-two, THREE-four-five</em>)<br>• <strong>7/8</strong> = <strong>2+2+3</strong> (<em>short-short-LONG</em>) or <strong>3+2+2</strong> (<em>LONG-short-short</em>).<br>That subtle extra beat at the end feels like catching your breath right before the riff slams back on beat 1.',
        audio: [
          {
            label: '♪ 5/4 groove (3 + 2, 2 full bars)',
            play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 120 }
          },
          {
            label: '♪ 7/8 groove (2 + 2 + 3, 2 full bars)',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2 }
          }
        ],
        tip: 'Stop counting digits! Chant syllables in fast 7/8: <strong>“TA-ka TA-ka TA-ka-ta”</strong> (2+2+3). Your body locks onto the swing immediately.'
      },
      {
        title: 'The Single Mechanic: Moving Accents Flips the Weight',
        body: 'Same exact <strong>7 eighth notes</strong>, totally different physical punch! Where you drop the accent decides whether the bar leans forward or hits like a sledgehammer:<br>• <strong>2 + 2 + 3</strong>: builds rolling tension into a buoyant tail at the end of the bar.<br>• <strong>3 + 2 + 2</strong>: launches heavy right on beat 1, then snaps back home with two sharp steps.<br>Write your bass line and kick drum straight onto those accent points so nobody ever loses the downbeat.',
        audio: [
          {
            label: '♪ 7/8 as 2 + 2 + 3 (rolling lift)',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 136, subdivision: 2 }
          },
          {
            label: '♪ 7/8 as 3 + 2 + 2 (front-heavy stomp)',
            play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 1], bpm: 136, subdivision: 2 }
          }
        ]
      },
      {
        title: 'A/B Ear Contrast: 5/4 (3+2 vs. 2+3) & The 3:2 Polyrhythm',
        body: 'Flip the cell order in <strong>5/4</strong> and hear a relaxed sway morph into anxious, spy-thriller drive. Then listen to the gateway polyrhythm — <strong>3 against 2 (3:2)</strong> — where a triplet feel floats right over a steady two-beat stomp on a 6-step grid (striking on <strong>1, 3, 4, 5</strong>).',
        audio: [
          {
            label: '♪ 5/4 as 3 + 2 (relaxed sway)',
            play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 124 }
          },
          {
            label: '♪ 5/4 as 2 + 3 (urgent forward push)',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 1, 3, 1, 2, 1, 1], bpm: 124 }
          },
          {
            label: '♪ 3:2 composite rhythm (1, 3, 4, 5 of 6)',
            play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 1, 0, 3, 0, 1, 2, 1, 0], bpm: 112, subdivision: 2 }
          }
        ]
      },
      {
        title: 'Half-Time Drops & Making Odd Meters Catchy',
        body: '• <strong>Keep One Anchor Simple:</strong> If your guitar riff is in <strong>7/8</strong>, let the hi-hat or vocal glide smoothly in 4/4 phrasing over top (metric shifting / polyrhythm) until both lock back together every few bars — pure hypnotic tension!<br>• <strong>The Half-Time Drop:</strong> Keep the riff tempo identical, but suddenly cut the snare hit from beats 2 &amp; 4 down to just <strong>beat 3</strong>. The room instantly feels twice as heavy, wider, and slower without touching the BPM.<br>• <strong>Singable Rule:</strong> If you can’t nod your head or hum the riff back without staring at a metronome, simplify the accent pattern until it swings.',
        audio: [
          {
            label: '♪ Full-time pulse vs. heavy half-time feel',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1, 3, 0, 0, 0, 2, 0, 0, 0], bpm: 124, subdivision: 2 }
          }
        ],
        tip: '<strong>Practice drill:</strong> Loop the <strong>3:2 polyrhythm</strong> and say <em>“Nice cup of tea”</em> (BOTH – right – left – right). Once it lives in your hands, odd grooves feel completely effortless.'
      },
      {
        title: 'Check 1: Grouping 7/8 Into 2s and 3s',
        quiz: {
          prompt: 'Which grouping of twos and threes creates a <strong>7/8 bar</strong> with a long, buoyant finish right before beat 1?',
          options: [
            '3 + 3 + 2',
            '2 + 2 + 3',
            '2 + 3 + 3',
            '3 + 3'
          ],
          answer: 1,
          explain: '2 + 2 + 3 = 7 eighth notes (short–short–LONG), leaning forward naturally into the next bar’s downbeat.'
        }
      },
      {
        title: 'Check 2: Mapping the 3:2 Polyrhythm',
        quiz: {
          prompt: 'On a 6-beat subdivision grid for a <strong>3:2 polyrhythm</strong>, on which counts does the <strong>2-pulse</strong> land?',
          options: [
            'Counts 1 and 3',
            'Counts 1 and 4',
            'Counts 1 and 5',
            'Counts 2 and 6'
          ],
          answer: 1,
          explain: 'Splitting 6 evenly into two halves hits counts 1 and 4, while splitting 6 into three thirds hits counts 1, 3, and 5 — producing the classic 1, 3, 4, 5 groove.'
        }
      }
    ]
  }
};
