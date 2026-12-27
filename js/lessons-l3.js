/**
 * Sonata — Advanced (L3) Interactive Lessons (13 conservatory-grade lessons)
 */

export const LESSONS_L3 = {
  'rm-sec-dom': {
    duration: '6 min',
    slides: [
      {
        title: 'Aiming Dominant Gravity at Any Diatonic Chord',
        body: 'In diatonic harmony, only <strong>V7</strong> possesses the magnetic tritone that pulls straight back to <strong>I</strong>. A <strong>secondary dominant</strong> borrows that exact dominant-to-tonic pull and aims it temporarily at <em>another</em> diatonic chord—treating that target as a brief “local I.” In C major, you can place a dominant 7th a Perfect 5th above every major or minor triad (<strong>V/ii = A7</strong>, <strong>V/iii = B7</strong>, <strong>V/IV = C7</strong>, <strong>V/V = D7</strong>, <strong>V/vi = E7</strong>). Why does B° never get one? Because a diminished triad is too unstable to feel like a temporary home.',
        audio: [
          {
            label: '♪ C → D7 (V/V) → G7 → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 60, 66, 69], [55, 59, 62, 65], [48, 60, 64, 67]] }
          },
          {
            label: '♪ C → E7 (V/vi) → Am → G7 → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [52, 59, 62, 68], [45, 60, 64, 69], [55, 59, 62, 65], [48, 60, 64, 67]] }
          }
        ],
        tip: 'Formula in any key: pick a major or minor target chord, count up a <strong>Perfect 5th</strong> (7 semitones), and build a dominant 7th chord on that root.'
      },
      {
        title: 'Exact Voice Leading & Chromatic Guide Tones',
        body: 'A secondary dominant works because it introduces a <strong>temporary leading tone</strong>—a major 3rd that sits just a half-step below the target’s root—while its ♭7 resolves down a half-step to the target’s 3rd. Watch <strong>E7 → Am</strong>:<br>• <strong>G♯</strong> (3rd of E7, chromatic!) rises ½ step → <strong>A</strong> (root of Am)<br>• <strong>D</strong> (7th of E7) falls ½ step → <strong>C</strong> (3rd of Am)<br>• <strong>E</strong> (root) drops a 5th to A or holds as common tone (5th of Am)<br>• <strong>B</strong> (5th) holds or steps to C.<br>The exact spelling matters: it is <strong>G♯</strong>, never A♭, because it leads upward into A.',
        staff: { midis: [52, 56, 59, 62], stacked: true, clef: 'bass' },
        audio: [
          {
            label: '♪ E7 tritone (G♯–D) → Am (A–C)',
            play: { kind: 'progression', chords: [[56, 62], [57, 60]] }
          },
          {
            label: '♪ A7 (V/ii) → Dm7 (C♯→D, G→F)',
            play: { kind: 'progression', chords: [[57, 61, 64, 67], [50, 62, 65, 69]] }
          }
        ]
      },
      {
        title: 'Compare: Diatonic Motion vs. Tonicized Gravity',
        body: 'Compare two ways of reaching <strong>G7</strong> and <strong>Am</strong> in C major. The purely diatonic path (<strong>C → Dm → G7 → C</strong>) feels smooth and pastoral; swapping <strong>Dm</strong> for <strong>D7 (V/V)</strong> injects instant harmonic thrust because the chromatic <strong>F♯</strong> leans upward into G. Notice how the same happens with <strong>C → C7 (V/IV) → F</strong>: lowering the diatonic B♮ to <strong>B♭</strong> turns home base into a springboard toward the subdominant.',
        audio: [
          {
            label: '♪ Diatonic: C → Dm → G7 → C',
            play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [55, 59, 62, 65], [60, 64, 67]] }
          },
          {
            label: '♪ Secondary dominant: C → D7 → G7 → C',
            play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [55, 59, 62, 65], [60, 64, 67]] }
          },
          {
            label: '♪ Blues/Gospel lift: C → C7 → F → C',
            play: { kind: 'progression', chords: [[60, 64, 67], [60, 64, 67, 70], [53, 57, 60, 65], [60, 64, 67]] }
          }
        ]
      },
      {
        title: 'Chain of Fifths, Repertoire & Common Pitfalls',
        body: 'Chain secondary dominants back-to-back and you create the immortal <strong>Ragtime / Jazz turnaround</strong>: <strong>E7 (V/vi) → A7 (V/ii) → D7 (V/V) → G7 (V) → C</strong> (heard in “I Got Rhythm,” “Sweet Georgia Brown,” and countless Broadway bridges). You can even double-down by inserting the target’s own <strong>ii</strong> chord first (e.g., <strong>Bm7♭5 → E7 → Am</strong>). Watch out for two pitfalls: (1) <strong>Never double the chromatic 3rd</strong> (like G♯ in E7), or both voices will want to jump to A in parallel octaves; and (2) <strong>Always resolve the chord’s 7th downward</strong>—especially in deceptive resolutions like V/V → IV, where the F♯ cancels right back to F♮.',
        audio: [
          {
            label: '♪ Circle of V7s: E7 → A7 → D7 → G7 → C',
            play: { kind: 'progression', chords: [[52, 56, 59, 62], [57, 61, 64, 67], [50, 54, 57, 60], [55, 59, 62, 65], [48, 60, 64, 67]] }
          }
        ],
        tip: 'In <strong>G major</strong>, V/V is <strong>A7</strong> (A–C♯–E–G) pulling to D. In <strong>F major</strong>, V/vi is <strong>A7</strong> pulling to Dm. Learn secondary dominants by Roman numeral function, not just memorized shapes in C!'
      },
      {
        title: 'Check 1: Secondary Dominant Function',
        quiz: {
          prompt: 'In the key of C major, which note creates the temporary leading tone inside E7 (V/vi), and where must it resolve?',
          options: [
            'A♭ resolving down to G',
            'G♯ resolving up a half-step to A',
            'D resolving up a whole-step to E',
            'B resolving down a half-step to B♭'
          ],
          answer: 1,
          explain: 'E7 is spelled E–G♯–B–D. G♯ is the chromatic major 3rd that acts as the temporary leading tone, pulling up a half-step to A in Am (while D falls to C).'
        }
      },
      {
        title: 'Check 2: Spell V/V on the Keyboard',
        pianoQuiz: {
          prompt: 'In the key of C major, build the secondary dominant D7 (V/V) in root position: D–F♯–A–C.',
          target: [62, 66, 69, 72],
          explain: 'D7 (D–F♯–A–C) sits a Perfect 5th above G. Its F♯–C tritone pulls powerfully into G’s root (G) and B (3rd) — or resolves down to G7’s F♮.'
        }
      }
    ]
  },

  'rm-modal-int': {
    duration: '6 min',
    slides: [
      {
        title: 'Shadow & Light: Borrowing from the Parallel Minor',
        body: 'When a song sits comfortably in C major, every chord shares the bright Ionian collection. <strong>Modal interchange</strong> (also called <em>mode mixture</em>) borrows a chord from the <strong>parallel minor</strong>—same tonic (C), darker key signature (3 flats: <strong>E♭, A♭, B♭</strong>). Unlike a modulation, you never change homes; you simply tint the sky with a passing cloud. The single most recognizable color is lowering the <strong>6th scale degree (A → A♭)</strong>, which unlocks the bittersweet <strong>minor iv (Fm)</strong>, <strong>iiø7 (Dm7♭5)</strong>, and <strong>♭VI (A♭)</strong>.',
        audio: [
          {
            label: '♪ Classic heartache: C → F → Fm → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 57, 60, 65], [53, 56, 60, 65], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Lush jazz borrow: Cmaj7 → Dm7♭5 → G7♭9 → Cmaj7',
            play: { kind: 'progression', chords: [[48, 59, 64, 67], [50, 56, 60, 65], [55, 59, 65, 68], [48, 59, 64, 67]] }
          }
        ],
        tip: 'Keep the tonic <strong>C</strong> firmly anchored. Parallel borrowing works because C major and C minor share the exact same tonal center (1) and dominant root (5).'
      },
      {
        title: 'The Mechanics of the ♭6 Plagal Sigh',
        body: 'Why does <strong>F → Fm → C</strong> tug so hard at the chest? Isolate the upper voice moving through the chords: <strong>A (6) → A♭ (♭6) → G (5)</strong>. That descending chromatic sigh adds gravity straight into the 5th of C major while the common tones <strong>C</strong> and <strong>F</strong> hold steady. Meanwhile, in <strong>Fm6</strong> (F–A♭–C–D), the D adds an extra tender pull up to E (the major 3rd of C). Spell the borrowed pitch carefully: it is <strong>A♭</strong>, because it lowers scale degree 6.',
        piano: { startMidi: 48, octaves: 2, highlights: [53, 56, 60, 62], rootMidi: 53, preferFlats: true },
        audio: [
          {
            label: '♪ Inner chromatic line: A → A♭ → G',
            play: { kind: 'scale', midis: [69, 68, 67] }
          },
          {
            label: '♪ Fm6 (F–A♭–C–D) → Cmaj7',
            play: { kind: 'progression', chords: [[53, 56, 60, 62], [48, 59, 64, 67]] }
          }
        ]
      },
      {
        title: 'Compare: Diatonic Subdominants vs. Parallel Borrowings',
        body: 'Hear how swapping a single diatonic chord for its parallel-minor twin shifts the emotional temperature without altering the bass movement. Diatonic <strong>ii–V–I</strong> (Dm7–G7–Cmaj7) sounds sunny and conversational; borrowed <strong>iiø7–V7♭9–I</strong> (Dm7♭5–G7♭9–Cmaj7) turns the very same cadence noir and aching. Similarly, substituting <strong>IV (F)</strong> with <strong>iv (Fm)</strong> or <strong>♭VII7 (B♭7, the “backdoor” dominant)</strong> gives jazz ballads and pop choruses instant cinema.',
        audio: [
          {
            label: '♪ Diatonic ii–V–I: Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [55, 59, 62, 65], [48, 59, 64, 67]] }
          },
          {
            label: '♪ Borrowed iiø7–V7♭9–I: Dm7♭5 → G7♭9 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 68], [55, 59, 65, 68], [48, 59, 64, 67]] }
          },
          {
            label: '♪ Backdoor cadence: Fm7 → B♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[53, 56, 60, 63], [58, 62, 65, 68], [48, 59, 64, 67]] }
          }
        ]
      },
      {
        title: 'Pop, Jazz & Film Applications Across Keys',
        body: 'Borrowed minor chords saturate 20th- and 21st-century songwriting: Radiohead’s “Creep” hinges on <strong>IV → iv</strong>; jazz standards like “Stella by Starlight” and “There Will Never Be Another You” slip into <strong>iv7–♭VII7 → I</strong> (the <em>backdoor dominant</em>, where <strong>A♭→G</strong> and <strong>B♭→B→C</strong> sneak into I from below instead of V). In <strong>G major</strong>, borrow from G minor (E♭, B♭): <strong>Cm (iv)</strong>, <strong>E♭ (♭VI)</strong>, <strong>F (♭VII)</strong>. In <strong>F major</strong>, borrow from F minor (A♭, D♭, E♭): <strong>B♭m (iv)</strong>, <strong>D♭ (♭VI)</strong>, <strong>E♭ (♭VII)</strong>.',
        audio: [
          {
            label: '♪ Backdoor in G major: Cm7 → F7 → Gmaj7',
            play: { kind: 'progression', chords: [[48, 58, 63, 67], [53, 57, 63, 69], [55, 59, 62, 66]] }
          }
        ],
        tip: '<strong>Pitfall:</strong> When improvising or writing a melody over a borrowed <strong>iv</strong> chord (Fm in C major), watch out for the diatonic <strong>A♮</strong>! Clashing A♮ directly against A♭ creates a harsh minor-9th/major-7th rub—drop your melody to <strong>A♭</strong>, or resolve through it quickly.'
      },
      {
        title: 'Check 1: Identify the Backdoor Dominant',
        quiz: {
          prompt: 'In the key of C major, which borrowed chord progression forms the jazz “backdoor” cadence into Cmaj7?',
          options: [
            'Dm7 → G7 → Cmaj7',
            'Fm7 → B♭7 → Cmaj7',
            'F#m7♭5 → B7 → Cmaj7',
            'Em7 → A7 → Cmaj7'
          ],
          answer: 1,
          explain: 'iv7 → ♭VII7 → Imaj7 (Fm7 → B♭7 → Cmaj7) borrows from parallel C minor. B♭7 resolves upward by whole step to Cmaj7, with A♭ stepping smoothly to G and B♭ leading through B♮.'
        }
      },
      {
        title: 'Check 2: Build the Borrowed Minor iv Chord',
        pianoQuiz: {
          prompt: 'In C major, play the borrowed minor iv chord (Fm) in root position: F–A♭–C.',
          target: [53, 56, 60],
          preferFlats: true,
          explain: 'Lowering A (6th degree) to A♭ (♭6) transforms diatonic F major into borrowed F minor (F–A♭–C), producing the classic sigh into G.'
        }
      }
    ]
  },

  'rm-tritone-sub': {
    duration: '6 min',
    slides: [
      {
        title: 'Two Dominant Chords, One Shared Engine',
        body: 'Inside <strong>G7</strong> (G–B–D–F), the entire harmonic tension lives in one interval: the tritone between its <strong>3rd (B)</strong> and <strong>7th (F)</strong>. Jump exactly <strong>6 semitones</strong> (a tritone) across the octave to <strong>D♭7</strong> (D♭–F–A♭–C♭). Because C♭ is enharmonic to B, <strong>D♭7 contains the exact same tritone</strong>—the 3rd and 7th simply swap jobs! That symmetry lets jazz musicians replace <em>any</em> dominant 7th with the dominant a tritone away (<strong>♭II7</strong> substituting for <strong>V7</strong>), trading a leaping 5th bass for a silky descending chromatic glide.',
        audio: [
          {
            label: '♪ G7 guide-tone tritone (B–F)',
            play: { kind: 'interval', midis: [59, 65] }
          },
          {
            label: '♪ D♭7 guide-tone tritone (F–C♭)',
            play: { kind: 'interval', midis: [65, 71] }
          },
          {
            label: '♪ Chromatic glide: Dm7 → D♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] }
          }
        ],
        tip: 'Instant lookup: every dominant pair sits straight across the circle of fifths—<strong>G7 ↔ D♭7</strong>, <strong>C7 ↔ G♭7</strong>, <strong>F7 ↔ B7</strong>, <strong>D7 ↔ A♭7</strong>, <strong>E7 ↔ B♭7</strong>, <strong>A7 ↔ E♭7</strong>.'
      },
      {
        title: 'Exact Role Reversal & Voice Leading',
        body: 'Trace every voice inside <strong>D♭7 → Cmaj7</strong> (using jazz’s favored <strong>D♭9</strong> or <strong>D♭7♯11</strong> color):<br>• <strong>D♭</strong> (root) drops ½ step → <strong>C</strong> (root)<br>• <strong>F</strong> (3rd of D♭7, was 7th of G7!) drops ½ step → <strong>E</strong> (3rd of Cmaj7)<br>• <strong>C♭ / B</strong> (7th of D♭7, was 3rd of G7!) holds as common tone → <strong>B</strong> (7th of Cmaj7)<br>• <strong>A♭</strong> (5th of D♭7) drops ½ step → <strong>G</strong> (5th of Cmaj7).<br>Three voices slide down by half-step in lockstep while one holds steady—no awkward leaps anywhere!',
        staff: { midis: [49, 53, 56, 59], stacked: true, clef: 'bass', preferFlats: true },
        audio: [
          {
            label: '♪ D♭7 → Cmaj7 (listen to half-step drops)',
            play: { kind: 'progression', chords: [[49, 53, 56, 59], [48, 52, 55, 59]] }
          },
          {
            label: '♪ With color: Dm9 → D♭13 → Cmaj9',
            play: { kind: 'progression', chords: [[50, 60, 64, 65, 69], [49, 59, 63, 65, 70], [48, 59, 62, 64, 67]] }
          }
        ]
      },
      {
        title: 'Compare: Root-Fifth V–I vs. Chromatic ♭II7–I',
        body: 'Notice how completely the <strong>bass line</strong> transforms the character of a ii–V–I while the inner guide tones stay identical. Standard <strong>Dm7 → G7 → Cmaj7</strong> leaps boldly (D–G–C), projecting strong classical resolution. Tritone-substituted <strong>Dm7 → D♭7 → Cmaj7</strong> glides seamlessly (D–D♭–C), creating that intimate, smoky late-night jazz sophistication. You can even substitute the <em>secondary</em> dominants inside a turnaround: <strong>Cmaj7 → A7 → D7 → G7</strong> becomes <strong>Cmaj7 → E♭7 → D7 → D♭7 → Cmaj7</strong>!',
        audio: [
          {
            label: '♪ Standard ii–V–I: Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [55, 59, 62, 65], [48, 59, 64, 67]] }
          },
          {
            label: '♪ Tritone sub: Dm7 → D♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] }
          },
          {
            label: '♪ Chromatic turnaround: Cmaj7 → E♭7 → Dm7 → D♭7 → Cmaj7',
            play: { kind: 'progression', chords: [[48, 59, 64, 67], [51, 58, 61, 67], [50, 60, 65, 69], [49, 59, 65, 68], [48, 59, 64, 67]] }
          }
        ]
      },
      {
        title: 'The Altered-Dominant Secret & Soloing Scale',
        body: 'Here is the mind-bending link between chord substitution and jazz soloing: take the notes of a <strong>G7 altered chord</strong> (G, B, F, A♭, A♯, D♭, E♭) and respell them over a D♭ bass. They form <strong>D♭9♯11 (D♭ Lydian Dominant: D♭–E♭–F–G–A♭–B♭–C♭)</strong>! So whenever a pianist plays D♭7 beneath your melody, they are giving you the exact harmonic color of a rich <strong>G7♭9♯11♭13</strong>. In band settings, always listen carefully to your bassist: if they play G, your D♭7 upper structure sounds like G7alt; if they play D♭, it becomes a true tritone sub.',
        audio: [
          {
            label: '♪ D♭ Lydian Dominant (1–2–3–♯4–5–6–♭7)',
            play: { kind: 'scale', midis: [61, 63, 65, 67, 68, 70, 71, 73] }
          }
        ],
        tip: '<strong>Pitfall:</strong> Never play a natural <strong>D♭7’s</strong> default Mixolydian scale (with G♭) indiscriminately if the melody holds a strong <strong>G♮</strong>—choose <strong>Lydian Dominant</strong> (raising the ♯11 to G♮) so the chord seamlessly matches the key of C.'
      },
      {
        title: 'Check 1: Tritone Substitution Mechanics',
        quiz: {
          prompt: 'Which two pitches are shared (enharmonically) between G7 and its tritone substitute D♭7?',
          options: [
            'G and D',
            'B/C♭ and F',
            'D♭ and A♭',
            'C and E'
          ],
          answer: 1,
          explain: 'G7 has B (3rd) and F (7th). D♭7 has F (3rd) and C♭ (7th, enharmonic to B). Swapping the roles of 3rd and 7th makes the two chords functionally interchangeable.'
        }
      },
      {
        title: 'Check 2: Voice-Lead the Tritone Sub in F Major',
        pianoQuiz: {
          prompt: 'In F major, the dominant V7 is C7. Build its tritone substitute (G♭7) in root position: G♭–B♭–D♭–F♭(E).',
          target: [54, 58, 61, 64],
          preferFlats: true,
          explain: 'A tritone (6 semitones) from C is G♭. G♭7 (G♭–B♭–D♭–F♭/E) shares C7’s E–B♭ tritone and slides down a half-step into F major!'
        }
      }
    ]
  },

  'rm-b6-b7': {
    duration: '5 min',
    slides: [
      {
        title: 'The Heroic Cadence: Climbing Home in Whole Steps',
        body: 'Forget the polite dominant pull of V7→I for a moment. Borrow both <strong>♭VI (A♭)</strong> and <strong>♭VII (B♭)</strong> from parallel C minor and march straight up in confident whole steps into tonic major <strong>I (C)</strong>. Dubbed the <em>Mario cadence</em> (and immortalized across Beethoven, Wagner, Queen, and countless film scores), <strong>♭VI → ♭VII → I</strong> trades dominant suspense for unstoppable triumph. Every chord is a bright major triad, and the bass climbs like ascending stairs: <strong>A♭ → B♭ → C</strong>.',
        audio: [
          {
            label: '♪ Classic A♭ → B♭ → C',
            play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Full anthem: C → A♭ → B♭ → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] }
          }
        ],
        tip: 'Notice the dramatic surprise at the end: both ♭VI and ♭VII come from <strong>C minor</strong>, so the ear braces for a dark Cm resolution—when bright <strong>E♮</strong> arrives in C major, the chord explodes with sunlight!'
      },
      {
        title: 'Voice Leading & the Picardy-Like Lift',
        body: 'Look closely at what happens inside every voice during <strong>A♭ → B♭ → C</strong>:<br>• Bass: <strong>A♭ → B♭ → C</strong> (two whole steps upward)<br>• Inner voice 1: <strong>C → D → E</strong> (a parallel rising major-3rd staircase!)<br>• Inner voice 2: <strong>E♭ → F → G</strong> (every tone glides up a whole step).<br>Notice how the arrival <strong>E♮</strong> breaks out of the minor-key expectation established by A♭ and B♭—it behaves almost like an instant <strong>Picardy third</strong> at the climax of a major-key piece.',
        piano: { startMidi: 55, octaves: 2, highlights: [56, 60, 63, 58, 62, 65, 60, 64, 67], rootMidi: 60, preferFlats: true },
        audio: [
          {
            label: '♪ Step-by-step bass climb: A♭ → B♭ → C',
            play: { kind: 'scale', midis: [56, 58, 60] }
          },
          {
            label: '♪ Minor vs. major surprise: A♭ → B♭ → Cm',
            play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 63, 67]] }
          }
        ]
      },
      {
        title: 'Compare: Authentic, Plagal & Epic ♭VI–♭VII–I',
        body: 'Put all three iconic cadences side by side in C major and feel their emotional archetypes. The <strong>authentic cadence (G7 → C)</strong> asks a sharp question and snaps it shut. The <strong>plagal cadence (F → C)</strong> sighs gently with warmth and serenity. The <strong>♭VI–♭VII–I cadence (A♭ → B♭ → C)</strong> throws open the doors and plants a flag on a mountain peak. Try adding the <strong>D♭ (♭II)</strong> or holding a <strong>C pedal</strong> under A♭ and B♭ for orchestral brass drama!',
        audio: [
          {
            label: '♪ Authentic: G7 → C',
            play: { kind: 'progression', chords: [[55, 59, 62, 65], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Plagal: F → C',
            play: { kind: 'progression', chords: [[53, 57, 60, 65], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Heroic ♭VI–♭VII–I: A♭ → B♭ → C',
            play: { kind: 'progression', chords: [[44, 56, 60, 63], [46, 58, 62, 65], [48, 60, 64, 67]] }
          }
        ]
      },
      {
        title: 'Variations, Arrangements & Avoiding Parallel Muddiness',
        body: 'Film composers often spice up the heroic cadence by adding extensions or delaying the major 3rd: <strong>A♭maj7 → B♭sus4 → B♭ → C</strong> or using a tonic pedal (<strong>A♭/C → B♭/C → C</strong>). In rock, try <strong>C → B♭ → A♭ → G</strong> (the Andalusian-flavored descent) before flipping upward into <strong>A♭ → B♭ → C</strong> for the chorus payoff. In other keys: in <strong>G major</strong>, it is <strong>E♭ → F → G</strong>; in <strong>D major</strong>, <strong>B♭ → C → D</strong>; in <strong>E♭ major</strong>, <strong>C♭ → D♭ → E♭</strong>.',
        audio: [
          {
            label: '♪ Modern trailer: A♭maj7 → B♭sus4 → C',
            play: { kind: 'progression', chords: [[44, 55, 60, 63], [46, 58, 63, 65], [48, 60, 64, 67]] }
          }
        ],
        tip: '<strong>Arrangement tip:</strong> Because all three chords move in parallel whole steps, they can sound boxy in close position on piano. Spread your voicings (root in the bass, 5th + 3rd higher up) and move a counter-melody downward (like <strong>C → B♭ → G</strong> or <strong>E♭ → D → C</strong>) for contrary motion!'
      },
      {
        title: 'Check 1: Transpose the Heroic Cadence',
        quiz: {
          prompt: 'In the key of G major, which three chords form the ♭VI – ♭VII – I heroic cadence?',
          options: [
            'Em → F#° → G',
            'E♭ → F → G',
            'C → D → G',
            'E → F# → G'
          ],
          answer: 1,
          explain: 'Count down from G (tonic): ♭VI sits a major 3rd below tonic (E♭), and ♭VII sits a whole step below tonic (F). E♭ → F → G climbs two whole steps home!'
        }
      },
      {
        title: 'Check 2: Build the First Borrowed Chord (♭VI)',
        pianoQuiz: {
          prompt: 'In C major, play the borrowed ♭VI chord (A♭ major) in root position: A♭–C–E♭.',
          target: [56, 60, 63],
          preferFlats: true,
          explain: 'A♭ major (A♭–C–E♭) borrows both A♭ (♭6) and E♭ (♭3) from C minor, setting up the bright surprise when B♭ lifts into C major.'
        }
      }
    ]
  },

  'rm-extensions': {
    duration: '7 min',
    slides: [
      {
        title: 'Stacking in 3rds Beyond the Octave',
        body: 'Triads (1–3–5) define basic mood. 7th chords (1–3–5–7) define harmonic function. <strong>Upper extensions</strong> continue stacking diatonic 3rds past the octave to paint color, warmth, and shimmer:<br>• <strong>9th</strong> (= 2nd an octave up): lyrical openness (Cmaj9, Dm9)<br>• <strong>11th</strong> (= 4th an octave up): floating, modern space—on major chords, raise it to <strong>♯11</strong> so it doesn’t clash with the major 3rd!<br>• <strong>13th</strong> (= 6th an octave up): wide, glowing orchestral richness (G13, Cmaj13).',
        audio: [
          {
            label: '♪ Cmaj9 (1–3–5–7–9)',
            play: { kind: 'chord', midis: [48, 64, 67, 71, 74] }
          },
          {
            label: '♪ Cmaj9♯11 (with bright F♯)',
            play: { kind: 'chord', midis: [48, 64, 71, 74, 78] }
          },
          {
            label: '♪ G13 (1–3–♭7–9–13)',
            play: { kind: 'chord', midis: [55, 59, 65, 69, 76] }
          }
        ],
        tip: 'Avoid the <strong>“avoid note” clash</strong>: on a Cmaj7 chord, a natural F (11th) creates a harsh minor 9th against E (3rd). Either omit it, voice it below E, or sharpen it to <strong>F♯ (♯11)</strong> for a dreamy Lydian sparkle!'
      },
      {
        title: 'Altered Dominants: Maximum Tension Before Home',
        body: 'While major and minor chords use sweet diatonic extensions, <strong>dominant 7th chords</strong> thrive on dissonance. Jazz pianists alter the <strong>5th</strong> (♭5/♯11, ♯5/♭13) and <strong>9th</strong> (♭9, ♯9) to generate urgent half-step pulls straight into the target chord’s tones. Look at <strong>G7alt → Cmaj9</strong>:<br>• <strong>A♭ (♭9)</strong> falls ½ step → <strong>G (5th)</strong><br>• <strong>A♯/B♭ (♯9)</strong> falls ½ step → <strong>A (13th)</strong> or up to B<br>• <strong>D♭ (♯11/♭5)</strong> resolves → <strong>D (9th)</strong> or <strong>C (root)</strong><br>• <strong>E♭ (♭13/♯5)</strong> falls ½ step → <strong>D (9th)</strong>.',
        piano: { startMidi: 55, octaves: 2, highlights: [59, 65, 68, 70, 75], rootMidi: 55, preferFlats: true },
        audio: [
          {
            label: '♪ G7♭9 (G–B–F–A♭)',
            play: { kind: 'chord', midis: [55, 59, 65, 68] }
          },
          {
            label: '♪ G7♯9 (Hendrix/Jazz: G–B–F–A♯)',
            play: { kind: 'chord', midis: [55, 59, 65, 70] }
          },
          {
            label: '♪ Resolution: G7♭9♭13 → Cmaj9',
            play: { kind: 'progression', chords: [[55, 59, 65, 68, 75], [48, 64, 67, 71, 74]] }
          }
        ]
      },
      {
        title: 'Compare: Root-Position Block vs. Bill Evans Rootless Voicings',
        body: 'When playing with a bassist, stacking all 7 notes of a 13th chord sounds muddy and redundant. Bill Evans popularized <strong>4-note rootless voicings</strong> that keep the <strong>3rd and 7th (shell)</strong> plus two gorgeous extensions (9th and 13th, or 5th and 9th). In a Type-A rootless <strong>ii–V–I in C</strong>:<br>• <strong>Dm9</strong> (no root): F–A–C–E (3–5–7–9)<br>• <strong>G13</strong> (no root): F–A–B–E (♭7–9–3–13) — only <em>one note</em> moves (C→B)!<br>• <strong>Cmaj9</strong> (no root): E–G–B–D (3–5–7–9).',
        audio: [
          {
            label: '♪ Block root-position: Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]] }
          },
          {
            label: '♪ Rootless Type-A: Dm9 → G13 → Cmaj9 (with bass line)',
            play: { kind: 'progression', chords: [[50, 65, 69, 72, 76], [55, 65, 69, 71, 76], [48, 64, 67, 71, 74]] }
          }
        ]
      },
      {
        title: 'Available Tensions by Chord Quality',
        body: 'Think like an arranger—every chord family has its signature safe tensions:<br>• <strong>Maj7</strong>: 9, ♯11, 13 (Lydian glow)<br>• <strong>m7</strong>: 9, 11, (sometimes 13 for Dorian)<br>• <strong>7 (diatonic/dominant)</strong>: 9, 13, ♯11<br>• <strong>7 (altered/minor key)</strong>: ♭9, ♯9, ♯11, ♭13<br>• <strong>m7♭5 (half-dim)</strong>: 9, 11, ♭13.<br>Remember: the <strong>5th</strong> is the most expendable note in jazz—it adds very little color and is the very first pitch to drop when making room for a 9th or 13th.',
        audio: [
          {
            label: '♪ Lush Dm11 (D–C–F–G–A)',
            play: { kind: 'chord', midis: [50, 60, 65, 67, 69] }
          }
        ],
        tip: '<strong>Voicing rule:</strong> Space wide intervals at the bottom (never cluster a 2nd or 3rd below C3—it gets boomy), keep the 3rd & 7th clear around middle C, and stack sparkling extensions (9, ♯11, 13) on top!'
      },
      {
        title: 'Check 1: Identify Bill Evans Rootless Voicing Mechanics',
        quiz: {
          prompt: 'When moving from rootless Dm9 (F–A–C–E) to rootless G13 (F–A–B–E), how many notes have to move?',
          options: [
            'All four notes jump down a 5th',
            'Only one note moves: C drops a half-step to B',
            'Two notes jump up a whole step',
            'Three notes invert upward'
          ],
          answer: 1,
          explain: 'C (the 7th of Dm9) drops just one half-step to B (the 3rd of G13). F, A, and E remain glued in place—transforming effortlessly into the ♭7, 9, and 13 of G13!'
        }
      },
      {
        title: 'Check 2: Build a Rootless Cmaj9 Voicing',
        pianoQuiz: {
          prompt: 'Play the classic Type-A rootless Cmaj9 voicing (3–5–7–9): E–G–B–D.',
          target: [64, 67, 71, 74],
          explain: 'Leaving the root C to the bassist lets your hand play E–G–B–D (literally an Em7 triad over C!), delivering silky, transparent Cmaj9 warmth.'
        }
      }
    ]
  },

  'rm-modulation': {
    duration: '6 min',
    slides: [
      {
        title: 'Tonicization vs. True Modulation',
        body: 'Not every borrowed accidental changes the key! When a secondary dominant briefly leans toward another chord for a beat or two (e.g., D7 → G → C), that is a <strong>tonicization</strong>—your ear still knows C is home. A true <strong>modulation</strong> uproots the entire tonal center and establishes a <em>new</em> home key, sealed with a clear cadence (usually ii–V–I or V7–I) in the destination key so the old tonic is forgotten.',
        audio: [
          {
            label: '♪ Tonicization (brief visit): C → D7 → G → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 60, 66, 69], [55, 59, 62, 67], [48, 60, 64, 67]] }
          },
          {
            label: '♪ True modulation C → G (pivot Am = vi/ii)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 60, 64, 69], [50, 60, 66, 69], [55, 59, 62, 67], [52, 59, 64, 67], [50, 60, 66, 69], [55, 59, 62, 67]] }
          }
        ],
        tip: 'Rule of thumb: if you never hear a convincing <strong>V–I cadence</strong> (and ideally a melody resting on the new tonic) in the new key, you only tonicized it—you didn’t modulate yet!'
      },
      {
        title: 'Four Master Techniques for Changing Keys',
        body: 'Composers choose their modulation tool based on the drama they want:<br>• <strong>Pivot (Common-Chord)</strong>: A chord diatonic to <em>both</em> keys bridges them invisibly (e.g., Am is <strong>vi in C</strong> and <strong>ii in G</strong>).<br>• <strong>Common-Tone</strong>: Hold a single exposed pitch while the chord beneath flips into a remote key (e.g., hold <strong>C</strong> from C major straight into <strong>A♭ major</strong>, where C becomes the major 3rd).<br>• <strong>Chromatic</strong>: Slide one voice by half-step directly into the new dominant (C → F → <strong>F♯°7</strong> → G).<br>• <strong>Direct (Truck-Driver)</strong>: Jump boldly up a ½ step or whole step with zero preparation for instant final-chorus euphoria.',
        staff: { midis: [45, 52, 57, 60], stacked: true, clef: 'bass' },
        audio: [
          {
            label: '♪ Common-tone pivot (hold C): C → A♭maj7 → E♭7 → A♭',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [44, 55, 60, 63], [51, 58, 61, 67], [44, 56, 60, 63]] }
          },
          {
            label: '♪ Direct half-step lift: G7 → C → A♭7 → D♭',
            play: { kind: 'progression', chords: [[55, 59, 62, 65], [48, 60, 64, 67], [44, 56, 60, 66], [49, 61, 65, 68]] }
          }
        ]
      },
      {
        title: 'Compare: Smooth Closely-Related vs. Cinematic Remote Shift',
        body: 'Keys that share 6 out of 7 notes (like <strong>C major → G major</strong> or <strong>C major → A minor</strong>) are called <em>closely related</em>; pivot chords make those shifts feel like walking through an open doorway. Remote keys (like <strong>C major → A♭ major</strong>, a major 3rd apart) share fewer notes, so when a film composer pivots on a single common tone (C), the floor drops away and you feel like you stepped into another world.',
        audio: [
          {
            label: '♪ Closely related (C → G via Am pivot)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 57, 60, 65], [45, 60, 64, 69], [50, 60, 66, 69], [55, 59, 62, 67]] }
          },
          {
            label: '♪ Remote major-3rd shift (C → E via G♯7)',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [45, 57, 60, 64], [56, 60, 63, 66], [52, 56, 59, 64]] }
          }
        ]
      },
      {
        title: 'Jazz Bridges, Repertoire & Common Mistakes',
        body: 'In 32-bar AABA jazz standards, the “B” bridge almost always modulates to the <strong>IV</strong>, <strong>♭VI</strong>, or a <strong>distant major 3rd key</strong> before turning home via a ii–V. Coltrane’s “Giant Steps” cycles through three keys a major 3rd apart (<strong>B → G → E♭</strong>) every two beats! On pop ballads, a half-step direct modulation at the last chorus works best right after holding a tense <strong>V7 of the new key</strong> for one bar to reset the listener’s ear.',
        audio: [
          {
            label: '♪ Classic pivot to IV (C → F): C → Gm7 → C7 → F',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [55, 58, 62, 65], [48, 58, 64, 67], [53, 57, 60, 65]] }
          }
        ],
        tip: '<strong>Pitfall:</strong> Modulating to a key just one half-step up sounds awesome in a live chorus, but if you repeat the transition too often without fresh melodic tension, it feels mechanical. Try sneaking in via the <strong>new key’s V7</strong> (e.g., A♭7 before D♭) for a far classier lift.'
      },
      {
        title: 'Check 1: Identify the Best Pivot Chord',
        quiz: {
          prompt: 'When smoothly modulating from C major to F major using a pivot chord, which chord belongs diatonically to both keys?',
          options: [
            'D minor (ii in C, vi in F)',
            'G major (V in C, II in F)',
            'B diminished (vii° in C)',
            'E♭ major (borrowed in C)'
          ],
          answer: 0,
          explain: 'Dm (D–F–A) is diatonic in both C major (ii) and F major (vi), letting you slip smoothly into Gm7 → C7 → F. (Am and C also work as pivots!)'
        }
      },
      {
        title: 'Check 2: Build the Seal-the-Deal New Dominant',
        pianoQuiz: {
          prompt: 'To confirm a modulation from C major into G major, play the new dominant D7 (D–F♯–A–C).',
          target: [62, 66, 69, 72],
          explain: 'D7 introduces F♯—the defining accidental of G major—and resolves straight into G, locking the listener’s ear into the new key.'
        }
      }
    ]
  },

  'rm-symmetrical': {
    duration: '7 min',
    slides: [
      {
        title: 'Scales That Dissolve Tonal Gravity',
        body: 'Major and minor scales are <em>asymmetric</em> (W–W–H–W–W–W–H): those uneven half-steps point your ear straight toward home. <strong>Symmetrical scales</strong> repeat identical step intervals all the way around the octave, so gravity vanishes and any note can feel like a center. The two great pillars are the <strong>Whole-Tone scale</strong> (6 notes, purely whole steps: dreamy, floating) and the <strong>Octatonic / Diminished scale</strong> (8 notes, alternating whole & half steps: dark, electric, symmetrical). We also pair them here with <strong>Harmonic Major</strong> (1–2–3–4–5–♭6–7), which keeps major brightness while adding a bittersweet ♭6.',
        audio: [
          {
            label: '♪ Whole-Tone (W–W–W–W–W–W)',
            play: { kind: 'scale', midis: [60, 62, 64, 66, 68, 70, 72] }
          },
          {
            label: '♪ Harmonic Major (1–2–3–4–5–♭6–7)',
            play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 68, 71, 72] }
          }
        ],
        tip: 'Because Whole-Tone repeats every 2 semitones, there are only <strong>2 unique Whole-Tone scales</strong> on the entire piano (one starting on C, one on D♭)!'
      },
      {
        title: 'Two Octatonic Twins: Whole–Half vs. Half–Whole',
        body: 'Always distinguish which step comes <em>first</em> in the 8-note diminished scale—they serve completely opposite chords:<br>• <strong>Whole–Half (W–H)</strong>: starts with a whole step (<code>C–D–E♭–F–F♯–G♯–A–B</code>). Every chord tone of a <strong>diminished 7th (°7)</strong> chord sits right inside it, with every other note acting as an upper neighbor a whole step above.<br>• <strong>Half–Whole (H–W)</strong>: starts with a half step (<code>C–D♭–E♭–E–F♯–G–A–B♭</code>). Formula: <strong>1–♭2–♯2–3–♯4–5–6–♭7</strong>. Notice it packs a <strong>major 3rd, ♭7, ♭9, ♯9, ♯11, and 13</strong>—making it the king of jazz dominant <strong>7♭9♯9♯11</strong> chords!',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 63, 64, 66, 67, 69, 70], rootMidi: 60, preferFlats: true },
        audio: [
          {
            label: '♪ Whole–Half (W–H, for C°7)',
            play: { kind: 'scale', midis: [60, 62, 63, 65, 66, 68, 69, 71, 72] }
          },
          {
            label: '♪ Half–Whole (H–W, for C7♭9♯9♯11)',
            play: { kind: 'scale', midis: [60, 61, 63, 64, 66, 67, 69, 70, 72] }
          }
        ]
      },
      {
        title: 'Compare: Floating Whole-Tone vs. Dominant Bite',
        body: 'Play the matching chord immediately beneath each symmetrical scale so your ear locks the exact flavor into memory. Over <strong>C7♯5 (C–E–G♯–B♭)</strong>, the Whole-Tone scale glides like Claude Debussy’s “Voiles”—zero tension pointing home, pure watercolor shimmer. Over <strong>G7♭9</strong>, the Half–Whole diminished scale crackles with razor-sharp jazz energy because it contains both the stable triad (G–B–D–F) and the edgy alterations (A♭, A♯, C♯, E).',
        audio: [
          {
            label: '♪ C7♯5 + Whole-Tone color',
            play: { kind: 'progression', chords: [[48, 52, 56, 58], [60, 62, 64, 66, 68, 70, 72]] }
          },
          {
            label: '♪ C7♭9 + Half–Whole (H–W) color',
            play: { kind: 'progression', chords: [[48, 52, 55, 58, 61], [60, 61, 63, 64, 66, 67, 69, 70]] }
          },
          {
            label: '♪ C°7 + Whole–Half (W–H) color',
            play: { kind: 'progression', chords: [[48, 51, 54, 57], [60, 62, 63, 65, 66, 68, 69, 71]] }
          }
        ]
      },
      {
        title: 'Symmetry Superpowers & Repertoire',
        body: 'There are only <strong>3 unique octatonic scales</strong> in all of music (just transpose C H–W up 3 semitones and you get the <em>exact same 8 notes</em>!). That means any melodic lick you memorize over <strong>C7♭9</strong> automatically works over <strong>E♭7♭9, G♭7♭9, and A7♭9</strong>—a massive shortcut in bebop and modern fusion! You’ll hear Whole-Tone dreams in Debussy and Thelonious Monk (“Brilliant Corners”), and fierce octatonic lines in Stravinsky (“Firebird”), Béla Bartók, and John Coltrane.',
        audio: [
          {
            label: '♪ Minor-3rd transposition trick: C7♭9 → E♭7♭9 → F♯7♭9 → A7♭9',
            play: { kind: 'progression', chords: [[48, 52, 58, 61], [51, 55, 61, 64], [54, 58, 64, 67], [57, 61, 67, 70]] }
          }
        ],
        tip: '<strong>Quick test:</strong> Forgot whether to use W–H or H–W on a dominant 7th? Start on the chord’s root and go up a <strong>half-step</strong> to grab the juicy <strong>♭9</strong>! That guarantees Half–Whole (H–W).'
      },
      {
        title: 'Check 1: Whole–Half vs. Half–Whole',
        quiz: {
          prompt: 'Which symmetrical scale (1–♭2–♯2–3–♯4–5–6–♭7) is built to fit jazz dominant 7♭9♯9♯11 chords?',
          options: [
            'Whole–Half (W–H) diminished',
            'Half–Whole (H–W) diminished',
            'Whole-Tone (W–W–W–W–W–W)',
            'Natural minor (Aeolian)'
          ],
          answer: 1,
          explain: 'Half–Whole (H–W) starts with a half-step (giving the ♭9), then stacks ♯9, major 3rd, ♯11, 5th, 13th, and ♭7—a complete jazz dominant altered palette!'
        }
      },
      {
        title: 'Check 2: Build the C Whole-Tone Scale Core',
        pianoQuiz: {
          prompt: 'Play the first 4 consecutive whole steps starting on C: C–D–E–F♯.',
          target: [60, 62, 64, 66],
          explain: 'Every adjacent pair in a Whole-Tone scale sits exactly 2 semitones apart. Continuing from F♯ gives G♯–A♯–C (6 unique notes total).'
        }
      }
    ]
  },

  'rm-counterpoint': {
    duration: '6 min',
    slides: [
      {
        title: 'Two Voices, One Living Conversation',
        body: 'In homophony, one melody stands in front while block chords back it up. <strong>Counterpoint</strong> (“note against note”) weaves two or more independent melodies so each voice feels singable on its own <em>and</em> harmonious together. The secret lies in how the two lines move relative to each other:<br>• <strong>Contrary motion</strong>: opposite directions (one rises, one falls) — maximum clarity and independence!<br>• <strong>Oblique motion</strong>: one holds steady while the other moves — creates gentle anchor and tension.<br>• <strong>Similar motion</strong>: same direction, different intervals.<br>• <strong>Parallel motion</strong>: same direction, same interval (great in 3rds & 6ths; dangerous in 5ths & octaves).',
        audio: [
          {
            label: '♪ Contrary motion (voices breathe apart & together)',
            play: { kind: 'progression', chords: [[60, 72], [62, 71], [64, 69], [65, 67], [64, 69], [62, 71], [60, 72]] }
          },
          {
            label: '♪ Oblique motion (pedal C below a moving melody)',
            play: { kind: 'progression', chords: [[60, 64], [60, 65], [60, 67], [60, 69], [60, 67], [60, 64]] }
          }
        ],
        tip: 'Whenever you write a bass line beneath a rising vocal melody, try walking the bass <strong>downward</strong>—your arrangement immediately sounds twice as wide and intentional!'
      },
      {
        title: 'Consonance, Dissonance & Why Parallel 5ths Disappear',
        body: 'Species counterpoint sorts intervals into three families:<br>• <strong>Perfect consonances</strong> (Unison, 5th, 8ve): hollow, strong anchors—use at beginnings and endings.<br>• <strong>Imperfect consonances</strong> (3rds & 6ths): warm, sweet, singable—the backbone of two-voice counterpoint!<br>• <strong>Dissonances</strong> (2nds, 4ths, 7ths, tritones): tension that begs to resolve by step.<br>Why do classical teachers ban <strong>parallel 5ths and octaves</strong>? Because perfect intervals fuse acoustically in the ear’s overtone series—when two voices slide together in 5ths or 8ves, they stop sounding like two people talking and merge into one fat organ pipe.',
        staff: { midis: [60, 64, 62, 65, 64, 67], stacked: false, clef: 'treble' },
        audio: [
          {
            label: '♪ Sweet parallel 3rds (rich & independent)',
            play: { kind: 'progression', chords: [[60, 64], [62, 65], [64, 67], [65, 69], [64, 67], [62, 65], [60, 64]] }
          },
          {
            label: '♪ Hollow parallel 5ths (voices fuse together)',
            play: { kind: 'progression', chords: [[60, 67], [62, 69], [64, 71], [65, 72]] }
          }
        ]
      },
      {
        title: 'Compare: Static Block Chords vs. Contrapuntal Independence',
        body: 'Hear how a plain I–IV–V–I progression wakes up when you sculpt the bass against the soprano using <strong>contrary motion</strong> and a smooth <strong>suspension</strong> (holding a note across the chord change so it briefly clashes before resolving down a step). The suspension is counterpoint’s crown jewel: <em>preparation → dissonance → resolution</em>.',
        audio: [
          {
            label: '♪ Plain parallel block motion',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 65, 69, 72], [55, 67, 71, 74], [48, 60, 64, 67]] }
          },
          {
            label: '♪ Contrary motion with a 4–3 suspension',
            play: { kind: 'progression', chords: [[48, 64], [50, 62], [53, 60], [55, 60], [55, 59], [48, 60]] }
          }
        ]
      },
      {
        title: 'Bach to Modern Jazz & Pop Arrangements',
        body: 'Counterpoint isn’t locked in 1720! Listen to Bach’s <em>Two-Part Inventions</em> for pure melodic choreography, then hear the exact same principle inside a Beatles bassline (Paul McCartney’s walking counter-melodies), a jazz piano left hand weaving beneath a right-hand solo, or two guitars trading lines in opposite registers. Keep your lines <strong>rhythmically complementary</strong> too: when the top voice sustains a long note, let the lower voice move—and vice versa.',
        audio: [
          {
            label: '♪ Classical cadence (contrary into unison/8ve)',
            play: { kind: 'progression', chords: [[50, 65], [55, 62], [55, 59], [48, 60]] }
          }
        ],
        tip: '<strong>Quick fix for muddy piano writing:</strong> If your two hands feel tangled or boring, apply two rules: (1) aim for at least 60% <strong>contrary motion</strong>, and (2) approach every 8ve or 5th from opposite directions rather than jumping into it together.'
      },
      {
        title: 'Check 1: Identify Melodic Motion',
        quiz: {
          prompt: 'If the soprano moves G → F → E while the bass moves C → D → E, what type of motion is this?',
          options: [
            'Parallel motion',
            'Oblique motion',
            'Contrary motion',
            'Static drone'
          ],
          answer: 2,
          explain: 'The soprano descends (G→F→E) while the bass ascends (C→D→E). Moving in opposite directions is contrary motion—the clearest way to keep two voices independent!'
        }
      },
      {
        title: 'Check 2: Voice a 4–3 Suspension Resolution',
        quiz: {
          prompt: 'Over a G bass note (V chord in C major), a held C creates a tense 4th above the bass. Which note resolves that 4–3 suspension classically?',
          options: [
            'Up a whole step to D',
            'Down a half-step to B (the 3rd of G)',
            'Up a tritone to F♯',
            'Hold C permanently'
          ],
          answer: 1,
          explain: 'Suspensions resolve downward by step! C (4th above G) relaxes down a half-step to B (3rd above G), turning tension into sweet consonance.'
        }
      }
    ]
  },

  'rm-guide-tones': {
    duration: '6 min',
    slides: [
      {
        title: 'The Invisible Thread: 3rds & 7ths',
        body: 'In a sea of chord symbols, the <strong>3rd and 7th (guide tones)</strong> are the DNA of functional harmony. The root says <em>where</em> you are; the 5th is mostly acoustic reinforcement; but the <strong>3rd</strong> tells the ear major vs. minor, and the <strong>7th</strong> tells the ear stable (maj7) vs. urgent (♭7). Better yet, whenever chords descend by fifths (like <strong>ii–V–I</strong> or “Autumn Leaves”), the 3rd and 7th automatically trade places by holding still or stepping just <strong>one half-step</strong>!',
        audio: [
          {
            label: '♪ Just guide tones: Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[60, 65], [59, 65], [59, 64]] }
          },
          {
            label: '♪ Same guide tones with walking bass',
            play: { kind: 'progression', chords: [[50, 60, 65], [55, 59, 65], [48, 59, 64]] }
          }
        ],
        tip: 'Practice comping an entire jazz standard playing <strong>ONLY roots in your left hand and 3rd + 7th in your right hand</strong>. You’ll be shocked how complete, rich, and crystal-clear the harmony sounds!'
      },
      {
        title: 'Exact Note-by-Note Guide-Tone Resolution',
        body: 'Track both guide-tone voices across a <strong>ii–V–I in C major</strong>:<br>• <strong>Dm7</strong>: <strong>C</strong> (7th) & <strong>F</strong> (3rd)<br>• <strong>G7</strong>: <strong>B</strong> (3rd — C drops ½ step!) & <strong>F</strong> (7th — holds steady!)<br>• <strong>Cmaj7</strong>: <strong>B</strong> (7th — holds steady!) & <strong>E</strong> (3rd — F drops ½ step!)<br>Notice the gorgeous alternating pattern: <strong>7th → 3rd → 7th → 3rd</strong>. Every single chord change requires at most <em>one half-step of finger movement</em>.',
        staff: { midis: [60, 65, 59, 65, 59, 64], stacked: false, clef: 'treble' },
        audio: [
          {
            label: '♪ Top line (3→7→3): F → F → E',
            play: { kind: 'scale', midis: [65, 65, 64] }
          },
          {
            label: '♪ Lower line (7→3→7): C → B → B',
            play: { kind: 'scale', midis: [60, 59, 59] }
          }
        ]
      },
      {
        title: 'Compare: Jumpy Root-Position Chords vs. Minimalist Shells',
        body: 'Listen to the difference between slapping root-position chords up and down the keyboard versus anchoring two tight guide tones in the center register. The jumpy version sounds disjointed and amateur; the guide-tone version glides like velvet and leaves generous sonic space for a vocalist, horn, or solo melody.',
        audio: [
          {
            label: '♪ Jumpy root-position: Am7 → Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[45, 48, 52, 55], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]] }
          },
          {
            label: '♪ Smooth guide-tone shells: Am7 → Dm7 → G7 → Cmaj7',
            play: { kind: 'progression', chords: [[45, 60, 67], [50, 60, 65], [55, 59, 65], [48, 59, 64]] }
          }
        ]
      },
      {
        title: 'Guide-Tone Soloing & Multi-Key Fluency',
        body: 'Horn players and vocalists build unforgettable solos by targeting guide tones directly on beat 1 or 3 of each chord change. In <strong>F major (Gm7 → C7 → Fmaj7)</strong>, your two tiny guide lines are <strong>F→E→E</strong> and <strong>B♭→B♭→A</strong>. In <strong>B♭ major (Cm7 → F7 → B♭maj7)</strong>, they are <strong>B♭→A→A</strong> and <strong>E♭→E♭→D</strong>. Even over a rapid bebop bridge, connecting 7th→3rd half-step drops guarantees your solo always outlines the exact harmony—zero guesswork!',
        audio: [
          {
            label: '♪ Full circle of fifths via guide tones (Em7–A7–Dm7–G7–Cmaj7)',
            play: { kind: 'progression', chords: [[52, 62, 67], [57, 61, 67], [50, 60, 65], [55, 59, 65], [48, 59, 64]] }
          }
        ],
        tip: '<strong>Two positions to memorize:</strong> Shell A puts the <strong>3rd on the bottom</strong> (Cmaj7: E–B), Shell B puts the <strong>7th on the bottom</strong> (Cmaj7: B–E). Alternate A→B→A→B around the circle of fifths!'
      },
      {
        title: 'Check 1: Track the 7th → 3rd Resolution',
        quiz: {
          prompt: 'In a descending-fifths ii–V–I in F major (Gm7 → C7 → Fmaj7), what happens to the 7th of Gm7 (F) when moving to C7?',
          options: [
            'It jumps up a 5th to C',
            'It drops a half-step to E (the 3rd of C7)',
            'It holds as a common tone (7th of C7)',
            'It drops a whole step to E♭'
          ],
          answer: 1,
          explain: 'Across falling fifths, the 7th of the first chord always resolves down a half-step to become the 3rd of the next chord (F → E in C7), while the 3rd (B♭) holds to become the new 7th!'
        }
      },
      {
        title: 'Check 2: Build the G7 Guide-Tone Shell',
        pianoQuiz: {
          prompt: 'Play the rootless G7 guide-tone tritone with the 3rd on the bottom: B–F.',
          target: [59, 65],
          explain: 'B (3rd) and F (♭7) are the exact guide tones of G7—just those two pitches instantly pull the ear toward Cmaj7’s E and B!'
        }
      }
    ]
  },

  'rm-slash': {
    duration: '5 min',
    slides: [
      {
        title: 'Decoupling the Bass from the Chord Above',
        body: 'In a <strong>slash chord</strong> like <code>G/C</code>, the letter <em>left</em> of the slash is the upper chord (G major: G–B–D) and the letter <em>right</em> of the slash is the bass note (C). Slash chords unlock three completely different musical superpowers:<br>• <strong>Inversions</strong> (bass is a chord tone, e.g., <strong>C/E</strong> or <strong>G/B</strong> for smooth bass lines)<br>• <strong>Pedal points</strong> (bass stays locked while chords float overhead, e.g., <strong>C → F/C → G/C → C</strong>)<br>• <strong>Upper-structure polychords</strong> (bass is <em>not</em> in the triad, creating rich modern hybrids like <strong>F/G = G9sus4</strong>).',
        audio: [
          {
            label: '♪ C pedal bass: C → F/C → G/C → C',
            play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71, 74], [60, 64, 67]] }
          },
          {
            label: '♪ Gospel/Pop hybrid: F/G (G9sus4) → Cmaj9',
            play: { kind: 'progression', chords: [[55, 65, 69, 72], [48, 64, 67, 71, 74]] }
          }
        ],
        tip: 'Read every slash chord bottom-up: <strong>“G over C”</strong> = play C in the bass, then build a clean G major triad above it!'
      },
      {
        title: 'Exact Anatomy of the G/C Pedal & Stepwise Inversions',
        body: 'Look closely at <strong>G/C</strong> voiced <code>C–G–B–D</code> (<code>[60, 67, 71, 74]</code>). Because G major sits over C, that chord actually functions as a sparkling <strong>Cmaj9 (no 3rd)</strong> suspended with intense expectation! The <strong>D</strong> creates a bright 9th shimmer against the C bass, while the <strong>B</strong> pulls softly upward to C. Contrast that with a classic <strong>first-inversion slash chord</strong> like <strong>G/B</strong> connecting C and Am: the bass glides smoothly down <strong>C → B → A</strong> instead of leaping.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 67, 71, 74], rootMidi: 60 },
        audio: [
          {
            label: '♪ G/C voiced C–G–B–D',
            play: { kind: 'chord', midis: [60, 67, 71, 74] }
          },
          {
            label: '♪ Smooth descending bass: C → G/B → Am → C/G → F',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [47, 59, 62, 67], [45, 60, 64, 69], [43, 60, 64, 67], [41, 60, 65, 69]] }
          }
        ]
      },
      {
        title: 'Compare: Moving Bass vs. Hypnotic Pedal Tension',
        body: 'Hear how locking the bass on a <strong>C pedal</strong> transforms an ordinary I–IV–V–I progression into a towering, atmospheric crescendo (think Van Halen’s “Jump,” “Your Song,” or Bach’s monumental organ toccatas). The unchanged bass note acts like an anchor in rushing water—each shifting chord above rubs harder against it until the final return to C feels deeply earned.',
        audio: [
          {
            label: '♪ Standard moving bass: C → F → G → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [53, 65, 69, 72], [55, 67, 71, 74], [48, 60, 64, 67]] }
          },
          {
            label: '♪ C pedal bass: C → F/C → G/C → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 60, 65, 69], [48, 60, 67, 71, 74], [48, 60, 64, 67]] }
          }
        ]
      },
      {
        title: 'The Secret Pop Shortcut: Triad-Over-Bass Voicings',
        body: 'Modern keyboardists rarely spell giant chord symbols when a simple slash chord is faster to read! Memorize these three instant upgrades in C major:<br>• <strong>F/G</strong> = silky <strong>G9sus4</strong> (the single most iconic pop/gospel V chord)<br>• <strong>Em/C</strong> = effortless <strong>Cmaj7</strong> (C–E–G–B) with zero mental gymnastics<br>• <strong>Dm/G</strong> = mellow <strong>G11 (no 3rd)</strong>.<br><strong>Pitfall:</strong> When reading <strong>G/C</strong> with a bass player, leave the C to the bassist and keep your right hand cleanly on G–B–D—don’t double the muddy low bass note yourself!',
        audio: [
          {
            label: '♪ Pop ballad magic: C → F/G → Em/C → Dm/G → C',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [55, 65, 69, 72], [48, 64, 67, 71], [55, 62, 65, 69], [48, 60, 64, 67]] }
          }
        ],
        tip: 'Always write bass-line voice leading first! If your progression leaps awkwardly between roots, check whether placing a <strong>3rd or 5th in the bass</strong> (like <strong>C/E → F</strong> or <strong>D/F♯ → G</strong>) turns a clunky jump into a singing bass line.'
      },
      {
        title: 'Check 1: Decode an Upper-Structure Slash Chord',
        quiz: {
          prompt: 'When you play a clean F major triad (F–A–C) over a G bass note (written F/G), what rich jazz/pop chord do you create?',
          options: [
            'Gmaj7',
            'G9sus4 (7th, 9th, and 11th/4th above G)',
            'F diminished',
            'Cmaj7'
          ],
          answer: 1,
          explain: 'Relative to G, F is the ♭7, A is the 9th, and C is the 4th/sus4. So F/G is instant shorthand for the shimmering gospel/pop G9sus4 chord!'
        }
      },
      {
        title: 'Check 2: Play the Iconic G/C Voicing',
        pianoQuiz: {
          prompt: 'Build G/C with the C pedal bass and full G major triad (including the D): C–G–B–D.',
          target: [60, 67, 71, 74],
          explain: 'C–G–B–D anchors the tonic C beneath G major, creating shimmering Cmaj9-like anticipation before releasing cleanly back home.'
        }
      }
    ]
  },

  'rm-dim-pass': {
    duration: '5 min',
    slides: [
      {
        title: 'Chromatic Stepping Stones Between Whole Steps',
        body: 'Whenever two diatonic chords sit a <strong>whole step apart</strong>—like <strong>C → Dm7</strong> or <strong>Dm7 → Em7</strong>—there is a chromatic gap sitting between their roots. Slip a <strong>diminished 7th chord (°7)</strong> into that gap and you create a seamless rising chromatic bass line: <strong>C → C♯°7 → Dm7</strong>. Why does it pull so irresistibly? Because <strong>C♯°7</strong> shares almost every note with <strong>A7♭9 (V/ii)</strong>—it is literally a rootless secondary dominant in disguise!',
        audio: [
          {
            label: '♪ Ascending bridge: C → C♯°7 → Dm7 → D♯°7 → Em7',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 62, 65, 69], [51, 63, 66, 69, 72], [52, 64, 67, 71]] }
          }
        ],
        tip: 'Three kinds of passing °7 chords exist: <strong>Ascending</strong> (C → C♯°7 → Dm7, strongest leading-tone pull), <strong>Descending</strong> (Em7 → E♭°7 → Dm7, smooth noir slide), and <strong>Common-tone</strong> (C → C°7 → C, shimmering sigh that returns right back to C!).'
      },
      {
        title: 'Exact Symmetry & Voice Leading of C♯°7 → Dm7',
        body: 'Every note of a diminished 7th chord is stacked strictly in <strong>minor 3rds</strong> (3 semitones apart: <code>C♯–E–G–B♭</code>). That perfect symmetry creates magnetic tension into Dm7 (<code>D–F–A–C</code>):<br>• <strong>C♯</strong> rises ½ step → <strong>D</strong> (root of Dm7)<br>• <strong>E</strong> rises ½ step → <strong>F</strong> (3rd of Dm7)<br>• <strong>G</strong> rises ½ step → <strong>A</strong> (5th of Dm7) — or holds/drops<br>• <strong>B♭</strong> resolves down ½ step → <strong>A</strong> (or up to C).<br>Because it is built entirely of minor 3rds, every single pitch behaves like a spring loaded just a half-step away from Dm7.',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 64, 67, 70], rootMidi: 61, preferFlats: true },
        audio: [
          {
            label: '♪ C♯°7 (C♯–E–G–B♭) → Dm7 (D–F–A–C)',
            play: { kind: 'progression', chords: [[61, 64, 67, 70], [62, 65, 69, 72]] }
          },
          {
            label: '♪ Compare with rootless A7♭9 → Dm7',
            play: { kind: 'progression', chords: [[57, 61, 64, 67, 70], [50, 62, 65, 69]] }
          }
        ]
      },
      {
        title: 'Compare: Plain Diatonic Climb vs. Chromatic °7 Lift',
        body: 'Listen to how gospel pianists, Broadway arrangers, and jazz organists turn a plain four-chord loop into a moving sidewalk. Stepping straight from <strong>C → Dm7 → Em7</strong> feels flat; weaving <strong>C♯°7</strong> and <strong>D♯°7</strong> between them turns every measure into a rolling wave of tension and release. Then try the descending version (<strong>Em7 → E♭°7 → Dm7 → D♭°7 → C</strong>) for vintage 1930s swing elegance!',
        audio: [
          {
            label: '♪ Plain diatonic: C → Dm7 → Em7 → F',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [50, 60, 65, 69], [52, 62, 67, 71], [53, 60, 65, 69]] }
          },
          {
            label: '♪ With passing °7: C → C♯°7 → Dm7 → D♯°7 → Em7',
            play: { kind: 'progression', chords: [[48, 60, 64, 67], [49, 61, 64, 67, 70], [50, 60, 65, 69], [51, 63, 66, 69, 72], [52, 62, 67, 71]] }
          },
          {
            label: '♪ Descending noir: Em7 → E♭°7 → Dm7 → G7 → C',
            play: { kind: 'progression', chords: [[52, 62, 67, 71], [51, 60, 66, 69], [50, 60, 65, 69], [55, 59, 62, 65], [48, 60, 64, 67]] }
          }
        ]
      },
      {
        title: 'Only 3 Diminished Chords Exist (and When to Use Them)',
        body: 'Because the octave has 12 semitones divided evenly into 3-semitone minor 3rds, there are literally <strong>only 3 unique diminished 7th chords</strong> on the entire piano:<br>1. <strong>C°7</strong> (= E♭°7 = F♯°7 = A°7)<br>2. <strong>C♯°7</strong> (= E°7 = G°7 = B♭°7)<br>3. <strong>D°7</strong> (= F°7 = A♭°7 = B°7).<br>That means mastering just three shapes gives you every passing diminished chord in all 12 keys! In gospel, the <strong>♭III°7</strong> (E♭°7) stepping down to ii, or <strong>♯IV°7</strong> (F♯°7) stepping up to V/C (C/G), is pure Sunday-morning gold.',
        audio: [
          {
            label: '♪ Gospel walk: F → F♯°7 → C/G → G7 → C',
            play: { kind: 'progression', chords: [[53, 60, 65, 69], [54, 60, 63, 66, 69], [55, 60, 64, 67], [55, 59, 62, 65], [48, 60, 64, 67]] }
          }
        ],
        tip: '<strong>Pitfall:</strong> Keep passing °7 chords short (usually 1 or 2 beats on a weak beat). Holding a diminished 7th too long stalls forward motion unless you specifically want a dramatic silent-movie cliffhanger!'
      },
      {
        title: 'Check 1: The Dominant-Disguise Secret',
        quiz: {
          prompt: 'Which secondary dominant 7♭9 chord contains the exact same four upper notes as C♯°7 (C♯–E–G–B♭)?',
          options: [
            'G7♭9',
            'A7♭9 (V/ii)',
            'E7♭9 (V/vi)',
            'D7♭9 (V/V)'
          ],
          answer: 1,
          explain: 'A7♭9 is spelled A–C♯–E–G–B♭. Drop the root A and you are left with C♯–E–G–B♭ (C♯°7)—which is why C♯°7 resolves so naturally straight into Dm7!'
        }
      },
      {
        title: 'Check 2: Build the Passing C♯°7 Chord',
        pianoQuiz: {
          prompt: 'Build C♯°7 (root + stacked minor 3rds): C♯–E–G–B♭.',
          target: [61, 64, 67, 70],
          explain: 'Every note sits 3 semitones apart (C♯–E–G–B♭), acting as a silky chromatic bridge between C and Dm7.'
        }
      }
    ]
  },

  'rm-quartal': {
    duration: '6 min',
    slides: [
      {
        title: 'Escaping the 3rd: Stacking Perfect 4ths',
        body: 'Traditional harmony is <strong>tertian</strong>—it stacks 3rds (C–E–G–B). <strong>Quartal harmony</strong> breaks that mold by stacking <strong>Perfect 4ths</strong> (5 semitones apart: e.g., <strong>D–G–C–F</strong>). Because 4ths lack the obvious major/minor third glow, quartal chords sound <em>open, architectural, hovering, and modern</em>. Jazz pianists like McCoy Tyner (with John Coltrane) and Bill Evans (on Miles Davis’s <em>Kind of Blue</em>) used quartal voicings to float above modal vamps for minutes without sounding repetitive.',
        audio: [
          {
            label: '♪ Stacked 4ths: D–G–C–F',
            play: { kind: 'chord', midis: [62, 67, 72, 77] }
          },
          {
            label: '♪ Classic “So What” chord (4ths + top major 3rd: E–A–D–G–B)',
            play: { kind: 'chord', midis: [52, 57, 62, 67, 71] }
          }
        ],
        tip: 'Notice that classic modal voicings often cap three 4ths with a single <strong>major 3rd on top</strong> (the Bill Evans “So What” chord: <strong>E–A–D–G–B</strong> = Em11), giving it crystalline focus!'
      },
      {
        title: 'Mechanics: Planing Quartal Voicings Inside a Mode',
        body: 'Because a diatonic scale like <strong>D Dorian</strong> (all white keys!) is full of Perfect 4ths, you can slide a 3-note quartal shape smoothly up and down the scale—a technique called <strong>diatonic planing</strong>. Watch the left-hand shape climb D Dorian:<br>• <strong>D–G–C</strong> (1–4–♭7)<br>• <strong>E–A–D</strong> (2–5–1)<br>• <strong>F–B–E</strong> (♭3–6–2 — notice the spicy tritone F–B!)<br>• <strong>G–C–F</strong> (4–♭7–♭3).<br>Every single voicing belongs 100% to D Dorian, yet gliding them side-by-side creates instant modal momentum.',
        piano: { startMidi: 50, octaves: 2, highlights: [62, 67, 72, 64, 69, 74], rootMidi: 50 },
        audio: [
          {
            label: '♪ Planing D Dorian in 4ths (with D pedal)',
            play: { kind: 'progression', chords: [[50, 62, 67, 72], [50, 64, 69, 74], [50, 65, 71, 76], [50, 67, 72, 77]] }
          }
        ]
      },
      {
        title: 'Compare: Tertian Dm7 vs. Modern Quartal Space',
        body: 'Hear why modal jazz abandoned traditional stacked-3rd chords over long static vamps. Close-position <strong>Dm7 (D–F–A–C)</strong> feels settled and boxy; open <strong>quartal voicings (D–G–C–F / E–A–D–G)</strong> feel like wide mountain air, inviting the soloist to roam freely across the entire mode without bumping into rigid functional expectations.',
        audio: [
          {
            label: '♪ Standard tertian Dm7 (D–F–A–C)',
            play: { kind: 'chord', midis: [62, 65, 69, 72] }
          },
          {
            label: '♪ Quartal voicing (D–G–C–F)',
            play: { kind: 'chord', midis: [62, 67, 72, 77] }
          },
          {
            label: '♪ Modal vamp: Dm11 “So What” → Em11 (planing up a step)',
            play: { kind: 'progression', chords: [[50, 57, 62, 67, 71], [52, 59, 64, 69, 72], [50, 57, 62, 67, 71]] }
          }
        ]
      },
      {
        title: 'Applications Beyond Jazz: Film Scores, Neo-Soul & Ravel',
        body: 'Quartal harmony isn’t just for 1960s jazz! Impressionists like Ravel and Debussy bathed piano textures in parallel 4ths; film composers use stacked 4ths in horns for vast sci-fi and heroic vistas (because open 4ths imply neither happy nor sad); neo-soul and lo-fi keyboardists drop quartal voicings over a pulsing bass for instant atmospheric warmth. Try stacking <strong>3 notes in 4ths</strong> in your left hand over <em>any</em> minor 7th chord (starting on the root, 5th, or ♭7) to unlock instant modern flavor.',
        audio: [
          {
            label: '♪ Open heroic 4ths rising over pedal C',
            play: { kind: 'progression', chords: [[48, 60, 65, 70], [48, 62, 67, 72], [48, 64, 69, 74], [48, 67, 72, 77]] }
          }
        ],
        tip: '<strong>Pitfall:</strong> Don’t stack 4ths indiscriminately below <strong>C3</strong>—the low overtones become dark and muddy. Start your lowest 4th around E3–G3, or anchor a single open bass root/5th beneath clean quartal stacks higher up!'
      },
      {
        title: 'Check 1: Anatomy of the “So What” Voicing',
        quiz: {
          prompt: 'How is the iconic 5-note Bill Evans “So What” chord (E–A–D–G–B) stacked from bottom to top?',
          options: [
            'Four stacked major 3rds',
            'Three Perfect 4ths topped by one major 3rd',
            'Alternating tritones and minor 2nds',
            'Four stacked Perfect 5ths'
          ],
          answer: 1,
          explain: 'E→A (P4), A→D (P4), D→G (P4), and G→B (M3) creates an open, glowing Em11 sound that works beautifully as a modern minor-chord voicing!'
        }
      },
      {
        title: 'Check 2: Build a Pure Quartal Stack',
        pianoQuiz: {
          prompt: 'Stack four notes strictly in Perfect 4ths (5 semitones apart) starting on D: D–G–C–F.',
          target: [62, 67, 72, 77],
          explain: 'D (62) → G (67) → C (72) → F (77): each step jumps 5 semitones (a Perfect 4th), giving that unmistakable wide-open McCoy Tyner texture.'
        }
      }
    ]
  },

  'rm-odd-meters': {
    duration: '6 min',
    slides: [
      {
        title: 'Group Into 2s and 3s—Never Count Robotically',
        body: 'Odd time signatures feel awkward only when you count them as a flat string of numbers (“1-2-3-4-5-6-7”). Master drummers and composers <strong>feel odd meters as asymmetric dances built from tiny 2-beat and 3-beat cells</strong>:<br>• <strong>5/4</strong> = <strong>3+2</strong> (“Take Five”: <strong>ONE</strong>-two-three, <strong>FOUR</strong>-five) or <strong>2+3</strong> (“Mission: Impossible”)<br>• <strong>7/8</strong> = <strong>2+2+3</strong> (short-short-LONG), <strong>3+2+2</strong> (LONG-short-short), or <strong>2+3+2</strong> (short-LONG-short).<br>Notice how the final “3” in 2+2+3 feels like a slight buoyant lean right before beat 1 resets!',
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
        tip: 'Instead of counting numbers in fast 7/8, say syllables: <strong>“TA-ka TA-ka TA-ka-ta”</strong> (2+2+3) or <strong>“PI-no PI-no SO-na-ta”</strong>. Your body immediately grooves to the uneven lilt!'
      },
      {
        title: 'How Subdivisions & Accents Shape the Feel',
        body: 'Exact same <strong>7/8</strong> measure, two completely different physical sensations! Moving the secondary accents shifts where gravity lands:<br>• <strong>2 + 2 + 3</strong>: builds forward momentum into a hanging tail at the end of the bar (classic Balkan folk dances and modern prog/jazz 7/8 grooves).<br>• <strong>3 + 2 + 2</strong>: launches heavy right on beat 1 with a wider stride, then snaps home with two quick steps.<br>The golden rule of odd-meter writing: <strong>keep your bass ostinato locked to the exact grouping</strong> so listeners never lose the downbeat.',
        audio: [
          {
            label: '♪ 7/8 as 2 + 2 + 3',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 136, subdivision: 2 }
          },
          {
            label: '♪ 7/8 as 3 + 2 + 2',
            play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 1], bpm: 136, subdivision: 2 }
          }
        ]
      },
      {
        title: 'Compare: 5/4 (3+2) vs. 5/4 (2+3) & 9/8 (2+2+2+3)',
        body: 'Swap the two cells of 5/4 and the groove flips instantly: Dave Brubeck’s <strong>3+2</strong> swings with a relaxed jazzy roll, while <strong>2+3</strong> kicks forward with spy-thriller urgency. And once you know 2s and 3s, <em>any</em> complex meter yields instantly—even <strong>9/8</strong> as a dazzling Turkish/Bulgarian <strong>2+2+2+3</strong> (“Blue Rondo à la Turk”) or <strong>11/8</strong> as <strong>3+3+3+2</strong>!',
        audio: [
          {
            label: '♪ 5/4 as 3 + 2 (relaxed swing)',
            play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1], bpm: 124 }
          },
          {
            label: '♪ 5/4 as 2 + 3 (urgent drive)',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 1, 3, 1, 2, 1, 1], bpm: 124 }
          },
          {
            label: '♪ 9/8 as 2 + 2 + 2 + 3 (“Blue Rondo”)',
            play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 2, 1, 2, 1, 1], bpm: 148, subdivision: 2 }
          }
        ]
      },
      {
        title: 'Polyrhythms & Hemiola: Two Grooves at Once',
        body: 'A <strong>polyrhythm</strong> layers two steady pulse speeds inside the exact same span of time. The gateway polyrhythm is <strong>3 against 2 (3:2)</strong>: find their least common multiple (<strong>6</strong>). Count 1-2-3-4-5-6:<br>• The <strong>3-pulse</strong> strikes on <strong>1, 3, 5</strong><br>• The <strong>2-pulse</strong> strikes on <strong>1, 4</strong>.<br>Together they form the exact composite rhythm: <strong>BOTH – right – left – right</strong> (say <em>“Nice cup of tea”</em>!). When a composer temporarily groups 3/4 time into twos (or 6/8 into threes), that shifting cross-rhythm is called a <strong>hemiola</strong>—beloved from Brahms to West Side Story (“America”: <em>I like to be in A-mer-i-ca</em> = 3+3 → 2+2+2!).',
        audio: [
          {
            label: '♪ 3:2 composite groove (1,3,4,5 of 6)',
            play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 1, 0, 3, 0, 1, 2, 1, 0], bpm: 112, subdivision: 2 }
          }
        ],
        tip: '<strong>Practice drill:</strong> Loop 5/4 or 7/8 with a steady left-hand vamp while your right hand plays a simple 3-note melody. Physical repetition dissolves the weirdness in under 5 minutes!'
      },
      {
        title: 'Check 1: Asymmetric Grouping Math',
        quiz: {
          prompt: 'Which grouping of twos and threes adds up cleanly to a 7/8 bar with a long buoyant finish?',
          options: [
            '3 + 3 + 2',
            '2 + 2 + 3',
            '2 + 3 + 3',
            '3 + 3'
          ],
          answer: 1,
          explain: '2 + 2 + 3 = 7 eighth notes (short–short–LONG), placing the widest pulse right at the end of the bar so it lifts naturally back into beat 1.'
        }
      },
      {
        title: 'Check 2: Polyrhythm 3:2 Subdivision Grid',
        quiz: {
          prompt: 'To map a 3-against-2 (3:2) polyrhythm accurately onto a 6-beat grid, on which counts does the 2-pulse land?',
          options: [
            'Counts 1 and 3',
            'Counts 1 and 4',
            'Counts 1 and 5',
            'Counts 2 and 6'
          ],
          answer: 1,
          explain: 'On a 6-subdivision grid, the 2-pulse splits 6 evenly into two halves (counts 1 and 4), while the 3-pulse splits 6 evenly into three thirds (counts 1, 3, and 5). Together: 1, 3, 4, 5!'
        }
      }
    ]
  }
};
