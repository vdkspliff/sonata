/**
 * Sonata — Intermediate (L2) Interactive Lessons (15 handcrafted lessons)
 * Phase 3: Chords, Progressions & Movement (8 lessons)
 * Phase 4: Color, Atmosphere & Vocal Melody (7 lessons)
 *
 * Ear-first 6-slide loop on every lesson:
 *   1. Vibe Hook  2. The Single Mechanic  3. A/B Ear Contrast
 *   4. Modern Writing / Vocal / Keyboard Application  5. Check 1  6. Check 2
 */

export const LESSONS_L2 = {
  /* =========================================================================
   * PHASE 3 — CHORDS, PROGRESSIONS & MOVEMENT
   * ========================================================================= */

  'rm-maj-min-triad': {
    duration: '5 min',
    slides: [
      {
        title: 'One finger flips the entire sky',
        body: 'Play two three-note chords back to back. Same bottom note, same top note, completely different emotional universe. The first feels sunlit, open, and direct; the second drops a shadow straight across the room. That instant mood shift comes from moving just <strong>one single note</strong> in the middle by one half-step.',
        audio: [
          { label: '♪ C Major (open, sunlit)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ C minor (shadowed, moody)', play: { kind: 'chord', midis: [60, 63, 67] } },
          { label: '♪ Back and forth: C ↔ Cm', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67], [60, 64, 67], [60, 63, 67]] } }
        ]
      },
      {
        title: 'The formula: 4+3 vs. 3+4',
        body: 'Every major and minor triad stacks a <strong>root (1)</strong>, a <strong>3rd</strong>, and a <strong>perfect 5th (5)</strong>. Because the 5th is locked at 7 semitones above the root, the 3rd in the middle decides the entire mood:<br>• <strong>Major triad (1–3–5): 4 + 3 semitones</strong> — bright major 3rd on the bottom (4), minor 3rd on top (3).<br>• <strong>Minor triad (1–♭3–5): 3 + 4 semitones</strong> — minor 3rd on the bottom (3), major 3rd on top (4).<br><br>Notice the C major triad on the keys: <strong>C – E – G</strong> (4 steps, then 3 steps).',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67], rootMidi: 60 },
        audio: [
          { label: '♪ C Major arpeggiated (C–E–G)', play: { kind: 'scale', midis: [60, 64, 67] } },
          { label: '♪ C Major stacked', play: { kind: 'chord', midis: [60, 64, 67] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Same root, opposite light',
        body: 'Lock the difference into your ear by comparing Major and minor from the <strong>exact same root</strong>. Feel how the outer shell (<strong>C and G</strong>) stays rock solid while the middle voice melts down a half-step from <strong>E → E♭</strong> (and on A, from <strong>C♯ → C</strong>).',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 67], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ C Major (C–E–G)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ C minor (C–E♭–G)', play: { kind: 'chord', midis: [60, 63, 67] } },
          { label: '♪ A Major (A–C♯–E)', play: { kind: 'chord', midis: [57, 61, 64] } },
          { label: '♪ A minor (A–C–E)', play: { kind: 'chord', midis: [57, 60, 64] } }
        ]
      },
      {
        title: 'Modern writing: Borrow the dark switch',
        body: 'In indie, shoegaze, and alt-rock, one of the most devastating harmonic tricks is turning a bright major chord minor right before going home (like <strong>C → F → Fm → C</strong>). Heavy guitar bands also lean on the root and 5th alone (a <em>power chord</em>) so distortion stays crushing and neutral, letting the <em>vocal melody</em> reveal whether the moment is major or minor.<br><br><strong>Practice drill:</strong> Play any major triad in your right hand, then lower the middle finger by one key. Sing all three notes top-to-bottom on “ah” to internalize the color of 3 vs. ♭3.',
        audio: [
          { label: '♪ C → F → Fm → C (bittersweet pull)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [65, 68, 72], [60, 64, 67]] } }
        ],
        tip: '<strong>Quick check:</strong> Never build minor triads by moving the root or the 5th. Keep the outer 1–5 frame frozen and only slide the 3rd down one half-step.'
      },
      {
        title: 'Check 1: Blind ear check — Major or Minor?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [62, 65, 69] } }
        ],
        quiz: {
          prompt: 'Is this triad <strong>Major</strong> or <strong>Minor</strong>?',
          options: [
            'Major triad (1 – 3 – 5)',
            'Minor triad (1 – ♭3 – 5)',
            'Power chord (1 – 5)',
            'Suspended 4th (1 – 4 – 5)'
          ],
          answer: 1,
          explain: 'That chord is D minor (D–F–A). The lowered minor 3rd (3 semitones up from the root) gives it its reflective, shadowed color.'
        }
      },
      {
        title: 'Check 2: Build C minor on the keys',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C minor triad (C – E♭ – G)</strong>.',
          target: [60, 63, 67],
          preferFlats: true,
          explain: 'C minor uses the 3+4 semitone formula: C (root), E♭ (3 semitones up), and G (7 semitones up).'
        }
      }
    ]
  },

  'rm-sus': {
    duration: '5 min',
    slides: [
      {
        title: 'No 3rd, pure open sky',
        body: 'What happens when you strip the emotional referee — the 3rd — right out of a chord? You get a <strong>suspended chord (sus)</strong>: neither happy nor sad, just glowing, wide-open tension hanging in midair. Clean indie guitars, dream-pop keys, and shoegaze swells live here because sus chords soak up reverb without ever sounding cheesy.',
        audio: [
          { label: '♪ Csus2 (airy, crystalline)', play: { kind: 'chord', midis: [60, 62, 67] } },
          { label: '♪ Csus4 (floaty, yearning)', play: { kind: 'chord', midis: [60, 65, 67] } },
          { label: '♪ Csus2 → Csus4 → C (the sigh)', play: { kind: 'progression', chords: [[60, 62, 67], [60, 65, 67], [60, 64, 67]] } }
        ]
      },
      {
        title: 'The formula: Replace the 3rd with 2 or 4',
        body: 'A sus chord literally <em>suspends</em> the 3rd and swaps in its next-door neighbor:<br>• <strong>sus2 = 1 – 2 – 5</strong> (e.g., <strong>Csus2 = C – D – G</strong>): bright, chimey, open.<br>• <strong>sus4 = 1 – 4 – 5</strong> (e.g., <strong>Csus4 = C – F – G</strong>): lush, pleading, pulls gently down toward the 3rd.<br><br>Because there is no 3rd or ♭3rd, a sus chord works smoothly inside either major <em>or</em> minor progressions.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Csus2 (C–D–G)', play: { kind: 'chord', midis: [60, 62, 67] } },
          { label: '♪ Csus4 (C–F–G)', play: { kind: 'chord', midis: [60, 65, 67] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Suspended vs. Settled',
        body: 'Listen to how much closer and more restrained <strong>sus4 → Major</strong> feels compared to a plain Major chord sitting still. That tiny half-step drop from <strong>F → E</strong> (4 → 3) acts like an exhale. Then hear <strong>sus2</strong> shimmer without demanding resolution at all.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Csus4 → C (4 settles to 3)', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
          { label: '♪ Csus2 → C (2 lifts into 3)', play: { kind: 'progression', chords: [[60, 62, 67], [60, 64, 67]] } },
          { label: '♪ Dsus2 → Dsus4 → D (indie classic)', play: { kind: 'progression', chords: [[62, 64, 69], [62, 67, 69], [62, 66, 69]] } }
        ]
      },
      {
        title: 'Modern writing: Hold the shimmer',
        body: 'Classic theory treats sus chords as temporary pit stops that must resolve to 1–3–5 right away. Modern alt-rock, post-rock, and shoegaze threw that rule out the window — bands loop <strong>Dsus2 → Asus4 → Esus4</strong> for entire verses so the chords blur into a hypnotic shimmer behind the vocal.<br><br><strong>Practice drill:</strong> Play a standard <strong>C → G → Am → F</strong> loop, but turn every chord into a <strong>sus2</strong> on the first two beats before settling onto the triad on beat 3. Notice how it instantly sounds wider and more modern.',
        audio: [
          { label: '♪ Dsus2 → Asus2 → Gsus2 (open wall)', play: { kind: 'progression', chords: [[62, 64, 69], [57, 59, 64], [55, 57, 62]] } }
        ],
        tip: '<strong>Vocal trick:</strong> Because sus chords have no 3rd, your voice can float freely across the open 5th — sing the 2 or 4 over a fuzz guitar drone for instant tension.'
      },
      {
        title: 'Check 1: Blind ear check — Which suspended chord?',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Which suspended chord did you hear resolving into C major?',
          options: [
            'Csus2 (1 – 2 – 5)',
            'Csus4 (1 – 4 – 5)',
            'C minor (1 – ♭3 – 5)',
            'C5 power chord (1 – 5)'
          ],
          answer: 1,
          explain: 'Csus4 (C–F–G) holds the 4th (F) one half-step above E, then sighs downward smoothly onto C major.'
        }
      },
      {
        title: 'Check 2: Build Csus4 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>Csus4 chord (C – F – G)</strong>.',
          target: [60, 65, 67],
          explain: 'Csus4 replaces the 3rd (E) with the 4th (F), keeping the root (C) and perfect 5th (G) anchored.'
        }
      }
    ]
  },

  'rm-diatonic': {
    duration: '6 min',
    slides: [
      {
        title: 'Seven chords that automatically belong together',
        body: 'Ever wonder how songwriters grab four chords in a row and they instantly sound like they grew from the same tree? They pulled them from one <strong>key</strong>. When you build a three-note triad on every note of a major scale using <em>only</em> notes from that scale, you unlock a built-in family of seven <strong>diatonic chords</strong>.',
        audio: [
          { label: '♪ All 7 diatonic chords in C Major', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } }
        ]
      },
      {
        title: 'The Roman numeral map: I ii iii IV V vi vii°',
        body: 'Uppercase Roman numerals mark <strong>major</strong> chords; lowercase mark <strong>minor</strong>; the circle (<strong>°</strong>) marks <strong>diminished</strong>. Every single major key follows the <em>exact same order</em>:<br><strong>I (Maj) · ii (min) · iii (min) · IV (Maj) · V (Maj) · vi (min) · vii° (dim)</strong><br><br>In C major (all white keys): <strong>C · Dm · Em · F · G · Am · B°</strong>. Climb the white keys below and watch every chord snap cleanly into place.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 71, 72, 74, 77], rootMidi: 60 },
        audio: [
          { label: '♪ I–ii–iii–IV–V–vi–vii° (C → B°)', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76], [71, 74, 77]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: The 3 major vs. 3 minor colors',
        body: 'Inside any major key, three bright anchors hold the pillars (<strong>I, IV, V</strong>), three darker cousins add depth and aching warmth (<strong>ii, iii, vi</strong>), and one edgy wildcard (<strong>vii°</strong>) begs to tumble right back home to <strong>I</strong>.',
        audio: [
          { label: '♪ The 3 Major pillars: I → IV → V', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } },
          { label: '♪ The 3 minor shadows: ii → iii → vi', play: { kind: 'progression', chords: [[62, 65, 69], [64, 67, 71], [69, 72, 76]] } },
          { label: '♪ The edgy vii° pulling home: B° → C', play: { kind: 'progression', chords: [[71, 74, 77], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Modern writing: Think in numbers, not letters',
        body: 'When you learn a progression as <strong>I – iii – IV – ii</strong> instead of “C – Em – F – Dm,” you can transpose it into <em>any</em> key in seconds for a singer’s range without relearning the song’s shape.<br><br><strong>Practice drill:</strong> Pick a major key (try G major: 1 sharp, F♯) and play its <strong>I – IV – V – vi</strong> chords slowly, calling out each Roman numeral aloud as your ear registers its mood.',
        audio: [
          { label: '♪ I → iii → IV → ii → I (dreamy indie)', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 71], [65, 69, 72], [62, 65, 69], [60, 64, 67]] } }
        ],
        tip: '<strong>One-second shortcut:</strong> Memorize the shape <strong>Maj–min–min–Maj–Maj–min–dim</strong>. It never changes — not in C, not in G, not in E♭ major.'
      },
      {
        title: 'Check 1: Identify the quality in a major key',
        quiz: {
          prompt: 'In any major key, which three scale degrees naturally produce <strong>minor</strong> triads?',
          options: [
            'I, IV, and V',
            'ii, iii, and vi',
            'ii, V, and vii°',
            'iii, IV, and vi'
          ],
          answer: 1,
          explain: 'Every major key follows I – ii – iii – IV – V – vi – vii°: degrees ii, iii, and vi are always minor.'
        }
      },
      {
        title: 'Check 2: Build the edgy vii° chord',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>B° (vii° in C major)</strong>: B – D – F.',
          target: [71, 74, 77],
          preferFlats: true,
          explain: 'Built on the 7th degree of C major using only white keys, B–D–F creates a tight diminished triad that pulls straight up to C.'
        }
      }
    ]
  },

  'rm-diatonic-min': {
    duration: '6 min',
    slides: [
      {
        title: 'The darker chord box behind rock & indie',
        body: 'Flip the same seven white keys so <strong>A</strong> is home base instead of C, and the entire atmosphere drops into dusk. You just stepped into <strong>A natural minor</strong> — the moody chord palette driving alt-rock, post-punk, heavy metal, lo-fi beats, and bittersweet indie ballads.',
        audio: [
          { label: '♪ All 7 diatonic chords in A minor', play: { kind: 'progression', chords: [[57, 60, 64], [59, 62, 65], [60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74]] } }
        ]
      },
      {
        title: 'The minor palette: i ii° ♭III iv v ♭VI ♭VII',
        body: 'Relative to a major key built on the same root, natural minor flattens degrees 3, 6, and 7 — which explains the flats in the numerals:<br><strong>i (min) · ii° (dim) · ♭III (Maj) · iv (min) · v (min) · ♭VI (Maj) · ♭VII (Maj)</strong><br><br>In A minor (all white keys): <strong>Am · B° · C · Dm · Em · F · G</strong>.',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 60, 64, 65, 67, 69, 71, 72, 74], rootMidi: 57, preferFlats: true },
        audio: [
          { label: '♪ i → ♭VI → ♭VII → i (anthemic minor)', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74], [57, 60, 64]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Natural v vs. Raised V',
        body: 'In natural minor, the 5 chord is <strong>minor (v)</strong> — moody, cool, and hazy (think post-punk or ambient rock). Raise its middle note one half-step (G → G♯) to turn it <strong>major (V)</strong>, and suddenly it grabs your collar with sharp, dramatic urgency.',
        audio: [
          { label: '♪ Cool & hazy: Am → Em → Am (i → v → i)', play: { kind: 'progression', chords: [[57, 60, 64], [64, 67, 71], [57, 60, 64]] } },
          { label: '♪ Sharp & dramatic: Am → E → Am (i → V → i)', play: { kind: 'progression', chords: [[57, 60, 64], [64, 68, 71], [57, 60, 64]] } },
          { label: '♪ Classic rock lift: Am → F → G (i → ♭VI → ♭VII)', play: { kind: 'progression', chords: [[57, 60, 64], [65, 69, 72], [67, 71, 74]] } }
        ]
      },
      {
        title: 'Modern writing: Power of the ♭VI and ♭VII',
        body: 'Notice why minor-key rock and indie sound so huge: both <strong>♭VI</strong> and <strong>♭VII</strong> are <em>major</em> chords climbing a whole step at a time straight back into <strong>i</strong>. You can build an entire stadium chorus on just <strong>i → ♭VI → ♭VII</strong>.<br><br><strong>Practice drill:</strong> Play <strong>Am → F → G → Am</strong> with a steady bass pulse. Then try starting on <strong>Dm</strong> (or <strong>Em</strong>) — notice the eerie, brooding drift when you avoid ♭III (C) completely.',
        audio: [
          { label: '♪ Heavy alt-rock pulse: i → iv → ♭VI → ♭VII', play: { kind: 'progression', chords: [[57, 60, 64], [62, 65, 69], [65, 69, 72], [67, 71, 74]] } }
        ],
        tip: '<strong>Don’t miss the shift:</strong> A minor and C major share the exact same 7 chords — only the gravity center changes. Making <strong>Am (i)</strong> feel like home turns bright pop into nocturnal rock.'
      },
      {
        title: 'Check 1: Name the climbing rock chords',
        quiz: {
          prompt: 'In the key of <strong>A minor</strong>, what are the Roman numerals for the classic climbing progression <strong>Am → F → G</strong>?',
          options: [
            'I → IV → V',
            'i → ♭VI → ♭VII',
            'i → iv → v',
            'ii → ♭III → iv'
          ],
          answer: 1,
          explain: 'In A minor, Am is i, F is ♭VI (major), and G is ♭VII (major). Those two major chords marching upward create huge rock/indie lift.'
        }
      },
      {
        title: 'Check 2: Build the natural v chord in A minor',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>Em (the natural v chord in A minor)</strong>: E – G – B.',
          target: [64, 67, 71],
          preferFlats: true,
          explain: 'Using only the natural notes of A minor gives E–G–B (a minor triad, v). Raising G to G♯ turns it into the sharper major V chord.'
        }
      }
    ]
  },

  'rm-chord-function': {
    duration: '5 min',
    slides: [
      {
        title: 'Why some progressions feel like a story',
        body: 'Random chords wander; great progressions <em>travel</em>. Every chord inside a key plays one of three emotional roles: <strong>Home</strong> (settled), <strong>Lift</strong> (stepping away to explore), or <strong>Pull</strong> (leaning forward, desperate to land back home). Once your ear hears those three magnets, you stop guessing chord changes.',
        audio: [
          { label: '♪ Home → Lift → Pull → Home (C → F → G → C)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'The three families: Tonic, Subdominant, Dominant',
        body: 'All seven diatonic chords group into just three functional teams:<br>• <strong>Tonic (Home): I, vi, iii</strong> — stable, resting, grounded.<br>• <strong>Subdominant (Lift / Away): IV, ii</strong> — opens the road forward, builds gentle anticipation.<br>• <strong>Dominant (Pull): V, vii°</strong> — carries the tight leading tone (B in C major) that yanks straight back to C.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Tonic (I): C — resting', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Subdominant (IV): F — lifting away', play: { kind: 'chord', midis: [65, 69, 72] } },
          { label: '♪ Dominant (V): G — pulling home', play: { kind: 'chord', midis: [67, 71, 74] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Authentic vs. Plagal landing',
        body: 'Compare the two most famous ways to come home:<br>• <strong>Authentic cadence (V → I):</strong> crisp, bold, unmistakable punch — the leading tone climbs a half-step right into home.<br>• <strong>Plagal cadence (IV → I):</strong> warm, nostalgic, gentle exhale — the famous “amen” sigh beloved in indie, shoegaze, and folk.',
        audio: [
          { label: '♪ Authentic (V → I): G → C (bold snap)', play: { kind: 'progression', chords: [[67, 71, 74], [60, 64, 67]] } },
          { label: '♪ Plagal (IV → I): F → C (warm sigh)', play: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] } },
          { label: '♪ Half cadence (ends on V): C → F → G', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74]] } }
        ]
      },
      {
        title: 'Modern writing: Delay the landing',
        body: 'Pop and indie verses often avoid <strong>V → I</strong> on purpose — looping <strong>I → IV</strong> (plagal sway) or ending a pre-chorus on <strong>V</strong> (a <em>half cadence</em>) so the chorus explodes when it finally lands on <strong>I</strong>.<br><br><strong>Practice drill:</strong> Play a 4-chord loop using one chord from each team: <strong>vi → ii → V → I</strong> (Am → Dm → G → C). Notice how effortlessly it turns around even when you swap <strong>I</strong> for its Tonic cousin <strong>vi</strong>.',
        audio: [
          { label: '♪ vi → ii → V → I (effortless loop)', play: { kind: 'progression', chords: [[57, 60, 64], [62, 65, 69], [67, 71, 74], [60, 64, 67]] } }
        ],
        tip: '<strong>Quick substitution:</strong> Anytime a loop feels stale, swap <strong>I</strong> for <strong>vi</strong> (both Tonic) or swap <strong>IV</strong> for <strong>ii</strong> (both Subdominant). Same function, fresher shade.'
      },
      {
        title: 'Check 1: Blind ear check — Which landing?',
        audio: [
          { label: '♪ Listen to the cadence', play: { kind: 'progression', chords: [[65, 69, 72], [60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Listen carefully — which cadence did you just hear?',
          options: [
            'Authentic (V → I)',
            'Plagal (IV → I)',
            'Half cadence (ends on V)',
            'Minor turnaround (i → v)'
          ],
          answer: 1,
          explain: 'That warm, nostalgic sigh is the plagal cadence (IV → I, F → C) — softer and more reflective than V → I.'
        }
      },
      {
        title: 'Check 2: Build the Dominant pull in C',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of the <strong>Dominant (V) chord in C major</strong> that pulls straight home to C.',
          target: [67, 71, 74],
          explain: 'G major (G–B–D) is V in C major. Its 3rd (B) sits a single half-step below C, creating the magnetic pull home.'
        }
      }
    ]
  },

  'rm-1564': {
    duration: '5 min',
    slides: [
      {
        title: 'Four chords, a thousand completely different moods',
        body: 'The exact same four chords can sound triumphant, nostalgic, or heartbreaking — purely depending on <strong>which chord you start on</strong>. Shifting the starting point rotates where the ear hears “home,” turning one familiar loop into a totally different emotional genre.',
        audio: [
          { label: '♪ Pop lift: I–V–vi–IV (C–G–Am–F)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: '♪ Dark rotation: vi–IV–I–V (Am–F–C–G)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } }
        ]
      },
      {
        title: 'The three core rotations',
        body: 'Take the four powerhouse chords <strong>C, G, Am, F</strong> and rotate the spotlight:<br>• <strong>I – V – vi – IV</strong> (C–G–Am–F): anthemic, bright, triumphant pop.<br>• <strong>vi – IV – I – V</strong> (Am–F–C–G): moody, driving, emotional alt-rock.<br>• <strong>i – ♭VI – ♭III – ♭VII</strong> (Am–F–C–G heard in minor): the exact same four chords re-anchored around A minor!',
        piano: { startMidi: 53, octaves: 2, highlights: [57, 60, 64, 65, 67, 69, 71, 74], rootMidi: 57, preferFlats: true },
        audio: [
          { label: '♪ i–♭VI–♭III–♭VII (Am–F–C–G)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Same chords, flipped gravity',
        body: 'Play these three loops back to back. Every single one uses the <em>exact same chords</em> (C, G, Am, F) — only the order and starting accent change. Notice how your melody instinctively gets brighter on loop 1 and sadder on loops 2 and 3.',
        audio: [
          { label: '♪ 1. I–V–vi–IV (bright anthem)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: '♪ 2. vi–IV–I–V (cinematic ache)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } },
          { label: '♪ 3. IV–I–V–vi (never-ending float)', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67], [55, 59, 62], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Modern writing: Rotate verse into chorus',
        body: 'One of the smartest songwriting moves costs zero extra chords: run <strong>vi – IV – I – V</strong> (melancholic, restrained) during your verse, then jump straight into <strong>I – V – vi – IV</strong> (wide, explosive) when the chorus hits. Same harmonic DNA, instant emotional lift.<br><br><strong>Practice drill:</strong> Play <strong>Am – F – C – G</strong> for two bars, then drop smoothly onto <strong>C – G – Am – F</strong>. Hum one single melody note across the transition to feel the sky open up.',
        audio: [
          { label: '♪ Verse (Am–F–C–G) → Chorus (C–G–Am–F)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62], [60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } }
        ],
        tip: '<strong>Shoegaze twist:</strong> Starting the exact same loop on <strong>IV (F)</strong> avoids landing home squarely on bar 1 — creating that endless, weightless dream-pop drift.<br><br><strong>Harmonic rhythm:</strong> How fast you change chords transforms the energy just as much as the chords themselves — hold each chord for <strong>2 full bars</strong> for slow shoegaze drift, or switch every <strong>2 beats</strong> for urgent chorus lift.'
      },
      {
        title: 'Check 1: Identify the rotation trick',
        quiz: {
          prompt: 'If your verse uses <strong>Am → F → C → G</strong> (<code>vi–IV–I–V</code>) and you want the chorus to sound brighter and more anthemic using the <em>exact same chords</em>, which chord should launch the chorus?',
          options: [
            'G (V)',
            'C (I)',
            'F (IV)',
            'Dm (ii)'
          ],
          answer: 1,
          explain: 'Starting on C (I) shifts the loop to I–V–vi–IV, turning the exact same four chords from brooding minor-leaning tension into open major release.'
        }
      },
      {
        title: 'Check 2: Build the ♭III chord in A minor',
        pianoQuiz: {
          prompt: 'In the rock loop <strong>i – ♭VI – ♭III – ♭VII</strong> (key of A minor), tap the 3 keys of the <strong>♭III chord (C major)</strong>.',
          target: [60, 64, 67],
          preferFlats: true,
          explain: '♭III in A minor is C major (C–E–G) — the bright peak in the middle of the looping Am–F–C–G progression.'
        }
      }
    ]
  },

  'rm-inversions': {
    duration: '5 min',
    slides: [
      {
        title: 'Same three notes, zero awkward hand leaps',
        body: 'Flip the bottom note of any chord up an octave and something magical happens: it stays the <strong>exact same chord</strong>, yet suddenly your hands stop leaping across the keyboard. Press play and hear how one C major triad climbs smoothly through all three shapes — root position, 1st inversion, and 2nd inversion.',
        audio: [
          { label: '♪ C major inversions: Root → 1st → 2nd', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }
        ]
      },
      {
        title: 'Root, 1st & 2nd inversions + common-tone anchoring',
        body: 'Every triad has three smooth stackings:<br>• <strong>Root position:</strong> <strong>C – E – G</strong> (root on the bottom).<br>• <strong>1st inversion:</strong> <strong>E – G – C</strong> (3rd on the bottom).<br>• <strong>2nd inversion:</strong> <strong>G – C – E</strong> (5th on the bottom).<br><br><strong>Common-tone rule:</strong> When moving between two chords, keep any shared notes frozen in place and slide everything else by the smallest step.',
        piano: { startMidi: 60, octaves: 2, highlights: [64, 67, 72], rootMidi: 64 },
        audio: [
          { label: '♪ 1st inversion C (E–G–C)', play: { kind: 'chord', midis: [64, 67, 72] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Jumpy blocks vs. Smooth voice leading',
        body: 'Listen to the exact same <strong>C → F → G → C</strong> progression twice. First in clunky root-position jumps, then with inversions keeping <strong>C</strong> anchored into F and gliding cleanly through G back home.',
        audio: [
          { label: '♪ A: Jumpy root-position blocks', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
          { label: '♪ B: Smooth voice-led inversions', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Modern writing: Silky pads & backing vocals',
        body: 'Synth pads, shoegaze keys, and layered backing vocals sound wider and far more emotional when inner voices glide by half-steps instead of leaping together in parallel blocks.<br><br><strong>Practice drill:</strong> Hold a <strong>C major triad (C–E–G)</strong>. Keep your thumb glued on <strong>C</strong>, and simply lift your other two fingers up one white key each (<strong>E → F</strong>, <strong>G → A</strong>) — you just played <strong>F major</strong> without moving your wrist.',
        audio: [
          { label: '♪ C → F/C (keep C pinned!)', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69]] } }
        ],
        tip: '<strong>Mixing bonus:</strong> Keeping chords clustered in one comfortable midrange register prevents wild volume spikes between low and high hits.'
      },
      {
        title: 'Check 1: Blind ear check — Smooth transitions',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Listen closely to how these chords connect. What makes the transitions glide so smoothly?',
          options: [
            'Every chord leaps up an octave',
            'Inversions keep shared notes anchored and move other voices by tiny steps',
            'All notes are muted except the bass',
            'It replaces every chord with a tritone'
          ],
          answer: 1,
          explain: 'Inversions let common tones stay frozen while neighboring notes step smoothly — turning blocky jumps into connected voice leading.'
        }
      },
      {
        title: 'Check 2: Build C major in 1st inversion',
        pianoQuiz: {
          prompt: 'Build a <strong>C major triad in 1st inversion</strong> (put the 3rd, E, on the bottom): <strong>E4 – G4 – C5</strong>.',
          target: [64, 67, 72],
          explain: 'E–G–C keeps all three notes of C major while putting E on the bottom for smoother voice leading.'
        }
      }
    ]
  },

  'rm-slash': {
    duration: '5 min',
    slides: [
      {
        title: 'Same chords, silky bass line',
        body: 'When a chord progression sounds clunky or jumpy, the culprit is usually the <strong>bass note</strong> leaping wildly from root to root. <strong>Slash chords</strong> fix that instantly: they let you keep the exact same chord on top while putting a smoother, step-by-step note underneath — or locking the bass on one hypnotic drone.',
        audio: [
          { label: '♪ Pedal bass: C → F/C → G/C → C', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'How to read a slash chord (Top / Bottom)',
        body: 'Read every slash chord from left to right as <strong>CHORD over BASS</strong>:<br>• <strong>C/E</strong> = a C major triad (C–E–G) with <strong>E</strong> in the bass (first inversion).<br>• <strong>G/B</strong> = a G major triad (G–B–D) with <strong>B</strong> in the bass — connects <strong>C → G/B → Am</strong> with a silky walking bass.<br>• <strong>G/C</strong> = a G major triad (G–B–D) floating over a held <strong>C</strong> pedal note (<strong>C – G – B – D</strong>)!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 67, 71, 74], rootMidi: 60 },
        audio: [
          { label: '♪ G/C pedal chord (C–G–B–D)', play: { kind: 'chord', midis: [60, 67, 71, 74] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Jumpy roots vs. Smooth bass',
        body: 'Compare the exact same progression played twice. First with plain root-position jumps, then with <strong>G/B</strong> tucked in the middle so the bass glides downward effortlessly: <strong>C → B → A → G → F</strong>.',
        audio: [
          { label: '♪ Plain root jumps: C → G → Am → F', play: { kind: 'progression', chords: [[48, 60, 64, 67], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]] } },
          { label: '♪ Smooth slash line: C → G/B → Am → C/G → F', play: { kind: 'progression', chords: [[48, 60, 64, 67], [47, 59, 62, 67], [45, 60, 64, 69], [43, 60, 64, 67], [41, 60, 65, 69]] } }
        ]
      },
      {
        title: 'Modern writing: The hypnotic pedal drone',
        body: 'One of the fastest ways to make a simple progression sound cinematic and dreamy is a <strong>pedal bass</strong>: freeze one bass note (usually 1 or 5) underneath moving chords on top. Playing <strong>C → F/C → G/C → C</strong> creates gorgeous friction against the held C drone.<br><br><strong>Practice drill:</strong> Hold a low <strong>C</strong> with your left-hand pinky while your right hand calmly cycles through <strong>C → F → G → F</strong> triads. Listen to how much wider and more cohesive it feels.',
        audio: [
          { label: '♪ C pedal drone: C → F/C → G/C → F/C', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71, 74], [60, 65, 69]] } }
        ],
        tip: '<strong>Don’t misread the slash:</strong> <strong>C/E</strong> does <em>not</em> mean “play C and E.” It means play the <em>entire C chord</em> on top with a single <strong>E</strong> underneath as the lowest note.'
      },
      {
        title: 'Check 1: Decode G/B',
        quiz: {
          prompt: 'In a chord chart showing <strong>C → G/B → Am</strong>, what does the symbol <strong>G/B</strong> tell you to play?',
          options: [
            'A B major chord with G in the bass',
            'A G major chord with B as the lowest bass note',
            'Alternate quickly between G major and B major',
            'A G chord leaving out the note B'
          ],
          answer: 1,
          explain: 'Left of the slash is the chord (G major: G–B–D); right of the slash is the lowest bass note (B), creating a smooth C → B → A bass walk.'
        }
      },
      {
        title: 'Check 2: Build the G/C pedal chord',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>G/C</strong> (low C pedal underneath a G major triad: <strong>C – G – B – D</strong>).',
          target: [60, 67, 71, 74],
          explain: 'Keeping C (60) pinned below G–B–D (67, 71, 74) creates the unmistakable shimmering pedal-bass rub.'
        }
      }
    ]
  },

  'rm-syncopation': {
    duration: '5 min',
    slides: [
      {
        title: 'Steal half a beat and launch the chorus',
        body: 'Why do two bands playing the exact same four chords feel totally different — one stiff and robotic, the other electric and alive? <strong>Syncopation</strong>. Instead of slapping every chord squarely on beat 1, you nudge the change just half a beat early — onto the <strong>“& of 4”</strong> — so the groove leaps forward into the next bar.',
        audio: [
          { label: '♪ Square (hits strictly on 1 & 3)', play: { kind: 'rhythm', pattern: [3, 0, 0, 0, 2, 0, 0, 0], bpm: 110, subdivision: 2 } },
          { label: '♪ Pushed (“& of 4” anticipation!)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2 } }
        ]
      },
      {
        title: 'The single mechanic: The “& of 4” push',
        body: 'Count a 4/4 measure in eighth notes: <strong>1 & 2 & 3 & 4 &</strong>.<br>Normally, a new chord lands right on the strong <strong>1</strong>. With an <strong>anticipation (or push)</strong>, you hit the new chord on the weak <strong>& after 4</strong> — and tie/hold it right across beat 1! Your listener expects beat 1, gets hit a split-second early, and feels an instant surge of forward momentum.',
        audio: [
          { label: '♪ Slow push: feel the final “&” spark', play: { kind: 'rhythm', pattern: [3, 0, 0, 0, 2, 0, 0, 1], bpm: 92, subdivision: 2 } },
          { label: '♪ Full groove with offbeat bounce', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 112, subdivision: 2 } }
        ]
      },
      {
        title: 'A/B Ear Contrast: On-beat vs. Anticipated',
        body: 'Compare the steady downbeat grid with two classic modern syncopated grooves: the <strong>offbeat push</strong> (hitting the & of 2 and & of 4) and the <strong>chorus launch</strong> (a quiet bar that strikes early on the & of 4). Notice how the silent gap right before the push makes the hit punch twice as hard.',
        audio: [
          { label: '♪ Straight on-beat (1 – 2 – 3 – 4)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 1, 0], bpm: 110, subdivision: 2 } },
          { label: '♪ Syncopated push (offbeat & of 4)', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 110, subdivision: 2 } },
          { label: '♪ Double-anticipation drive', play: { kind: 'rhythm', pattern: [3, 0, 0, 1, 0, 0, 0, 1], bpm: 116, subdivision: 2 } }
        ]
      },
      {
        title: 'Modern writing: Silence creates the snap',
        body: 'You don’t need busy strumming to sound rhythmic. In indie, funk, and alt-rock, leaving beat <strong>4 empty</strong> and striking the next chord on the <strong>& of 4</strong> turns even a simple two-chord loop into a head-nodding groove.<br><br><strong>Practice drill:</strong> Tap your foot strictly on <strong>1–2–3–4</strong> while clapping on <strong>1, 2, 3, and the “& of 4”</strong> (leaving beat 4 itself silent). Once your foot and hands stay locked, drop your chord changes onto that exact early snap.',
        audio: [
          { label: '♪ Tap-along groove (1 · 2 · 3 · _&)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 2, 0, 0, 1], bpm: 108, subdivision: 2 } }
        ],
        tip: '<strong>Vocal magic:</strong> Start your chorus vocal lyric on the <strong>“& of 4”</strong> right with the pushed chord — it hooks the listener into the chorus half a beat before they expect it.'
      },
      {
        title: 'Check 1: Define anticipation in rhythm',
        quiz: {
          prompt: 'What does it mean to “<strong>push</strong>” (anticipate) a chord change on the <strong>“& of 4”</strong>?',
          options: [
            'Play the chord twice as slowly on beat 1',
            'Strike the next bar’s chord half a beat early and hold it across beat 1',
            'Skip the chord completely for an entire bar',
            'Switch the time signature from 4/4 to 3/4'
          ],
          answer: 1,
          explain: 'Anticipating on the “& of 4” places the accent on a weak subdivision right before the barline, snapping the groove forward.'
        }
      },
      {
        title: 'Check 2: Read the syncopated grid',
        quiz: {
          prompt: 'In an eighth-note count (<code>1 & 2 & 3 & 4 &</code>), which pattern clearly shows a rest on beat 4 followed by an early push on the <strong>“& of 4”</strong>?',
          options: [
            '1 · _ · 2 · _ · 3 · _ · 4 · _',
            '1 · _ · 2 · _ · 3 · _ · _ · &',
            '1 · & · 2 · & · 3 · & · 4 · &',
            '_ · _ · _ · _ · 3 · _ · _ · _'
          ],
          answer: 1,
          explain: 'The last two slots represent beat 4 and its “&”. Leaving beat 4 empty (_) and hitting the “&” creates the unmistakable pushed anticipation.'
        }
      }
    ]
  },

  /* =========================================================================
   * PHASE 4 — COLOR, ATMOSPHERE & VOCAL MELODY
   * ========================================================================= */

  'rm-maj7-min7': {
    duration: '5 min',
    slides: [
      {
        title: 'A single half-step rub that blooms in reverb',
        body: 'Plain triads are sturdy primary colors. Add just one more skip on top — the <strong>7th</strong> — and suddenly the chord breathes nostalgia, haze, and depth. On a <strong>Maj7</strong> chord, the top note sits only <em>one half-step</em> below the root — that glassy, dreamy rub under reverb or fuzz is the pure sound of shoegaze and dream-pop.',
        audio: [
          { label: '♪ C major triad (direct)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Cmaj7 (glassy, dreamy rub)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Dm7 (velvet, nocturnal)', play: { kind: 'chord', midis: [62, 65, 69, 72] } }
        ]
      },
      {
        title: 'The formula: Maj7 vs. min7',
        body: 'Stack one more 3rd on top of a triad to add the 7th:<br>• <strong>Maj7 = 1 – 3 – 5 – 7</strong> (e.g., <strong>Cmaj7 = C – E – G – B</strong>): major triad + <em>major 7th</em> (1 half-step below the root).<br>• <strong>min7 = 1 – ♭3 – 5 – ♭7</strong> (e.g., <strong>Cm7 = C – E♭ – G – B♭</strong>): minor triad + <em>minor 7th</em> (1 whole step below the root).',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67, 71], rootMidi: 60 },
        audio: [
          { label: '♪ Just the Maj7 half-step rub (B–C)', play: { kind: 'interval', midis: [71, 72], melodic: false } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Glassy shimmer vs. Velvet smooth',
        body: 'Compare <strong>Cmaj7</strong> and <strong>Cm7</strong> built on the same root. Hear how <strong>Cmaj7</strong> glistens with that tight B-to-C shimmer, while lowering both the 3rd (E→E♭) and 7th (B→B♭) rounds <strong>Cm7</strong> into warm, late-night velvet.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 67, 70], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ Cmaj7 (C–E–G–B: shoegaze glow)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Cm7 (C–E♭–G–B♭: velvet smooth)', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
          { label: '♪ Fmaj7 → Cmaj7 (weightless loop)', play: { kind: 'progression', chords: [[53, 57, 60, 64], [60, 64, 67, 71]] } }
        ]
      },
      {
        title: 'Modern writing: Drift between two Maj7 chords',
        body: 'Shoegaze, dream-pop, and lo-fi tracks love parking on just <strong>two Maj7 chords</strong> — like <strong>Cmaj7 ↔ Fmaj7</strong> — letting that half-step rub shimmer softly under chorus, delay, or wall-of-sound fuzz. Mix in <strong>min7</strong> chords (like <strong>Am7</strong> or <strong>Dm7</strong>) whenever you want the air to turn darker and smoother.<br><br><strong>Practice drill:</strong> Play <strong>Cmaj7 → Am7 → Fmaj7 → Dm7</strong> slowly. Notice how every chord shares <em>two or three notes</em> with the chord next to it, letting your fingers glide instead of jump.',
        audio: [
          { label: '♪ Cmaj7 → Am7 → Fmaj7 → Dm7', play: { kind: 'progression', chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [62, 65, 69, 72]] } }
        ],
        tip: '<strong>Common trap:</strong> A plain “<strong>7</strong>” (like C7) is <em>never</em> a Maj7 — it means a dominant 7th with a <strong>♭7 (B♭)</strong>. Look for “maj7” or “△7” whenever you want that dreamy natural 7th.'
      },
      {
        title: 'Check 1: Blind ear check — Name the 7th color',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [60, 64, 67, 71] } }
        ],
        quiz: {
          prompt: 'Which 7th chord color did you just hear?',
          options: [
            'Plain Major triad',
            'Major 7th (Maj7)',
            'Minor 7th (min7)',
            'Dominant 7th (7)'
          ],
          answer: 1,
          explain: 'That shimmering half-step rub between B and C belongs to Cmaj7 (C–E–G–B).'
        }
      },
      {
        title: 'Check 2: Build Cmaj7 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>Cmaj7 (C – E – G – B)</strong>.',
          target: [60, 64, 67, 71],
          explain: 'Cmaj7 stacks the major 7th (B) right on top of a C major triad — just one half-step below the next C.'
        }
      }
    ]
  },

  'rm-add9': {
    duration: '5 min',
    slides: [
      {
        title: 'Clean indie sparkle in one extra note',
        body: 'Want that wide, glassy, clean-guitar arpeggio sparkle without adding the drowsy nostalgia of a 7th? Add the <strong>9th</strong> (which is simply the <strong>2nd note</strong> floated up an octave). You keep the full warmth of a major triad, topped with a crystalline silver halo.',
        audio: [
          { label: '♪ C major triad (plain)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Cadd9 (1–3–5–9: sparkling!)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ Cadd9 clean arpeggio', play: { kind: 'scale', midis: [60, 64, 67, 74, 67, 64] } }
        ]
      },
      {
        title: 'The formula: add9 vs. 6th',
        body: 'Both chords color a basic triad with a single pentatonic glow — zero 7th needed:<br>• <strong>add9 = 1 – 3 – 5 – 9</strong> (e.g., <strong>Cadd9 = C – E – G – D</strong>, with D sitting an octave up).<br>• <strong>6th = 1 – 3 – 5 – 6</strong> (e.g., <strong>C6 = C – E – G – A</strong>): warm, vintage, sunlit nostalgia.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 64, 67, 74], rootMidi: 60 },
        audio: [
          { label: '♪ Cadd9 (C–E–G–D)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ C6 (C–E–G–A)', play: { kind: 'chord', midis: [60, 64, 67, 69] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: add9 vs. sus2 vs. Maj7',
        body: 'Students mix these three up all the time — hear them side by side on C:<br>• <strong>Csus2</strong> (no 3rd): ambiguous, open wind.<br>• <strong>Cadd9</strong> (keeps the 3rd!): clear emotional warmth plus glossy shimmer on top.<br>• <strong>Cmaj7</strong> (adds natural 7): dreamy, melancholic dusk.',
        audio: [
          { label: '♪ Csus2 (1–2–5: open, no 3rd)', play: { kind: 'chord', midis: [60, 62, 67] } },
          { label: '♪ Cadd9 (1–3–5–9: bright shimmer)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ Cmaj7 (1–3–5–7: dreamy dusk)', play: { kind: 'chord', midis: [60, 64, 67, 71] } }
        ]
      },
      {
        title: 'Modern writing: Arpeggiate the top note',
        body: 'Alt-rock, Midwest emo, and acoustic indie guitarists thrive on <strong>add9</strong> shapes because you can leave one high string ringing across every chord change. That floating 9th binds the entire progression together.<br><br><strong>Practice drill:</strong> Play a <strong>Cadd9 → G → Am7 → Fadd9</strong> arpeggio slowly, letting the high notes sparkle cleanly. Notice how much brighter and more alive it sounds than block triads.',
        audio: [
          { label: '♪ Cadd9 → Fadd9 (sparkling duo)', play: { kind: 'progression', chords: [[60, 64, 67, 74], [53, 57, 60, 67]] } }
        ],
        tip: '<strong>Quick difference:</strong> If a chord says <strong>Cadd9</strong>, skip the 7th completely. If it says plain <strong>C9</strong>, it sneaks in a bluesy <strong>♭7 (B♭)</strong>!'
      },
      {
        title: 'Check 1: Blind ear check — Name the texture',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'chord', midis: [60, 64, 67, 74] } }
        ],
        quiz: {
          prompt: 'Which chord texture did you just hear?',
          options: [
            'sus2 (no 3rd)',
            'add9 (triad + 9th sparkle)',
            'Minor triad',
            'Diminished triad'
          ],
          answer: 1,
          explain: 'You heard the warm major 3rd (E) plus the floating 9th (D) on top — unmistakable Cadd9 sparkle.'
        }
      },
      {
        title: 'Check 2: Build Cadd9 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>Cadd9 (C – E – G – high D)</strong>.',
          target: [60, 64, 67, 74],
          explain: 'Cadd9 pairs a full C major triad (C–E–G) with the 9th (D an octave above) for glossy alt-rock shimmer.'
        }
      }
    ]
  },

  'rm-dom7': {
    duration: '5 min',
    slides: [
      {
        title: 'The chord with built-in gravity (and a plot twist)',
        body: 'Play <strong>G7</strong> and pause: it leans forward like a sprinter on the blocks, demanding to fall onto <strong>C</strong>. That pull comes from a secret tense interval hidden inside the chord. But here’s the songwriter’s best trick: once your ear expects home (<strong>I</strong>), you can dodge sideways to <strong>vi</strong> or <strong>♭VI</strong> for an unforgettable emotional twist.',
        audio: [
          { label: '♪ G7 (hangs in suspense)', play: { kind: 'chord', midis: [55, 59, 62, 65] } },
          { label: '♪ G7 → C (expected relief: V7 → I)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
          { label: '♪ G7 → Am (plot twist: V7 → vi)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } }
        ]
      },
      {
        title: 'The secret tritone magnet: 1 – 3 – 5 – ♭7',
        body: 'A dominant 7th chord combines a <strong>major triad</strong> with a <strong>minor 7th</strong> (<strong>G7 = G – B – D – F</strong>). Look inside at the 3rd (<strong>B</strong>) and the ♭7th (<strong>F</strong>): they sit <strong>6 semitones apart</strong> — a restless <strong>tritone</strong>.<br><br>When <strong>G7</strong> resolves to <strong>C</strong>, those two magnet notes move in opposite half-steps:<br>• <strong>B</strong> pulls <em>up</em> to <strong>C</strong>.<br>• <strong>F</strong> relaxes <em>down</em> to <strong>E</strong>.',
        piano: { startMidi: 55, octaves: 2, highlights: [55, 59, 62, 65], rootMidi: 55 },
        audio: [
          { label: '♪ Just the tritone (B–F)', play: { kind: 'interval', midis: [59, 65], melodic: false } },
          { label: '♪ Tritone snaps inward to C–E', play: { kind: 'progression', chords: [[59, 65], [60, 64]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Expected vs. Deceptive twist',
        body: 'Listen to how radically the ending changes when you hold the exact same <strong>G7</strong> chord and redirect the landing:<br>• <strong>V7 → I (G7 → C):</strong> full resolution, curtain drops.<br>• <strong>V7 → vi (G7 → Am):</strong> classic <em>deceptive cadence</em> — bittersweet surprise.<br>• <strong>V7 → ♭VI (G7 → A♭):</strong> widescreen, cinematic shockwave!',
        audio: [
          { label: '♪ V7 → I (G7 → C: resolved)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
          { label: '♪ V7 → vi (G7 → Am: bittersweet)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
          { label: '♪ V7 → ♭VI (G7 → A♭: huge twist)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [56, 60, 63]] } }
        ]
      },
      {
        title: 'Modern writing: Keep the tension rolling',
        body: 'Use a deceptive twist (<strong>V7 → vi</strong>) right at the end of a verse to stop the song from feeling finished too early — it gives you an extra bar to launch higher into the chorus. Blues, garage rock, and punk also use dominant 7ths everywhere (<strong>C7, F7, G7</strong>) for raw, gritty attitude.<br><br><strong>Practice drill:</strong> Play just <strong>B and F</strong> in your right hand, then resolve them to <strong>C and E</strong> over a <strong>G → C</strong> bass — and next time keep the C and E while stepping the bass up to <strong>A</strong> for <strong>Am</strong>!',
        audio: [
          { label: '♪ C → F → G7 → Am (keep the song breathing)', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [55, 59, 62, 65], [57, 60, 64]] } }
        ],
        tip: '<strong>Spelling reminder:</strong> Build a dominant 7th by lowering the major 7th by one half-step — so <strong>C7</strong> is <strong>C–E–G–B♭</strong> and <strong>F7</strong> is <strong>F–A–C–E♭</strong>.'
      },
      {
        title: 'Check 1: Build G7 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of <strong>G7 (G – B – D – F)</strong>.',
          target: [55, 59, 62, 65],
          explain: 'G major triad (G–B–D) plus the minor 7th (F). Inside sits the magnetic B–F tritone.'
        }
      },
      {
        title: 'Check 2: Blind ear check — Resolved or deceptive?',
        audio: [
          { label: '♪ Listen to the ending', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } }
        ],
        quiz: {
          prompt: 'Listen carefully — how did that <strong>G7 (V7)</strong> resolve?',
          options: [
            'Resolved home (V7 → I)',
            'Deceptive twist (V7 → vi)',
            'Plagal sigh (IV → I)',
            'Pedal bass drone'
          ],
          answer: 1,
          explain: 'G7 dodged sideways to Am (vi) instead of landing home on C — the classic bittersweet deceptive cadence.'
        }
      }
    ]
  },

  'rm-dim-pass': {
    duration: '5 min',
    slides: [
      {
        title: 'Creeping chromatic glue between chords',
        body: 'Picture a staircase step tucked directly in the crack between <strong>C</strong> and <strong>Dm</strong>. Play a plain C chord, slip a gritty <strong>C♯°7</strong> chord into that half-step crack, and slide effortlessly into <strong>Dm7</strong>. That creepy, suspenseful bridge is a <strong>diminished passing chord</strong> — pure velvet tension.',
        audio: [
          { label: '♪ Plain step: C → Dm7', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69, 72]] } },
          { label: '♪ With chromatic bridge: C → C♯°7 → Dm7', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } }
        ]
      },
      {
        title: 'The formula: 1 – ♭3 – ♭5 (symmetric stacks)',
        body: 'A diminished triad squeezes <em>both</em> the 3rd and the 5th down into back-to-back minor 3rds (3 + 3 semitones):<br>• <strong>Diminished triad (°): 1 – ♭3 – ♭5</strong> (e.g., <strong>B° = B – D – F</strong>).<br>• <strong>Diminished 7th (°7): 1 – ♭3 – ♭5 – 𝄫7</strong> <em>(double-flat 7 — same key as the 6th)</em> (all minor 3rds: <strong>3 + 3 + 3</strong>!).<br>For <strong>C♯°7</strong>, that gives <strong>C♯ – E – G – B♭</strong> — notice every note climbs cleanly toward Dm7.',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 64, 67, 70], rootMidi: 61, preferFlats: true, noteLabels: { 61: 'C♯', 70: 'B♭' } },
        audio: [
          { label: '♪ C♯°7 stacked (C♯–E–G–B♭)', play: { kind: 'chord', midis: [61, 64, 67, 70] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Triad vs. Full °7 crunch',
        body: 'Because a °7 chord is made entirely of equal minor 3rds (3+3+3+3 splits the 12-note octave symmetrically), it has no clear home of its own — which is why it sounds eerie, shadowy, and magnetically unstable right before resolving up a half-step.',
        audio: [
          { label: '♪ B° triad (B–D–F: tight)', play: { kind: 'chord', midis: [59, 62, 65] } },
          { label: '♪ C♯°7 (C♯–E–G–B♭: full noir suspense)', play: { kind: 'chord', midis: [61, 64, 67, 70] } },
          { label: '♪ Classic turnaround: C → C♯°7 → Dm7 → G7 → C', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Modern writing: Fill any whole-step gap',
        body: 'Whenever your progression steps a whole step between two chords — like <strong>C → Dm</strong>, <strong>Dm → Em</strong>, or <strong>F → G</strong> — you can slide a <strong>°7 passing chord</strong> on the black key directly in between. It adds instant dark-indie, jazz-rock, or post-punk drama without rewriting your melody.<br><br><strong>Practice drill:</strong> Play <strong>C → C♯°7 → Dm7</strong> slowly and watch your bass finger creep straight up: <strong>C → C♯ → D</strong>.',
        audio: [
          { label: '♪ Rising spine: C → C♯°7 → Dm7 → D♯°7 → Em7', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72], [63, 66, 69, 72], [64, 67, 71, 74]] } }
        ],
        tip: '<strong>Tiny shortcut:</strong> A °7 chord is just stacked minor 3rds (skip 2 keys, play 1). It repeats its exact shape every 3 semitones up the keyboard!'
      },
      {
        title: 'Check 1: Spot the diminished formula',
        quiz: {
          prompt: 'Which interval formula builds a <strong>diminished triad (°)</strong>?',
          options: [
            '1 – 3 – 5 (4 + 3 semitones)',
            '1 – ♭3 – 5 (3 + 4 semitones)',
            '1 – ♭3 – ♭5 (3 + 3 semitones)',
            '1 – 2 – 5 (sus2)'
          ],
          answer: 2,
          explain: 'A diminished triad stacks two minor 3rds (3 + 3 semitones), creating tight, dark instability that wants to resolve.'
        }
      },
      {
        title: 'Check 2: Build C♯°7 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of the passing chord <strong>C♯°7 (C♯ – E – G – B♭)</strong>.',
          target: [61, 64, 67, 70],
          preferFlats: true,
          noteLabels: { 61: 'C♯', 70: 'B♭' },
          explain: 'Every note of C♯°7 sits 3 semitones apart — creeping straight into Dm7 (D–F–A–C) like velvet smoke.'
        }
      }
    ]
  },

  'rm-vocal-tones': {
    duration: '5 min',
    slides: [
      {
        title: 'Why certain vocal notes make you ache',
        body: 'Two singers hold a single note over the exact same <strong>C major chord</strong>. One note sounds calm and grounded; the other practically cries out for mercy before melting back to safety. The secret isn’t vibrato or volume — it’s whether your voice is landing on a <strong>chord tone</strong> or leaning onto a <strong>tension tone</strong>.',
        audio: [
          { label: '♪ Grounded chord tone (G over C)', play: { kind: 'chord', midis: [48, 60, 64, 67] } },
          { label: '♪ Aching tension (D / 9th over C)', play: { kind: 'chord', midis: [48, 60, 64, 67, 74] } },
          { label: '♪ Cry & release: 4 → 3 (F → E over C)', play: { kind: 'progression', chords: [[48, 60, 64, 67, 77], [48, 60, 64, 67, 76]] } }
        ]
      },
      {
        title: 'Stable (1–3–5) vs. Aching (9, 4, ♭6)',
        body: 'Think of every chord as a cushioned room with three sturdy pillars — <strong>1, 3, and 5</strong>. Non-chord tones lean dramatically against the walls:<br>• <strong>9 (D over C):</strong> sparkling, yearning, open longing.<br>• <strong>4 (F over C):</strong> pressing right against the 3rd (E) — wants to sigh downward.<br>• <strong>♭6 (A♭ over C):</strong> haunting, dark minor ache borrowed from C minor!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 64, 67, 74, 77, 80], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ 9th (D) shimmering over C', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ ♭6 (A♭) aching over C', play: { kind: 'chord', midis: [60, 64, 67, 80] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Landing vs. Leaning',
        body: 'Hear how powerful a vocal line becomes when you <strong>lean on a tension tone</strong> on the downbeat, then step smoothly into a stable chord tone right behind it. All tension, no release gets exhausting; all chord tones gets boring. The magic lives in the exhale.',
        audio: [
          { label: '♪ Tension → Release: D (9) → C (1)', play: { kind: 'progression', chords: [[60, 64, 67, 74], [60, 64, 67, 72]] } },
          { label: '♪ Tension → Release: F (4) → E (3)', play: { kind: 'progression', chords: [[60, 64, 67, 77], [60, 64, 67, 76]] } },
          { label: '♪ Dark cry: A♭ (♭6) → G (5)', play: { kind: 'progression', chords: [[60, 64, 67, 80], [60, 64, 67, 79]] } }
        ]
      },
      {
        title: 'Modern writing: Hold one note while chords shift',
        body: 'Indie and alt-rock vocalists create instant emotional hooks by singing the <strong>exact same pitch</strong> while the chords change underneath — a note that felt stable (<strong>5</strong>) on chord 1 suddenly turns into an aching <strong>9</strong> or <strong>4</strong> on chord 2 without moving a muscle.<br><br><strong>Practice drill:</strong> Play a <strong>C major chord</strong> in your left hand. Sing <strong>G</strong> (steady), lift up to <strong>A♭</strong> (dark cry), and sigh back down to <strong>G</strong>. Feel the tension in your chest dissolve the instant you land back on the 5th.',
        audio: [
          { label: '♪ Held G note across C → F → Am → G', play: { kind: 'progression', chords: [[48, 52, 55, 67], [53, 57, 60, 67], [57, 60, 64, 67], [55, 59, 62, 67]] } }
        ],
        tip: '<strong>Quick melody check:</strong> If a chorus line feels stiff or nursery-rhyme simple, try landing its strongest word on the <strong>9th</strong> or <strong>4th</strong> before relaxing down to the 1st or 3rd.'
      },
      {
        title: 'Check 1: Spot the stable pillars',
        quiz: {
          prompt: 'Which three notes are the <strong>stable chord tones</strong> inside a major triad that feel immediately settled under a vocal?',
          options: [
            '1, 3, and 5',
            '2, 4, and ♭6',
            '4, ♭6, and 7',
            '♭2, 4, and ♯4'
          ],
          answer: 0,
          explain: 'The root (1), 3rd (3), and 5th (5) anchor the chord cleanly. Leaning on 9, 4, or ♭6 creates aching tension that begs to resolve.'
        }
      },
      {
        title: 'Check 2: Hear the ♭6 ache over C',
        pianoQuiz: {
          prompt: 'Over a C major chord (C–E–G), tap the haunting <strong>♭6 tension note (A♭)</strong> that cries downward to G.',
          target: [68],
          preferFlats: true,
          explain: 'A♭ sits just one half-step above G (the 5th), borrowing a dark minor-key ache that melts straight down to G.'
        }
      }
    ]
  },

  'rm-form': {
    duration: '5 min',
    slides: [
      {
        title: 'Why hooks feel like a conversation',
        body: 'Great vocal melodies don’t ramble — they ask a <strong>question</strong> and deliver an <strong>answer</strong>. Hear how the first short phrase climbs and pauses on an unfinished note, leaving you hanging; then the second phrase mirrors its rhythm and lands smoothly back on home.',
        audio: [
          { label: '♪ Question phrase (ends hanging on D / V)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
          { label: '♪ Answer phrase (lands home on C / I)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 60] } }
        ]
      },
      {
        title: 'Motifs, Contour & The Question/Answer Period',
        body: 'Three simple tools turn random notes into a memorable hook:<br>• <strong>Motif:</strong> a short 3–5 note seed you repeat and tweak (familiarity hooks the brain).<br>• <strong>Contour:</strong> the physical shape — arch up to peak on your emotional lyric, then fall gracefully home.<br>• <strong>Period (Question → Answer):</strong> Phrase 1 pauses open on <strong>D (V)</strong>; Phrase 2 answers and resolves cleanly on <strong>C (I)</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 65, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Complete Question → Answer period', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62, 60, 64, 67, 65, 64, 60] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Verse restraint vs. Chorus lift',
        body: 'Notice how hit songs make a chorus feel gigantic before a single extra instrument enters: <strong>lift the vocal register!</strong> Keep the verse sitting low and conversational around C4–E4; then launch the chorus straight up to G4–C5.',
        audio: [
          { label: '♪ Low conversational verse contour', play: { kind: 'scale', midis: [60, 62, 64, 62, 60] } },
          { label: '♪ Soaring chorus register lift!', play: { kind: 'scale', midis: [67, 69, 72, 71, 67] } }
        ]
      },
      {
        title: 'Modern writing: Change the ending, not the whole line',
        body: 'You rarely need 16 different melodies in one song. Keep the first three bars of your vocal motif almost identical, and change just the <strong>final resting note</strong> — leave it hanging on <strong>2/D (over V)</strong> the first time, then close it on <strong>1/C (over I)</strong> the second.<br><br><strong>Practice drill:</strong> Hum the Question phrase (ending on <strong>D</strong>) and deliberately stop. Feel how your brain aches to sing the Answer (landing on <strong>C</strong>).',
        audio: [
          { label: '♪ Motif repeated, raised a step (sequence)', play: { kind: 'scale', midis: [60, 64, 67, 62, 65, 69, 64, 67, 71, 72] } }
        ],
        tip: '<strong>Chorus rule of thumb:</strong> If your verse melody already sits at the top of your range, your chorus has nowhere higher to soar. Save your peak notes for the hook.'
      },
      {
        title: 'Check 1: Complete the Question → Answer',
        quiz: {
          prompt: 'In a classic <strong>Question → Answer</strong> vocal period in the key of C major, Phrase 1 pauses open on <strong>D (over V)</strong>. Which ending best completes Phrase 2?',
          options: [
            'Ending on the same unresolved D',
            'Resolving clearly home onto C (over I)',
            'Stopping randomly on F♯',
            'Dropping out mid-syllable without resolving'
          ],
          answer: 1,
          explain: 'Pausing on D (part of V) leaves an open question; closing on C (root of I) satisfies the ear with a complete musical sentence.'
        }
      },
      {
        title: 'Check 2: How to lift a chorus',
        quiz: {
          prompt: 'Which melody adjustment immediately creates <strong>contrast and lift</strong> when moving from a verse into a chorus?',
          options: [
            'Keep the exact same low notes and rhythm',
            'Raise the vocal register higher so the chorus soars above the verse',
            'Remove the motif completely so nothing feels connected',
            'End every single line on the leading tone without resting'
          ],
          answer: 1,
          explain: 'Stepping up in pitch register gives the chorus instant emotional height and urgency relative to a restrained verse.'
        }
      }
    ]
  },

  'rm-circle5': {
    duration: '6 min',
    slides: [
      {
        title: 'The ultimate cheat code for your vocal range',
        body: 'Found a song you love, but the chorus shreds your throat — or sits too low to project? The <strong>Circle of Fifths</strong> is your GPS for transposing any progression cleanly into the <em>exact</em> key where your voice shines, without ever losing the song’s emotional shape.',
        audio: [
          { label: '♪ Climbing clockwise by 5ths: C → G → D → A', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }
        ]
      },
      {
        title: 'How the wheel turns: 5ths clockwise, 4ths counter',
        body: 'Every clock-hour step around the Circle moves by a <strong>perfect 5th (+7 semitones)</strong> clockwise, adding one sharp each step:<br><strong>C (0♯) → G (1♯: F♯) → D (2♯) → A (3♯) → E (4♯) → B (5♯)</strong><br>Move counter-clockwise by <strong>perfect 4ths (+5 semitones)</strong> and each step adds one flat:<br><strong>C (0♭) → F (1♭: B♭) → B♭ (2♭) → E♭ (3♭) → A♭ (4♭)</strong>',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 67, 74, 69], rootMidi: 60 },
        audio: [
          { label: '♪ Adding flats counter-clockwise: C → F → B♭', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [58, 62, 65]] } }
        ]
      },
      {
        title: 'A/B Ear Contrast: Same I–V–vi–IV, two keys',
        body: 'Here is the exact same progression in <strong>C major</strong> and transposed up a whole step to <strong>D major</strong> (just two notches clockwise on the wheel). Notice the emotional story is <em>100% identical</em> — only the pitch ceiling shifts to fit your voice.',
        audio: [
          { label: '♪ Key of C: C → G → Am → F', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: '♪ Key of D (+2 semitones): D → A → Bm → G', play: { kind: 'progression', chords: [[62, 66, 69], [57, 61, 64], [59, 62, 66], [55, 59, 62]] } }
        ]
      },
      {
        title: 'Modern writing: Neighbor chords live next door',
        body: 'Best bonus on the wheel: for <em>any</em> major key, its <strong>IV</strong> chord sits one step to the left, and its <strong>V</strong> chord sits one step to the right! Around <strong>C</strong> sit <strong>F (IV)</strong> and <strong>G (V)</strong>. Around <strong>G</strong> sit <strong>C (IV)</strong> and <strong>D (V)</strong>.<br><br><strong>Practice drill:</strong> Take your favorite 4-chord progression in Roman numerals (like <strong>I–V–vi–IV</strong>) and transpose it one step clockwise (<strong>C → G</strong>) and one step counter-clockwise (<strong>C → F</strong>). Sing the chorus in all three keys to hear where your tone feels richest.',
        audio: [
          { label: '♪ Key of G: G → D → Em → C (I–V–vi–IV)', play: { kind: 'progression', chords: [[55, 59, 62], [62, 66, 69], [64, 67, 71], [60, 64, 67]] } }
        ],
        tip: '<strong>Quick sharps order:</strong> Sharps always arrive in the exact order <strong>F♯ – C♯ – G♯ – D♯ – A♯ – E♯ – B♯</strong>. Flats arrive strictly backward: <strong>B♭ – E♭ – A♭ – D♭ – G♭ – C♭ – F♭</strong>.'
      },
      {
        title: 'Check 1: Transpose to fit a singer',
        quiz: {
          prompt: 'A song in <strong>C major (I–V–vi–IV = C–G–Am–F)</strong> feels a little too high to sing comfortably. You shift it down to <strong>G major</strong>. What are the new chords?',
          options: [
            'G – D – Em – C',
            'G – C – Dm – F',
            'G – A – Bm – D',
            'G – F – Em – C'
          ],
          answer: 0,
          explain: 'Keeping the Roman numerals I–V–vi–IV in G major (1♯: F♯) immediately gives G – D – Em – C.'
        }
      },
      {
        title: 'Check 2: Build G major’s V chord',
        pianoQuiz: {
          prompt: 'One step clockwise from G on the Circle of Fifths is D (its <strong>V</strong> chord). Tap the 3 keys of <strong>D major (D – F♯ – A)</strong>.',
          target: [62, 66, 69],
          explain: 'G major has one sharp (F♯), turning its V chord into D – F♯ – A (D major).'
        }
      }
    ]
  }
};
