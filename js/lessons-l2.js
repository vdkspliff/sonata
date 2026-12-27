/**
 * Sonata — Intermediate (L2) Interactive Lessons (17 handcrafted lessons)
 */

export const LESSONS_L2 = {
  'rm-maj7-min7': {
    duration: '5 min',
    slides: [
      {
        title: 'Why adding one note changes everything',
        body: 'Triads are the sturdy primary colors of harmony: joyful, sad, bright, tense. When you stack one more skip (a 3rd) on top of a triad, you add the <strong>7th</strong> — and suddenly the chord gains <em>atmosphere</em>. A plain C major triad feels open and direct; add B on top and it blooms into a warm, sunlit sunset. A plain D minor triad feels earnest; add C on top and it turns velvety, nocturnal, and reflective.',
        audio: [
          { label: '♪ C major triad (C–E–G)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Cmaj7 (C–E–G–B)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ D minor triad (D–F–A)', play: { kind: 'chord', midis: [62, 65, 69] } },
          { label: '♪ Dm7 (D–F–A–C)', play: { kind: 'chord', midis: [62, 65, 69, 72] } }
        ]
      },
      {
        title: 'How to build Maj7 and min7',
        body: 'Think of both chords as a triad wearing a matching crown — two stacked 3rds, then one more 3rd on top:<br>• <strong>Major 7th (Maj7): 1 – 3 – 5 – 7</strong><br>A major triad (1–3–5) plus a <em>major 7th</em> — the note just <strong>one half-step</strong> below the root (11 semitones above 1). Example: <strong>Cmaj7 = C–E–G–B</strong>.<br>• <strong>Minor 7th (min7): 1 – ♭3 – 5 – ♭7</strong><br>A minor triad (1–♭3–5) plus a <em>minor 7th</em> — the note <strong>two half-steps (a whole step)</strong> below the root (10 semitones above 1). Example: <strong>Dm7 = D–F–A–C</strong>.',
        staff: { midis: [60, 64, 67, 71], stacked: true },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67, 71], rootMidi: 60 }
      },
      {
        title: 'Hear the color shift side by side',
        body: 'The easiest way to lock Maj7 and min7 into your ear is to build them on the <strong>same root (C)</strong>. Listen closely to the inner clash of <strong>Cmaj7</strong>: the B sits only a half-step below the next C, creating a shimmering, nostalgic rub. Now compare <strong>Cm7</strong>: lowering both the 3rd (E→E♭) and the 7th (B→B♭) rounds off every sharp edge into smooth, effortless warmth.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 67, 70], rootMidi: 60, preferFlats: true },
        audio: [
          { label: '♪ Cmaj7 (C–E–G–B)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Cm7 (C–E♭–G–B♭)', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
          { label: '♪ Lush ii7 → V7 → Imaj7 taste', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } }
        ]
      },
      {
        title: 'In the real world & at the keyboard',
        body: '<strong>Maj7</strong> chords anchor lo-fi hip-hop, neo-soul, bossa nova, and film scores whenever a composer wants tender nostalgia without gloom (think Bill Evans, Debussy, or Studio Ghibli). <strong>min7</strong> chords are the heartbeat of funk, R&amp;B, and jazz — smooth enough to loop for minutes without sounding stark.<br><br><strong>Practice drill:</strong> Play <strong>Cmaj7 → Am7 → Fmaj7 → Dm7</strong> slowly. Notice how each chord shares <em>two or three notes</em> with its neighbor, letting your hand glide smoothly instead of jumping.',
        audio: [
          { label: '♪ Cmaj7 → Am7 → Fmaj7 → Dm7', play: { kind: 'progression', chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [62, 65, 69, 72]] } }
        ],
        tip: '<strong>Common trap:</strong> A plain “<strong>7</strong>” symbol (like C7) is <em>never</em> a Maj7 chord — it means a dominant 7th with a <strong>♭7 (B♭)</strong>. Always look for “maj7” or “△7” when you want that dreamy natural 7th.'
      },
      {
        title: 'Check 1: Build Cmaj7 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of a <strong>Cmaj7 chord (C – E – G – B)</strong>.',
          target: [60, 64, 67, 71],
          explain: 'A C major triad (C–E–G) crowned by the major 7th (B), sitting just one half-step below C.'
        }
      },
      {
        title: 'Check 2: Spell the minor 7th chord',
        quiz: {
          prompt: 'Which four notes spell a <strong>Dm7</strong> chord, and why does it feel smoother than a D minor triad?',
          options: [
            'D – F – A – C♯ (leading-tone sparkle)',
            'D – F – A – C (minor triad + minor 7th, ♭7)',
            'D – F♯ – A – C (major triad + minor 7th)',
            'D – F – A♭ – C (diminished triad + minor 7th)'
          ],
          answer: 1,
          explain: 'Dm7 pairs a D minor triad (D–F–A) with C, a whole step below D (♭7). That minor 7th softens the triad into velvet warmth.'
        }
      }
    ]
  },

  'rm-dom7': {
    duration: '5 min',
    slides: [
      {
        title: 'The chord with built-in gravity',
        body: 'If Maj7 floats like a daydream and min7 lounges on velvet, the <strong>dominant 7th chord (7)</strong> leans forward like a runner in the starting blocks. Play <strong>G7</strong> and pause: your ear practically begs for the next chord. That urgent pull toward home is the engine behind centuries of classical cadences, jazz turnarounds, and twelve-bar blues.',
        audio: [
          { label: '♪ G7 (hangs in suspense)', play: { kind: 'chord', midis: [55, 59, 62, 65] } },
          { label: '♪ G7 → C (instant relief)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Formula & the secret tritone inside',
        body: 'A dominant 7th chord combines a <strong>major triad</strong> with a <strong>minor 7th</strong>: <strong>1 – 3 – 5 – ♭7</strong>.<br>In C major, the diatonic 7th chord built on the 5th degree (G) is <strong>G7: G – B – D – F</strong>.<br><br>Why does it pull so hard? Look inside at the 3rd (<strong>B</strong>) and the ♭7th (<strong>F</strong>). They are <strong>6 semitones apart</strong> — a restless <strong>tritone</strong> (specifically a diminished 5th). Neither note feels settled, so both clamor to resolve.',
        staff: { midis: [55, 59, 62, 65], stacked: true },
        piano: { startMidi: 55, octaves: 2, highlights: [55, 59, 62, 65], rootMidi: 55 },
        audio: [
          { label: '♪ Just the tritone (B–F)', play: { kind: 'interval', midis: [59, 65] } },
          { label: '♪ Tritone resolves to C–E', play: { kind: 'progression', chords: [[59, 65], [60, 64]] } }
        ]
      },
      {
        title: 'Two-voice magnet: contrary half-step resolution',
        body: 'Listen to how effortlessly the voices move when <strong>G7</strong> resolves to <strong>C</strong>:<br>• <strong>B</strong> (the leading tone) pulls <em>up</em> a half-step to <strong>C</strong>.<br>• <strong>F</strong> (the chordal 7th) relaxes <em>down</em> a half-step to <strong>E</strong>.<br>• <strong>G</strong> leaps down a 5th (or up a 4th) to anchor the bass on <strong>C</strong>.<br><br>Compare all three 7th chord flavors on C below — hear how the single change of the 3rd or 7th flips the mood completely.',
        audio: [
          { label: '♪ Cmaj7 (1–3–5–7: dreamy)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ C7 (1–3–5–♭7: pulling forward)', play: { kind: 'chord', midis: [60, 64, 67, 70] } },
          { label: '♪ Cm7 (1–♭3–5–♭7: mellow)', play: { kind: 'chord', midis: [60, 63, 67, 70] } }
        ]
      },
      {
        title: 'Dominant 7ths beyond V7',
        body: 'Classical theory puts dominant 7ths primarily on <strong>V7</strong> so they resolve home to I. Blues, funk, and rock discovered a cheeky twist: treat <em>every</em> chord like a dominant 7th (<strong>C7, F7, G7</strong>) and enjoy that gritty, energetic buzz without demanding immediate resolution.<br><br><strong>Practice drill:</strong> Isolate the two “guide tones” (<strong>B and F</strong>) in your right hand while your left hand plays <strong>G → C</strong>. Those two notes carry the entire harmonic story.',
        tip: '<strong>Common trap:</strong> Remember to spell the ♭7 properly for the root! <strong>F7</strong> is <strong>F–A–C–E♭</strong> (not D♯), and <strong>C7</strong> is <strong>C–E–G–B♭</strong> (not A♯). A 7th chord must always skip letter names: 1–3–5–7.'
      },
      {
        title: 'Check 1: Build G7 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of a <strong>G7 chord (G – B – D – F)</strong>.',
          target: [55, 59, 62, 65],
          explain: 'G major triad (G–B–D) plus the minor 7th (F). Notice the B–F tritone humming inside.'
        }
      },
      {
        title: 'Check 2: How the tritone resolves',
        quiz: {
          prompt: 'When <strong>G7</strong> resolves to <strong>C</strong>, how do the tritone notes <strong>B</strong> and <strong>F</strong> naturally move?',
          options: [
            'B moves down to A; F moves up to G',
            'B moves up a half-step to C; F moves down a half-step to E',
            'Both notes move up a whole step together',
            'B stays on B; F moves down to E'
          ],
          answer: 1,
          explain: 'This inward half-step squeeze (B→C and F→E) is the signature voice-leading engine of dominant resolution.'
        }
      }
    ]
  },

  'rm-half-dim-dim7': {
    duration: '6 min',
    slides: [
      {
        title: 'Noir tension and cinematic suspense',
        body: 'When music needs mystery, heartbreak, or a dramatic plot twist, composers reach for the <strong>diminished 7th family</strong>. Both half-diminished (<strong>ø7</strong>) and fully diminished (<strong>°7</strong>) chords narrow the 5th by a half-step — giving them a dark, lean silhouette that major and minor chords cannot imitate.',
        audio: [
          { label: '♪ Bm7♭5 / Bø7 (bittersweet noir)', play: { kind: 'chord', midis: [59, 62, 65, 69] } },
          { label: '♪ C°7 (dramatic suspense)', play: { kind: 'chord', midis: [60, 63, 66, 69] } }
        ]
      },
      {
        title: 'Exact construction: one half-step apart',
        body: 'Both chords begin with a <strong>diminished triad (1 – ♭3 – ♭5)</strong>. Only the top note separates them:<br>• <strong>Half-diminished (ø7 or m7♭5): 1 – ♭3 – ♭5 – ♭7</strong><br>Adds a minor 7th (10 semitones). Example: <strong>Bm7♭5 = B – D – F – A</strong>. On root C: <strong>Cø7 = C – E♭ – G♭ – B♭</strong>.<br>• <strong>Fully diminished (°7 or dim7): 1 – ♭3 – ♭5 – 𝄫7</strong><br>Adds a <em>diminished 7th</em> (9 semitones — enharmonically the same pitch as a major 6th). Example: <strong>C°7 = C – E♭ – G♭ – B𝄫</strong> (same key as A).',
        staff: { midis: [60, 63, 66, 69], stacked: true, preferFlats: true },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 66, 69], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Parallel ear test: ø7 vs °7',
        body: 'Listen to <strong>Cø7</strong> and <strong>C°7</strong> back to back. Notice why <strong>°7</strong> sounds so eerie and ungrounded: its notes sit at <strong>0, 3, 6, and 9 semitones</strong> — dividing the 12-tone octave into four identical <strong>minor 3rds</strong>! Because it contains <em>two</em> overlapping tritones (C–G♭ and E♭–B𝄫), your ear genuinely cannot tell which note is the root. <strong>ø7</strong>, with only one tritone, feels warmer and more directional.',
        audio: [
          { label: '♪ Cø7 (C–E♭–G♭–B♭)', play: { kind: 'chord', midis: [60, 63, 66, 70] } },
          { label: '♪ C°7 (C–E♭–G♭–B𝄫)', play: { kind: 'chord', midis: [60, 63, 66, 69] } },
          { label: '♪ C°7 arpeggiated (minor 3rds)', play: { kind: 'scale', midis: [60, 63, 66, 69, 72] } }
        ]
      },
      {
        title: 'Where composers deploy each chord',
        body: '• <strong>Half-diminished (iiø7)</strong> launches the classic <strong>minor ii–V–i</strong> cadence: <strong>Bm7♭5 → E7 → Am</strong>. It appears in nearly every minor jazz standard, ballad, and tango.<br>• <strong>Fully diminished (°7)</strong> excels as a <em>passing chord</em> (C → C♯°7 → Dm) or a <em>magic portal</em> to modulate: because all four notes are symmetrical, any note in <strong>G♯°7</strong> can act as a leading tone to a brand-new key!',
        audio: [
          { label: '♪ Minor iiø–V7–i (Bm7♭5 → E7 → Am)', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]] } },
          { label: '♪ Passing °7 (C → C♯°7 → Dm7)', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } }
        ],
        tip: '<strong>Spelling tip:</strong> Always write the 7th of <strong>C°7</strong> as <strong>B𝄫</strong> (double-flat), not A. Keeping the letters C–E–G–B reminds your brain that the chord functions as a 7th chord, not a C diminished 6th.'
      },
      {
        title: 'Check 1: Why °7 sounds symmetrical',
        quiz: {
          prompt: 'Which interval separates every adjacent pair of notes in a fully diminished 7th (°7) chord?',
          options: [
            'Major 2nd (2 semitones)',
            'Minor 3rd (3 semitones)',
            'Major 3rd (4 semitones)',
            'Perfect 4th (5 semitones)'
          ],
          answer: 1,
          explain: 'A °7 chord stacks three minor 3rds (0–3–6–9 semitones), dividing the 12-semitone octave symmetrically.'
        }
      },
      {
        title: 'Check 2: Spotting ø7 in a minor key',
        quiz: {
          prompt: 'In the key of <strong>A minor</strong>, which chord plays the role of <strong>iiø7</strong> to launch a minor iiø–V7–i progression?',
          options: [
            'Bm7♭5 (B–D–F–A)',
            'B°7 (B–D–F–A♭)',
            'Dm7 (D–F–A–C)',
            'E7 (E–G♯–B–D)'
          ],
          answer: 0,
          explain: 'Using natural A minor notes above B gives B–D–F–A — a half-diminished chord (Bm7♭5) that leads cleanly into E7 → Am.'
        }
      }
    ]
  },

  'rm-sus': {
    duration: '4 min',
    slides: [
      {
        title: 'Open air: chords without a gender',
        body: 'The <strong>3rd</strong> of a chord is the single note that decides whether it sounds major (happy/bright) or minor (sad/dark). What happens if you temporarily lift the 3rd out and replace it with a neighbor? You get a <strong>suspended chord</strong> — airy, luminous, and hovering in gentle suspense, like a singer holding a breath before finishing the phrase.',
        audio: [
          { label: '♪ Csus4 (floating, open)', play: { kind: 'chord', midis: [60, 65, 67] } },
          { label: '♪ Csus4 → C (gentle landing)', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
          { label: '♪ Csus2 (shimmering, modern)', play: { kind: 'chord', midis: [60, 62, 67] } }
        ]
      },
      {
        title: 'Two shapes: sus4 and sus2',
        body: 'Both suspended chords keep the <strong>root (1)</strong> and the <strong>perfect 5th (5)</strong> steady, swapping only the middle note:<br>• <strong>sus4 (1 – 4 – 5)</strong>: replaces the 3rd with the perfect 4th. Example: <strong>Csus4 = C – F – G</strong>. F sits just one half-step above E, creating a cozy pull downward.<br>• <strong>sus2 (1 – 2 – 5)</strong>: replaces the 3rd with the major 2nd. Example: <strong>Csus2 = C – D – G</strong>. D sits a whole step below E, feeling wide and windswept.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 67], rootMidi: 60 },
        staff: { midis: [60, 65, 67], stacked: true }
      },
      {
        title: 'Compare the pull: sus4 vs sus2 vs major',
        body: 'Notice how differently the two suspensions behave when placed next to a plain C major triad. <strong>sus4</strong> leans <em>downward</em> — your ear hears F wanting to step down a half-step to E. <strong>sus2</strong> feels more balanced and modern; pop and ambient artists often let a sus2 float freely without ever resolving it.',
        audio: [
          { label: '♪ Csus4 → C (4 falls to 3)', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
          { label: '♪ Csus2 → C (2 rises to 3)', play: { kind: 'progression', chords: [[60, 62, 67], [60, 64, 67]] } },
          { label: '♪ Gsus4 → G7 → C (classic ending)', play: { kind: 'progression', chords: [[55, 60, 62], [55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'In songwriting & practice',
        body: 'From The Who and Tom Petty to acoustic folk, gospel, and worship music, suspended chords turn static strumming into living melodies. Try inserting <strong>sus4 → triad</strong> on the final beat of any long chord, or play <strong>Dsus2</strong> and <strong>Asus4</strong> to give simple progressions wide-screen shimmer.<br><br><strong>Practice drill:</strong> Play a C major chord, then nudge only your middle finger: <strong>E → F → E → D → E</strong>. Keep C and G anchored as calm bookends.',
        tip: '<strong>Common trap:</strong> A true <strong>sus</strong> chord contains <em>no 3rd</em>. If you keep E in the chord alongside F or D, you are playing an <em>add</em> chord (like Cadd9 or Cadd11), which has a denser, crunchier rub.'
      },
      {
        title: 'Check 1: Build Csus4 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>Csus4 chord (C – F – G)</strong>.',
          target: [60, 65, 67],
          explain: 'Replace the 3rd (E) with the 4th (F). Notice how clearly F wants to relax down one half-step to E.'
        }
      },
      {
        title: 'Check 2: Why suspended chords feel open',
        quiz: {
          prompt: 'Why does a <strong>Csus2</strong> or <strong>Csus4</strong> chord sound neither purely major nor purely minor?',
          options: [
            'Because it drops the root note',
            'Because it replaces the 3rd, which defines major vs. minor quality',
            'Because it lowers the 5th to a tritone',
            'Because it adds a minor 7th on top'
          ],
          answer: 1,
          explain: 'Without the 3rd (E or E♭), a suspended chord leaves its emotional color open until it resolves.'
        }
      }
    ]
  },

  'rm-add9': {
    duration: '4 min',
    slides: [
      {
        title: 'Extra sparkle without jazz complexity',
        body: 'Sometimes a plain triad feels a little too simple, yet a full 7th chord shifts the vibe too far into jazz or R&amp;B. Enter <strong>add9</strong> and <strong>6th chords</strong>: gentle harmonic garnishes that keep the grounded clarity of a triad while adding a halo of indie shimmer or vintage warmth.',
        audio: [
          { label: '♪ C major triad (plain)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Cadd9 (bright, crystalline)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ C6 (warm, vintage hug)', play: { kind: 'chord', midis: [60, 64, 67, 69] } }
        ]
      },
      {
        title: 'Formulas & letter math',
        body: '• <strong>add9 (1 – 3 – 5 – 9)</strong>: keeps the entire major (or minor) triad intact and adds the <strong>2nd an octave higher (the 9th)</strong> — skipping the 7th completely. Example: <strong>Cadd9 = C – E – G – D</strong>.<br>• <strong>Major 6th (1 – 3 – 5 – 6)</strong>: adds the major 6th right above the 5th. Example: <strong>C6 = C – E – G – A</strong>.<br>• <strong>Minor 6th (1 – ♭3 – 5 – 6)</strong>: pairs a minor triad with the bright major 6th — instant film-noir mystery! Example: <strong>Am6 = A – C – E – F♯</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67, 69], rootMidi: 60 },
        staff: { midis: [60, 64, 67, 74], stacked: true }
      },
      {
        title: 'Compare: Cadd9 vs Cmaj9 vs Csus2',
        body: 'Three chords with the letter <strong>D</strong> — listen to how distinct their personalities are:<br>• <strong>Csus2 (C–D–G)</strong>: no 3rd, open and airy.<br>• <strong>Cadd9 (C–E–G–D)</strong>: keeps the 3rd, skips the 7th — crisp acoustic pop sparkle.<br>• <strong>Cmaj9 (C–E–G–B–D)</strong>: adds both the major 7th (B) and the 9th (D) — lush, cinematic neo-soul.',
        audio: [
          { label: '♪ Csus2 (no 3rd)', play: { kind: 'chord', midis: [60, 62, 67] } },
          { label: '♪ Cadd9 (triad + 9, no 7th)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ Cmaj9 (triad + 7th + 9)', play: { kind: 'chord', midis: [60, 64, 67, 71, 74] } }
        ]
      },
      {
        title: 'Songwriting tricks & secret identity',
        body: 'Here is a delightful theory secret: <strong>C6 (C–E–G–A)</strong> contains the <em>exact same four notes</em> as <strong>Am7 (A–C–E–G)</strong>! Only the bass note decides whether it feels like a sunny vintage ending (C6) or a mellow minor groove (Am7).<br><br><strong>Practice drill:</strong> Play a classic pop progression with add9 sparkle — <strong>Cadd9 → G → Am7 → F</strong> — keeping the high <strong>D</strong> ringing smoothly where it fits.',
        audio: [
          { label: '♪ C6 (C in bass) vs Am7 (A in bass)', play: { kind: 'progression', chords: [[60, 64, 67, 69], [57, 60, 64, 67]] } },
          { label: '♪ Am6 (noir minor 6th)', play: { kind: 'chord', midis: [57, 60, 64, 66] } }
        ],
        tip: '<strong>Common trap:</strong> On guitar and piano alike, beginners often confuse <strong>Cadd9</strong> with <strong>Cmaj9</strong>. If there is no B (or B♭) in the chord, it is an <em>add9</em> — never a full 9th chord.'
      },
      {
        title: 'Check 1: Build C6 on the keys',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of a <strong>C6 chord (C – E – G – A)</strong>.',
          target: [60, 64, 67, 69],
          explain: 'C major triad (C–E–G) plus the major 6th (A) — the exact same pitch collection as Am7, voiced with C as home!'
        }
      },
      {
        title: 'Check 2: add9 vs maj9',
        quiz: {
          prompt: 'What is the essential difference between a <strong>Cadd9</strong> chord and a <strong>Cmaj9</strong> chord?',
          options: [
            'Cadd9 drops the 5th (G)',
            'Cadd9 omits the 7th (B)',
            'Cadd9 lowers the 3rd to E♭',
            'They contain the exact same notes'
          ],
          answer: 1,
          explain: '“add9” attaches the 9th (D) straight onto a triad without adding the 7th. Cmaj9 includes both B and D.'
        }
      }
    ]
  },

  'rm-dorian': {
    duration: '5 min',
    slides: [
      {
        title: 'Minor with a hopeful glow',
        body: 'Meet <strong>Dorian</strong> — the favorite minor mode of jazz soloists, funk keyboardists, and cinematic storytellers. Where natural minor can feel heavy or resigned, Dorian lifts the curtain just enough to let in a cool, soulful ray of light. It feels confident, nocturnal, and irresistibly groovy.',
        audio: [
          { label: '♪ C Dorian scale', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72] } },
          { label: '♪ Dorian mood vamp (Cm7 → F7)', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 57, 60, 63]] } }
        ]
      },
      {
        title: 'Parallel method: one single note changes',
        body: 'Never memorize modes only as “white keys starting on D.” Your ear learns modes far faster in <strong>parallel</strong> — keeping the home note fixed on <strong>C</strong>.<br><br>• <strong>C Natural Minor:</strong> C – D – E♭ – F – G – <strong>A♭</strong> – B♭ – C<br>• <strong>C Dorian:</strong> C – D – E♭ – F – G – <strong>A♮</strong> – B♭ – C<br><br>Only degree <strong>6</strong> moves (A♭ → A♮). Its formula is <strong>1 – 2 – ♭3 – 4 – 5 – 6 – ♭7</strong>.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 63, 65, 67, 69, 70, 72], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Side-by-side ear test: Natural Minor vs Dorian',
        body: 'Listen to both scales back to back on C, paying laser attention to the <strong>6th note</strong>. When <strong>A♭</strong> drops darkly back toward G, you hear Aeolian (natural minor). When <strong>A♮</strong> gleams brightly on the way up toward B♭, you hear Dorian.',
        audio: [
          { label: '♪ C Natural Minor (dark A♭)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 68, 70, 72] } },
          { label: '♪ C Dorian (bright A♮)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72] } },
          { label: '♪ Minor i7 → iv7 (Cm7 → Fm7)', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 56, 60, 63]] } },
          { label: '♪ Dorian i7 → IV7 (Cm7 → F7)', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 57, 60, 63]] } }
        ]
      },
      {
        title: 'The signature Dorian vamp & real songs',
        body: 'Because the 6th note is raised (A♮), the chord built on degree 4 is <strong>F–A–C–E♭</strong> — a <strong>MAJOR/dominant IV7 chord</strong> instead of minor Fm7! Vamping <strong>i7 → IV7 (Cm7 → F7)</strong> is the unmistakable DNA of Miles Davis’s <em>So What</em>, Santana’s <em>Oye Como Va</em>, and Daft Punk’s <em>Get Lucky</em>.<br><br><strong>Practice drill:</strong> Loop <strong>Cm7 → F7</strong> in your left hand and target the bright <strong>A♮</strong> in your right hand every time the chord changes to F7.',
        audio: [
          { label: '♪ Hear Cm7 → F7 vamp', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 57, 60, 63], [60, 63, 67, 70], [53, 57, 60, 63]] } }
        ],
        tip: '<strong>Common trap:</strong> Don’t confuse Dorian with a minor key that accidentally uses a major IV from melodic minor. True Dorian keeps the relaxed <strong>♭7 (B♭)</strong> so there is no harsh leading-tone pull back to C.'
      },
      {
        title: 'Check 1: Spot the signature Dorian degree',
        quiz: {
          prompt: 'Compared to <strong>Natural Minor</strong>, which single scale degree is raised in the <strong>Dorian</strong> mode?',
          options: ['The 3rd (♭3 → 3)', 'The 4th (4 → ♯4)', 'The 6th (♭6 → ♮6)', 'The 7th (♭7 → ♮7)'],
          answer: 2,
          explain: 'Raising only the 6th degree turns C Natural Minor (A♭) into C Dorian (A♮).'
        }
      },
      {
        title: 'Check 2: Harmonic consequence of Dorian',
        quiz: {
          prompt: 'Because C Dorian contains <strong>A♮</strong> instead of A♭, what quality is the <strong>IV7 chord</strong> built on F?',
          options: [
            'Fm7 (minor 7th)',
            'F7 (dominant 7th — F–A–C–E♭)',
            'Fmaj7 (major 7th)',
            'Fø7 (half-diminished)'
          ],
          answer: 1,
          explain: 'F–A–C–E♭ pairs a major 3rd (A♮) with the scale’s flat 7th (E♭), creating the iconic i7 → IV7 (Cm7 → F7) Dorian vamp.'
        }
      }
    ]
  },

  'rm-mixo': {
    duration: '5 min',
    slides: [
      {
        title: 'Sunny, grounded, and endlessly groovy',
        body: 'If Major (Ionian) sounds polished and buttoned-up, <strong>Mixolydian</strong> loosens the collar and opens the sunroof. It keeps every bright, cheerful major chord you love — yet smooths away the urgent classical pull at the top of the scale. That is why classic rock anthems, funk grooves, Celtic reels, and blues jams live in Mixolydian.',
        audio: [
          { label: '♪ C Mixolydian scale', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 70, 72] } },
          { label: '♪ Classic rock vamp (C → B♭ → F)', play: { kind: 'progression', chords: [[60, 64, 67], [58, 62, 65], [53, 57, 60]] } }
        ]
      },
      {
        title: 'Parallel construction: lower only the 7th',
        body: 'Start with a familiar C Major scale and lower <strong>only degree 7</strong> by one half-step:<br><br>• <strong>C Major (Ionian):</strong> C – D – E – F – G – A – <strong>B♮</strong> – C<br>• <strong>C Mixolydian:</strong> C – D – E – F – G – A – <strong>B♭</strong> – C<br><br>Formula: <strong>1 – 2 – 3 – 4 – 5 – 6 – ♭7</strong>. Because it keeps the major 3rd (E), Mixolydian is unmistakably a <em>major</em> mode — just more relaxed.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 70, 72], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Parallel ear test: Major vs Mixolydian',
        body: 'Compare the top of both scales carefully. In <strong>C Major</strong>, the B♮ clings tightly to C like a magnet, creating crisp finality. In <strong>C Mixolydian</strong>, the <strong>B♭</strong> sits a whole step below C — softening the ending into a swaggering, open loop that loves to repeat forever.',
        audio: [
          { label: '♪ C Major (sharp leading tone B♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Mixolydian (relaxed B♭)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 70, 72] } },
          { label: '♪ C7 home groove (I7 → IV)', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60]] } }
        ]
      },
      {
        title: 'Signature chords & real-world feel',
        body: 'Lowering degree 7 transforms the chords around your home key:<br>• The tonic 7th chord becomes <strong>I7 (C7)</strong> — giving Mixolydian its bluesy swagger.<br>• The chord a whole step below tonic becomes a proud <strong>♭VII major triad (B♭)</strong> — hear it in <em>Sweet Child o’ Mine</em>, <em>Norwegian Wood</em>, and <em>Hey Jude</em>’s famous outro.<br><br><strong>Practice drill:</strong> Alternate <strong>C → B♭ → C</strong> in your left hand while improvising freely with C Mixolydian in your right hand.',
        tip: '<strong>Common trap:</strong> In pop and rock, players often mistake <strong>I – ♭VII – IV</strong> (C–B♭–F) for the key of F major because B♭ is in F’s key signature. Trust your ear: <strong>C</strong> feels like home, so the music is in <strong>C Mixolydian</strong>!'
      },
      {
        title: 'Check 1: Turning Major into Mixolydian',
        quiz: {
          prompt: 'Which single note change converts <strong>C Major</strong> into <strong>C Mixolydian</strong>?',
          options: [
            'Raising F to F♯',
            'Lowering E to E♭',
            'Lowering B to B♭',
            'Lowering A to A♭'
          ],
          answer: 2,
          explain: 'Mixolydian is simply a Major scale with a lowered 7th degree (♭7).'
        }
      },
      {
        title: 'Check 2: Signature Mixolydian harmony',
        quiz: {
          prompt: 'In <strong>C Mixolydian</strong>, which chord sits a whole step below home and drives classic rock progressions like <em>Hey Jude</em>?',
          options: [
            'B diminished (vii°)',
            'B♭ Major (♭VII)',
            'B minor (vii)',
            'D♭ Major (♭II)'
          ],
          answer: 1,
          explain: 'With B♭ replacing B♮, the triad built on degree ♭7 is B♭–D–F — a warm, resonant ♭VII Major chord.'
        }
      }
    ]
  },

  'rm-lydian': {
    duration: '5 min',
    slides: [
      {
        title: 'Weightless wonder and silver-screen magic',
        body: 'Close your eyes and picture a spaceship lifting silently past the clouds, or a childhood bicycle taking flight across the moon. That unmistakable feeling of awe is <strong>Lydian</strong> — the brightest of all seven diatonic modes. Film composers like John Williams, Danny Elfman, and Joe Hisaishi reach for it whenever normal Major feels too ordinary.',
        audio: [
          { label: '♪ C Lydian scale (soaring lift)', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
          { label: '♪ Lydian wonder (C → D → C)', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Parallel construction: raise only the 4th',
        body: 'Start with C Major and raise <strong>only degree 4</strong> by one half-step:<br><br>• <strong>C Major (Ionian):</strong> C – D – E – <strong>F♮</strong> – G – A – B – C<br>• <strong>C Lydian:</strong> C – D – E – <strong>F♯</strong> – G – A – B – C<br><br>Formula: <strong>1 – 2 – 3 – ♯4 – 5 – 6 – 7</strong>. Because F♯ sits just one half-step below G, it lifts the melody upward instead of pulling back down toward E.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 66, 67, 69, 71, 72], rootMidi: 60 }
      },
      {
        title: 'Parallel ear test: why Major sinks & Lydian floats',
        body: 'In normal C Major, <strong>F♮</strong> clashes gently with E and drops back down like gravity. Raise that note to <strong>F♯</strong> and the downward pull vanishes — suddenly F♯ wants to float <em>upward</em> to G, creating an ethereal, shimmering horizon.',
        audio: [
          { label: '♪ C Major (grounded F♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Lydian (floating F♯)', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
          { label: '♪ Cmaj7♯11 (sparkling Lydian chord)', play: { kind: 'chord', midis: [60, 64, 66, 71] } }
        ]
      },
      {
        title: 'The magic II chord & jazz color',
        body: 'Raising F to F♯ flips the <strong>ii chord</strong> from humble D minor into a radiant <strong>D Major (II)</strong>! Alternating <strong>Cmaj7 → D (over a C bass or plain)</strong> instantly evokes cinematic wonder. In jazz, soloists love layering the <strong>♯4 (called the ♯11)</strong> on top of tonic Maj7 chords to avoid any dull clash with the 3rd.<br><br><strong>Practice drill:</strong> Play a warm Cmaj7 chord in your left hand and slowly glide through <strong>E – F♯ – G – B</strong> in your right hand. Listen to how weightless that F♯ feels.',
        tip: '<strong>Common trap:</strong> If you play C Lydian over a progression that spends too much time on G major, your ear will flip its home base to G! Anchor the <strong>C bass note</strong> clearly so C stays the magical center of gravity.'
      },
      {
        title: 'Check 1: Identifying the Lydian alteration',
        quiz: {
          prompt: 'Which signature altered scale degree defines the <strong>Lydian</strong> mode?',
          options: ['♭7', '♯4', '♭2', '♭6'],
          answer: 1,
          explain: 'Lydian is a Major scale with a raised 4th (♯4), removing the normal downward pull of degree 4.'
        }
      },
      {
        title: 'Check 2: Lydian’s signature chord pair',
        quiz: {
          prompt: 'In <strong>C Lydian</strong>, raising F to F♯ transforms the diatonic chord built on D into which radiant chord?',
          options: [
            'Dm (minor ii)',
            'D Major (major II)',
            'D° (diminished ii°)',
            'D♭ Major (♭II)'
          ],
          answer: 1,
          explain: 'D–F♯–A is a bright D Major triad (II). Alternating I → II (C → D) over a C pedal is the quintessential Lydian sound.'
        }
      }
    ]
  },

  'rm-phrygian-locrian': {
    duration: '6 min',
    slides: [
      {
        title: 'Entering the shadows: Phrygian and Locrian',
        body: 'Now we step beyond sunlit major and soulful minor into the two darkest diatonic modes. <strong>Phrygian</strong> bristles with fiery tension — think flamenco guitar, epic battle themes, and ancient drama. <strong>Locrian</strong> goes one shadow deeper: even the home chord itself is unstable and diminished, making it the soundtrack of eerie suspense.',
        audio: [
          { label: '♪ C Phrygian (dramatic ♭2)', play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72] } },
          { label: '♪ C Locrian (unsettled ♭2 & ♭5)', play: { kind: 'scale', midis: [60, 61, 63, 65, 66, 68, 70, 72] } }
        ]
      },
      {
        title: 'Formulas side by side',
        body: '• <strong>C Phrygian: 1 – ♭2 – ♭3 – 4 – 5 – ♭6 – ♭7</strong><br>Notes: <strong>C – D♭ – E♭ – F – G – A♭ – B♭ – C</strong>.<br>Natural minor plus a lowered <strong>♭2 (D♭)</strong> sitting one sharp half-step above home.<br><br>• <strong>C Locrian: 1 – ♭2 – ♭3 – 4 – ♭5 – ♭6 – ♭7</strong><br>Notes: <strong>C – D♭ – E♭ – F – G♭ – A♭ – B♭ – C</strong>.<br>Phrygian with a lowered <strong>♭5 (G♭)</strong> — leaving the home triad diminished (C–E♭–G♭).',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 61, 63, 65, 67, 68, 70, 72], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Hear the Phrygian half-step & Locrian instability',
        body: 'In <strong>Phrygian</strong>, alternating <strong>i ↔ ♭II (Cm ↔ D♭)</strong> creates an unmistakable descending squeeze (D♭ → C). In <strong>Locrian</strong>, try resting on the home chord <strong>C° (C–E♭–G♭)</strong>: without a stable perfect 5th, the ground itself feels like it is tilting beneath your feet.',
        audio: [
          { label: '♪ Phrygian vamp (Cm → D♭ → Cm)', play: { kind: 'progression', chords: [[60, 63, 67], [61, 65, 68], [60, 63, 67]] } },
          { label: '♪ Locrian home chord (C° / Cm7♭5)', play: { kind: 'chord', midis: [60, 63, 66, 70] } },
          { label: '♪ Compare: C Natural Minor (Cm → D°)', play: { kind: 'progression', chords: [[60, 63, 67], [62, 65, 68]] } }
        ]
      },
      {
        title: 'The complete 7-mode brightness ladder',
        body: 'Here is all of modal harmony in one memorable sweep from <strong>brightest to darkest</strong> — each step lowers exactly <em>one</em> note by a half-step:<br>1. <strong>Lydian</strong> (♯4) — weightless glow<br>2. <strong>Ionian / Major</strong> (all natural) — sunny &amp; resolved<br>3. <strong>Mixolydian</strong> (♭7) — relaxed rock/blues<br>4. <strong>Dorian</strong> (♭3, ♭7) — soulful minor<br>5. <strong>Aeolian / Nat. Minor</strong> (♭3, ♭6, ♭7) — classic minor<br>6. <strong>Phrygian</strong> (♭2, ♭3, ♭6, ♭7) — dark flamenco edge<br>7. <strong>Locrian</strong> (♭2, ♭3, ♭5, ♭6, ♭7) — eerie instability',
        tip: '<strong>Quick memory hook:</strong> Memorize the phrase <em>“<strong>L</strong>oud <strong>I</strong>guanas <strong>M</strong>ake <strong>D</strong>ancing <strong>A</strong>nts <strong>P</strong>lay <strong>L</strong>ute”</em> (Lydian → Ionian → Mixolydian → Dorian → Aeolian → Phrygian → Locrian). Going down the ladder always adds one flat!'
      },
      {
        title: 'Check 1: The Phrygian trademark',
        quiz: {
          prompt: 'Which lowered scale degree gives <strong>Phrygian</strong> its fierce half-step pull down to home?',
          options: ['♯4', '♭2', '♮6', '♮7'],
          answer: 1,
          explain: 'The ♭2 sits just one half-step above the tonic, creating the iconic ♭II → i flamenco/metal cadence.'
        }
      },
      {
        title: 'Check 2: Why Locrian is rarely a resting key',
        quiz: {
          prompt: 'What makes <strong>Locrian</strong> uniquely unstable compared to all other diatonic modes?',
          options: [
            'It has no 3rd degree',
            'Its 5th is lowered (♭5), making the tonic triad diminished',
            'It raises the 7th degree to a leading tone',
            'It only contains five notes'
          ],
          answer: 1,
          explain: 'With a diminished 5th (1–♭3–♭5), even the home chord contains a restless tritone and resists feeling settled.'
        }
      }
    ]
  },

  'rm-harm-min': {
    duration: '5 min',
    slides: [
      {
        title: 'Why minor keys needed one more sharp',
        body: 'Play a natural minor progression ending with <strong>v → i (Em → Am)</strong>. It sounds pleasant, modal, and gentle — almost medieval. Classical composers wanted the same electrifying dominant punch in minor that <strong>G7 → C</strong> delivers in major. Their brilliant fix was simple: raise the <strong>7th degree</strong> by one half-step.',
        audio: [
          { label: '♪ Natural minor: Em → Am (gentle)', play: { kind: 'progression', chords: [[52, 55, 59], [57, 60, 64]] } },
          { label: '♪ Harmonic minor: E7 → Am (magnetic!)', play: { kind: 'progression', chords: [[52, 56, 59, 62], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Building A Harmonic Minor',
        body: 'Start with <strong>A Natural Minor</strong> and raise <strong>only degree 7 (G → G♯)</strong>:<br><br>• <strong>A Natural Minor:</strong> A – B – C – D – E – F – <strong>G♮</strong> – A<br>• <strong>A Harmonic Minor:</strong> A – B – C – D – E – F – <strong>G♯</strong> – A<br><br>Formula: <strong>1 – 2 – ♭3 – 4 – 5 – ♭6 – 7</strong>. That single raised G♯ restores the <em>leading tone</em> sitting just one half-step below A.',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 59, 60, 62, 64, 65, 68, 69], rootMidi: 57 },
        staff: { midis: [57, 59, 60, 62, 64, 65, 68, 69], stacked: false }
      },
      {
        title: 'The exotic gap between ♭6 and ♮7',
        body: 'Listen closely to the top half of <strong>A Harmonic Minor</strong>. Raising G to G♯ while leaving F natural opens an unusual <strong>3-semitone gap (an augmented 2nd)</strong> between <strong>F and G♯</strong>. That dramatic leap gives harmonic minor its unforgettable baroque, klezmer, neoclassical, and Middle Eastern shimmer.',
        audio: [
          { label: '♪ A Natural Minor (smooth top)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
          { label: '♪ A Harmonic Minor (F → G♯ sparkle)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
          { label: '♪ Just the F–G♯ augmented 2nd', play: { kind: 'interval', midis: [65, 68], melodic: true } }
        ]
      },
      {
        title: 'Harmonic treasures unlocked by ♮7',
        body: 'Raising G to G♯ supercharges two chords in A minor:<br>• <strong>V7 becomes E7 (E–G♯–B–D)</strong> — a fierce dominant pulling home to Am.<br>• <strong>vii°7 becomes G♯°7 (G♯–B–D–F)</strong> — a dramatic fully diminished chord built straight from the scale!<br><br><strong>Practice drill:</strong> Play <strong>Am → Dm → E7 → Am</strong> and savor how firmly the G♯ snaps upward into A.',
        audio: [
          { label: '♪ Am → Dm → E7 → Am', play: { kind: 'progression', chords: [[57, 60, 64], [50, 53, 57], [52, 56, 59, 62], [57, 60, 64]] } }
        ],
        tip: '<strong>Common trap:</strong> Harmonic minor is <em>not</em> a different key signature! A minor still has zero sharps or flats at the clef; you write the <strong>G♯</strong> as an accidental whenever you want V7, E major, or G♯°7.'
      },
      {
        title: 'Check 1: Purpose of Harmonic Minor',
        quiz: {
          prompt: 'Why did composers create the <strong>Harmonic Minor</strong> scale?',
          options: [
            'To remove every sharp and flat from minor keys',
            'To create a half-step leading tone for a strong V7 → i resolution',
            'To make the minor scale sound like major pentatonic',
            'To lower the 5th degree like Locrian'
          ],
          answer: 1,
          explain: 'Raising degree 7 turns the gentle minor v chord into a dominant V7 chord with a magnetic leading tone.'
        }
      },
      {
        title: 'Check 2: The distinctive melodic leap',
        quiz: {
          prompt: 'In <strong>A Harmonic Minor</strong>, which wide interval appears between <strong>F (♭6)</strong> and <strong>G♯ (♮7)</strong>?',
          options: [
            'Minor 2nd (1 semitone)',
            'Major 2nd (2 semitones)',
            'Augmented 2nd (3 semitones)',
            'Perfect 4th (5 semitones)'
          ],
          answer: 2,
          explain: 'Keeping F natural while raising G to G♯ creates a 3-semitone augmented 2nd — the signature exotic color of harmonic minor.'
        }
      }
    ]
  },

  'rm-melodic-min': {
    duration: '5 min',
    slides: [
      {
        title: 'Smooth, sleek, and secretly one note from Major',
        body: 'As dramatic as harmonic minor is, classical singers found that 3-semitone leap (F→G♯) awkward to sing smoothly. So they simply raised the <strong>6th degree too</strong> on the way up! The result is <strong>Melodic Minor</strong> — sleek, cinematic, and so close to Major that it feels like minor wearing a tailored tuxedo.',
        audio: [
          { label: '♪ C Melodic Minor (ascending)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 71, 72] } },
          { label: '♪ Compare: C Harmonic Minor', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 68, 71, 72] } }
        ]
      },
      {
        title: 'The easiest formula to remember',
        body: 'Look at <strong>C Melodic Minor</strong> compared to <strong>C Major</strong>:<br><br>• <strong>C Major:</strong> C – D – <strong>E♮</strong> – F – G – A – B – C<br>• <strong>C Melodic Minor:</strong> C – D – <strong>E♭</strong> – F – G – A – B – C<br><br>Formula: <strong>1 – 2 – ♭3 – 4 – 5 – 6 – 7</strong>. Literally a Major scale with <em>just one lowered note</em>: the minor 3rd!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 63, 65, 67, 69, 71, 72], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Classical vs. Jazz: two traditions',
        body: 'Listen to how classical and modern jazz musicians treat the exact same scale:<br>• <strong>Classical:</strong> raises 6 and 7 while climbing <em>up</em> toward home, then relaxes back down into <strong>Natural Minor</strong> (♭7, ♭6) when descending.<br>• <strong>Jazz &amp; modern scoring:</strong> uses the ascending shape (<strong>1–2–♭3–4–5–6–7</strong>) both up <em>and</em> down — often called the <strong>jazz minor scale</strong>.',
        audio: [
          { label: '♪ Classical ascending (A♮, B♮)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 71, 72] } },
          { label: '♪ Classical descending (B♭, A♭)', play: { kind: 'scale', midis: [72, 70, 68, 67, 65, 63, 62, 60] } },
          { label: '♪ Cm(maj7) tonic color', play: { kind: 'chord', midis: [60, 63, 67, 71] } }
        ]
      },
      {
        title: 'Why jazz players adore melodic minor',
        body: 'Think of the jazz minor scale as a master key to modern harmony. Play C melodic minor over a <strong>Cm(maj7)</strong> chord for instant James Bond intrigue. Start the exact same notes on other degrees and you unlock powerhouse improvisation scales like <strong>Lydian Dominant</strong> (from degree 4) and the fiery <strong>Altered scale</strong> (from degree 7).<br><br><strong>Practice drill:</strong> Play a C Major scale, then change only E → E♭. Listen to how that single key flips the entire emotional universe.',
        tip: '<strong>Quick memory trick:</strong> Three minor scales, three clear jobs — <strong>Natural</strong> for pure modal color, <strong>Harmonic</strong> for strong V7→i chords, and <strong>Melodic</strong> for sleek lines and modern jazz harmony.'
      },
      {
        title: 'Check 1: One-note difference from Major',
        quiz: {
          prompt: 'How does ascending <strong>Melodic Minor</strong> differ from a <strong>Major scale</strong> on the same root?',
          options: [
            'It lowers the 3rd only (♭3)',
            'It lowers degrees 3, 6, and 7',
            'It raises the 4th (♯4)',
            'It lowers the 2nd (♭2)'
          ],
          answer: 0,
          explain: '1–2–♭3–4–5–6–7 shares six of its seven notes with Major — only the minor 3rd (♭3) makes it minor.'
        }
      },
      {
        title: 'Check 2: Classical vs. jazz usage',
        quiz: {
          prompt: 'How do <strong>jazz musicians</strong> typically treat the melodic minor scale differently from classical composers?',
          options: [
            'They omit the 5th degree entirely',
            'They keep the raised 6th and 7th both ascending and descending',
            'They always lower the 2nd degree on the way up',
            'They only play it over major triads'
          ],
          answer: 1,
          explain: 'Classical tradition descends as natural minor; jazz keeps the sleek 1–2–♭3–4–5–6–7 (“jazz minor”) shape in both directions.'
        }
      }
    ]
  },

  'rm-authentic': {
    duration: '5 min',
    slides: [
      {
        title: 'The musical period at the end of a sentence',
        body: 'In speech, your voice drops clearly at the end of a sentence so listeners know the thought is complete. In music, that punctuation mark is called a <strong>cadence</strong>. The strongest, most unmistakable period in Western harmony is the <strong>Authentic Cadence: V → I</strong> (or <strong>V7 → I</strong>).',
        audio: [
          { label: '♪ G → C (V → I triad cadence)', play: { kind: 'progression', chords: [[55, 59, 62], [60, 64, 67]] } },
          { label: '♪ G7 → C (V7 → I with tritone pull)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Why V → I feels so final',
        body: 'Three forces team up at once when <strong>G7</strong> resolves to <strong>C</strong>:<br>• <strong>Root motion:</strong> The bass drops a strong 5th (or climbs a 4th) from <strong>G</strong> to <strong>C</strong>.<br>• <strong>Leading tone:</strong> <strong>B</strong> glides up one half-step to <strong>C</strong>.<br>• <strong>Chordal 7th:</strong> <strong>F</strong> relaxes down one half-step to <strong>E</strong>.<br><br>Together, they convert maximum harmonic tension into complete stillness.',
        staff: { midis: [55, 59, 62, 65], stacked: true },
        piano: { startMidi: 55, octaves: 2, highlights: [60, 64, 67], rootMidi: 60 }
      },
      {
        title: 'PAC vs. IAC: two flavors of closure',
        body: 'Not every V → I ending carries the exact same finality:<br>• <strong>Perfect Authentic Cadence (PAC):</strong> Both V and I are in <em>root position</em>, and the melody ends cleanly on the <strong>tonic note (C)</strong> on top. Maximum “The End!”<br>• <strong>Imperfect Authentic Cadence (IAC):</strong> Either a chord is inverted, or the melody stops on the 3rd (E) or 5th (G) — still clearly finished, just slightly softer.',
        audio: [
          { label: '♪ PAC (C on top — total closure)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [48, 60, 64, 72]] } },
          { label: '♪ IAC (E on top — gentler finish)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67, 76]] } }
        ]
      },
      {
        title: 'Setting it up: ii → V → I',
        body: 'Great endings rarely slam onto V out of nowhere. Composers love preparing V with a <strong>predominant</strong> chord like <strong>ii (Dm)</strong> or <strong>IV (F)</strong>, creating the golden three-step arc: <strong>Home → Away → Tension → Home</strong> (<strong>C → Dm7 → G7 → C</strong>).<br><br><strong>Practice drill:</strong> Play <strong>Dm7 → G7 → C</strong> in three different keys (C, F, and G major) until your hands feel that drop-a-5th bass motion automatically.',
        audio: [
          { label: '♪ ii7 → V7 → I (Dm7 → G7 → C)', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67]] } }
        ],
        tip: '<strong>Ear check:</strong> If a song sounds like the curtain just dropped and the audience is ready to applaud, listen to the last two chords — almost certainly a <strong>Perfect Authentic Cadence (V → I)</strong>.'
      },
      {
        title: 'Check 1: Core motion of an Authentic Cadence',
        quiz: {
          prompt: 'Which chord progression defines an <strong>Authentic Cadence</strong>?',
          options: ['IV → I', 'V → I', 'V → vi', 'I → IV'],
          answer: 1,
          explain: 'Moving from dominant (V or V7) to tonic (I) produces the strongest harmonic closure in tonal music.'
        }
      },
      {
        title: 'Check 2: What makes it “Perfect”?',
        quiz: {
          prompt: 'Besides using V → I, which condition is required for a <strong>Perfect Authentic Cadence (PAC)</strong>?',
          options: [
            'The progression must end on a minor chord',
            'Both chords are in root position and the highest voice ends on the tonic (1)',
            'The melody must jump down an octave onto the 5th',
            'A sus4 chord must replace V'
          ],
          answer: 1,
          explain: 'A PAC demands root-position V and I chords plus the tonic note in the soprano (top) voice for absolute finality.'
        }
      }
    ]
  },

  'rm-plagal': {
    duration: '4 min',
    slides: [
      {
        title: 'The warm exhale: “A–men”',
        body: 'If the authentic cadence is a crisp exclamation mark or period, the <strong>Plagal Cadence (IV → I)</strong> is a gentle exhale at the end of a prayer. Sung at the close of hymns for centuries as <em>“A–men,”</em> it arrives home without pushing, pulling, or flashing a tritone.',
        audio: [
          { label: '♪ F → C (Plagal “Amen”)', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
          { label: '♪ G7 → C (Authentic contrast)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Why IV → I feels calm and comforting',
        body: 'Look at the notes of <strong>F → C</strong>:<br>• <strong>C</strong> stays glued right where it is — a comforting <em>common tone</em> tying both chords together.<br>• <strong>F</strong> drifts gently down a half-step to <strong>E</strong>.<br>• <strong>A</strong> drifts gently down a whole step to <strong>G</strong>.<br><br>No leading tone (B). No tritone (B–F). Just soft downward relaxation.',
        piano: { startMidi: 53, octaves: 2, highlights: [53, 57, 60], rootMidi: 60 },
        staff: { midis: [53, 57, 60], stacked: true }
      },
      {
        title: 'Double magic: the Minor Plagal Cadence',
        body: 'Songwriters from The Beatles to Radiohead discovered a breathtaking twist: make the IV chord <em>minor</em> (<strong>iv → I</strong>, or <strong>Fm → C</strong>). Lowering A to A♭ adds a tender, bittersweet ache right before landing warmly on major C — pure movie-ending heartbreak.',
        audio: [
          { label: '♪ Major Plagal: F → C (peaceful)', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
          { label: '♪ Minor Plagal: Fm → C (bittersweet!)', play: { kind: 'progression', chords: [[53, 56, 60], [60, 64, 67]] } },
          { label: '♪ Classic tag: G7 → C → F → C', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67], [53, 57, 60], [60, 64, 67]] } }
        ]
      },
      {
        title: 'In pop, gospel, and songwriting',
        body: 'Many songs follow a strong <strong>V → I</strong> with a soft <strong>IV → I</strong> “tag” to linger in the warmth a little longer. In gospel, folk, and indie ballads, <strong>IV → I</strong> often carries entire verses with zero dominant chords at all.<br><br><strong>Practice drill:</strong> Play <strong>C → F → Fm → C</strong> slowly and listen to the top note glide chromatically: <strong>G → A → A♭ → G</strong>.',
        audio: [
          { label: '♪ C → F → Fm → C (voice-leading gem)', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } }
        ],
        tip: '<strong>Ear check:</strong> If a cadence feels cozy and resolved with zero sharp tension before it — like humming “A-men” — you are hearing <strong>IV → I</strong>, not V → I.'
      },
      {
        title: 'Check 1: Identify the Plagal Cadence',
        quiz: {
          prompt: 'Which chord movement forms a classic <strong>Plagal (“Amen”) cadence</strong>?',
          options: ['IV → I', 'ii → V', 'V → vi', 'iii → I'],
          answer: 0,
          explain: 'IV → I resolves gently without a dominant tritone, anchored by the shared tonic note.'
        }
      },
      {
        title: 'Check 2: Emotional color of iv → I',
        quiz: {
          prompt: 'In the key of <strong>C major</strong>, what happens when you play a <strong>minor plagal cadence (Fm → C)</strong>?',
          options: [
            'It turns the ending into a dominant 7th cliffhanger',
            'The lowered A♭ adds a poignant, bittersweet pull down to G',
            'It removes the shared note C',
            'It modulates permanently to A minor'
          ],
          answer: 1,
          explain: 'Lowering the 3rd of IV (A → A♭) creates a tender half-step drop into G, giving the resolution aching beauty.'
        }
      }
    ]
  },

  'rm-deceptive': {
    duration: '5 min',
    slides: [
      {
        title: 'The plot twist cadence',
        body: 'Great storytelling knows how to build expectation — and then playfully dodge it. When a composer sets up <strong>G7</strong>, every fiber of your musical memory expects <strong>C major</strong>. Instead, the music sidesteps to <strong>A minor (vi)</strong>. Your brain catches its breath and smiles: <em>“Wait — we’re not done yet!”</em> That twist is the <strong>Deceptive Cadence (V → vi)</strong>.',
        audio: [
          { label: '♪ Expected: G7 → C', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
          { label: '♪ Deceptive twist: G7 → Am', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Why vi fools your ear so effortlessly',
        body: 'A random chord like F♯ major after G7 would sound jarring. <strong>A minor (vi)</strong> works like magic because it shares <strong>two out of three notes</strong> with C major:<br>• <strong>C major (I):</strong> <strong>C – E</strong> – G<br>• <strong>A minor (vi):</strong> A – <strong>C – E</strong><br><br>The tritone inside G7 still resolves smoothly! <strong>B</strong> still rises a half-step to <strong>C</strong>, and <strong>F</strong> still falls a half-step to <strong>E</strong> — only the bass sneaks <em>up</em> to <strong>A</strong> instead of landing on C.',
        piano: { startMidi: 55, octaves: 2, highlights: [57, 60, 64], rootMidi: 57 }
      },
      {
        title: 'Hear the emotional pivot: bright vs. bittersweet',
        body: 'Listen to a longer phrase that teases closure, dodges to <strong>vi</strong>, and then tries again to reach home. Notice how the deceptive cadence instantly buys extra emotional mileage — turning a simple 4-bar idea into an 8-bar journey.',
        audio: [
          { label: '♪ Full phrase: C → F → G7 → Am (twist!)', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [55, 59, 62, 65], [57, 60, 64]] } },
          { label: '♪ True ending: F → G7 → C (home)', play: { kind: 'progression', chords: [[53, 57, 60], [55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Where songwriters hide deceptive cadences',
        body: 'Deceptive cadences shine right before a <strong>bridge</strong>, a <strong>guitar solo</strong>, or a final emotional chorus repeat — anywhere you want to keep listeners leaning forward instead of packing up their coats.<br><br><strong>Practice drill:</strong> Play the end of a pop chorus — <strong>F → G → Am</strong> instead of <strong>F → G → C</strong>. Sing the final word on <strong>C</strong> above both chords and feel how the meaning of the lyric changes instantly.',
        tip: '<strong>Beyond vi:</strong> While <strong>V → vi</strong> is the classic deceptive cadence, modern composers also dodge to <strong>IV (G7 → F)</strong> or the dramatic borrowed <strong>♭VI (G7 → A♭)</strong> for huge cinematic plot twists.'
      },
      {
        title: 'Check 1: Name the surprise chord',
        quiz: {
          prompt: 'In a classic deceptive cadence in <strong>C major</strong>, <strong>G7 (V7)</strong> sidesteps to which unexpected chord?',
          options: ['F Major (IV)', 'A minor (vi)', 'D minor (ii)', 'C Major (I)'],
          answer: 1,
          explain: 'V → vi replaces the expected tonic (C) with the relative minor (Am), keeping the phrase alive with bittersweet energy.'
        }
      },
      {
        title: 'Check 2: Why the twist sounds smooth',
        quiz: {
          prompt: 'Why does <strong>A minor (vi)</strong> act as such a convincing substitute for <strong>C major (I)</strong> after G7?',
          options: [
            'It contains a tritone',
            'It shares two notes with C major (C and E), letting the tritone resolve properly',
            'It is built on the exact same root note C',
            'It removes all minor 3rds'
          ],
          answer: 1,
          explain: 'Because Am (A–C–E) shares C and E with C major, B→C and F→E still resolve normally while the bass steps up to A.'
        }
      }
    ]
  },

  'rm-1564': {
    duration: '5 min',
    slides: [
      {
        title: 'Four chords that built modern pop',
        body: 'There is a reason <strong>I – V – vi – IV</strong> shows up in everything from <em>Let It Be</em> and <em>With or Without You</em> to <em>Someone Like You</em> and <em>Take On Me</em>. It isn’t laziness — it’s remarkably balanced storytelling. Every single chord plays a clear emotional role in a single seamless loop.',
        audio: [
          { label: '♪ C → G → Am → F (I–V–vi–IV)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } }
        ]
      },
      {
        title: 'How the progression works inside',
        body: 'In <strong>C major</strong>, the four chords are:<br>• <strong>I (C):</strong> Home base — bright, grounded, optimistic.<br>• <strong>V (G):</strong> Lift &amp; momentum — steps away from home.<br>• <strong>vi (Am):</strong> Heart — a bittersweet <em>deceptive</em> turn (V → vi!) that deepens the mood.<br>• <strong>IV (F):</strong> Horizon — opens softly and leads gently back to C (<em>plagal</em> return!).<br><br>Notice those two classic cadences hiding inside: <strong>G → Am</strong> (deceptive) and <strong>F → C</strong> (plagal)!',
        piano: { startMidi: 53, octaves: 2, highlights: [60, 64, 67], rootMidi: 60 }
      },
      {
        title: 'Same four chords, four completely different moods',
        body: 'Because the loop is circular, simply <strong>starting on a different chord</strong> transforms its emotional gravity:<br>• <strong>I–V–vi–IV (C–G–Am–F):</strong> anthemic, hopeful pop.<br>• <strong>vi–IV–I–V (Am–F–C–G):</strong> yearning, dramatic minor vibe.<br>• <strong>IV–I–V–vi (F–C–G–Am):</strong> floating, nostalgic verse feel.',
        audio: [
          { label: '♪ Bright pop: C–G–Am–F (I–V–vi–IV)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: '♪ Emotional minor: Am–F–C–G (vi–IV–I–V)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } },
          { label: '♪ Floating start: F–C–G–Am (IV–I–V–vi)', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67], [55, 59, 62], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Making it your own',
        body: 'The chords are only a canvas — <em>rhythm, voicing, and melody</em> make the song unforgettable. Try adding <strong>add9</strong> sparkle, putting the 3rd in the bass (slash chords like <strong>G/B</strong> to walk smoothly C → G/B → Am), or changing the start chord between verse (<strong>vi–IV–I–V</strong>) and chorus (<strong>I–V–vi–IV</strong>).<br><br><strong>Practice drill:</strong> Transpose <strong>I–V–vi–IV</strong> to <strong>G major</strong>: <strong>G → D → Em → C</strong>. Notice how thinking in Roman numerals makes transposing instant.',
        tip: '<strong>Songwriting secret:</strong> Notice the bass line in <strong>C → G/B → Am → F</strong>: <strong>C – B – A – F</strong> glides downward effortlessly, giving even four simple chords cinematic flow.'
      },
      {
        title: 'Check 1: Transpose I–V–vi–IV to G major',
        quiz: {
          prompt: 'If <strong>I–V–vi–IV</strong> in C major is <strong>C–G–Am–F</strong>, what are the same four chords in the key of <strong>G major</strong>?',
          options: [
            'G – C – D – Em',
            'G – D – Em – C',
            'G – Am – D – C',
            'Em – C – G – D'
          ],
          answer: 1,
          explain: 'In G major: I = G, V = D, vi = Em, IV = C — giving G–D–Em–C.'
        }
      },
      {
        title: 'Check 2: Rotating the loop',
        quiz: {
          prompt: 'How does starting the exact same four chords on <strong>vi (vi–IV–I–V)</strong> change the feel of the song?',
          options: [
            'It turns every chord into a diminished 7th',
            'It shifts the emotional center to the relative minor, feeling moodier and more urgent',
            'It removes the IV chord completely',
            'It makes the progression sound identical'
          ],
          answer: 1,
          explain: 'Placing the minor vi chord on beat 1 anchors the ear in yearning, minor-leaning energy while keeping the same chords.'
        }
      }
    ]
  },

  'rm-form': {
    duration: '6 min',
    slides: [
      {
        title: 'How music tells a story over time',
        body: 'Great melodies are never random streams of notes. Like great stories, they balance <strong>repetition</strong> (so you remember the characters) with <strong>contrast</strong> (so you stay curious). Small rhythmic sparks called <strong>motifs</strong> grow into 4-bar <strong>phrases</strong> — and phrases link together into larger architecture called <strong>musical form</strong>.',
        audio: [
          { label: '♪ Short motif (3 notes)', play: { kind: 'scale', midis: [60, 64, 67] } },
          { label: '♪ Question phrase (ends on D / V)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
          { label: '♪ Answer phrase (resolves to C / I)', play: { kind: 'scale', midis: [60, 64, 67, 65, 62, 60] } }
        ]
      },
      {
        title: 'The musical period: Question and Answer',
        body: 'The most natural building block in melody writing is a pair of balanced phrases called a <strong>period</strong>:<br>• <strong>Antecedent (“Question” phrase):</strong> rises and pauses on tension — usually a <strong>half cadence ending on V</strong> (here ending on <strong>D</strong>, part of G).<br>• <strong>Consequent (“Answer” phrase):</strong> echoes the opening idea, then resolves cleanly to home — an <strong>authentic cadence ending on I</strong> (here landing on <strong>C</strong>).',
        audio: [
          { label: '♪ Question phrase (ends on D / V)', play: { kind: 'scale', midis: [60, 64, 67, 65, 64, 62] } },
          { label: '♪ Answer phrase (resolves to C / I)', play: { kind: 'scale', midis: [60, 64, 67, 65, 62, 60] } }
        ],
        staff: { midis: [60, 64, 67, 65, 64, 62], stacked: false }
      },
      {
        title: 'Two classic big-picture blueprints',
        body: 'Once you know how phrases pair into 8-bar sections, entire songs snap into focus:<br>• <strong>AABA (32-bar song form):</strong> The backbone of jazz standards and timeless ballads (<em>Over the Rainbow</em>, <em>Yesterday</em>). Three memorable <strong>A</strong> sections frame a fresh contrasting <strong>B</strong> section (the <strong>bridge</strong>).<br>• <strong>Verse – Chorus – Bridge:</strong> Modern pop and rock. The <strong>verse</strong> unfolds the story, the <strong>chorus</strong> delivers the peak emotional hook, and the <strong>bridge</strong> opens a window onto a new harmonic angle.',
        audio: [
          { label: '♪ Feel a 4-beat bar pulse', play: { kind: 'rhythm', pattern: [3, 1, 2, 1], bpm: 100 } }
        ]
      },
      {
        title: 'Active listening & architecture drill',
        body: 'You don’t need a score to read a song’s blueprint. Next time you listen to a favorite track, tap your fingers and count bars in groups of <strong>4 and 8</strong>. Write a single letter (A, B, C) whenever a new section begins — you will start hearing verses, pre-choruses, bridges, and key lifts like an arranger.',
        tip: '<strong>Golden rule of songwriting:</strong> If a chorus feels flat, don’t just make it louder — add <em>contrast</em>! If your verse stays low and narrow, let the chorus leap higher with longer, wider notes.'
      },
      {
        title: 'Check 1: Ending the “question” phrase',
        quiz: {
          prompt: 'In a classic question-and-answer musical period, which harmony does the <strong>question (antecedent) phrase</strong> typically pause on?',
          options: [
            'I (tonic authentic cadence)',
            'V (dominant half cadence)',
            'vi (deceptive cadence)',
            'IV (plagal cadence)'
          ],
          answer: 1,
          explain: 'Pausing on V (such as ending the melody on D over G) leaves musical tension hanging open until the answer phrase resolves to I.'
        }
      },
      {
        title: 'Check 2: Purpose of the B section (bridge)',
        quiz: {
          prompt: 'In <strong>AABA</strong> or <strong>Verse–Chorus–Bridge</strong> song form, what is the main job of the <strong>B section (bridge)</strong>?',
          options: [
            'To repeat the exact same melody word for word',
            'To provide melodic and harmonic contrast so returning to A or the Chorus feels fresh',
            'To end the song with a quiet fade-out',
            'To change the tempo to silence'
          ],
          answer: 1,
          explain: 'Contrast resets the listener’s ear, making the final return of the main theme or chorus hit with renewed impact.'
        }
      }
    ]
  },

  'rm-blues-12': {
    duration: '6 min',
    slides: [
      {
        title: 'The 12-bar blueprint that changed music forever',
        body: 'Before rock ’n’ roll, jazz improvisation, R&amp;B, and hip-hop, there was the <strong>12-Bar Blues</strong>. With just <em>three</em> dominant 7th chords (<strong>I7, IV7, V7</strong>), this symmetrical 12-measure story became the shared language of musicians worldwide — simple enough to jam on the very first night, deep enough to explore for a lifetime.',
        audio: [
          { label: '♪ C7 → F7 → G7 → C7 (blues colors)', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } },
          { label: '♪ Laid-back blues groove feel', play: { kind: 'rhythm', pattern: [3, 0, 1, 2, 0, 1, 3, 0, 1, 2, 0, 1], bpm: 92, subdivision: 3 } }
        ]
      },
      {
        title: 'Mapping all 12 bars (key of C)',
        body: 'Every 12-bar blues breaks cleanly into <strong>three 4-bar phrases</strong> (notice the A–A–B storytelling pattern!):<br>• <strong>Bars 1–4 (Call):</strong> <strong>I7 – I7 – I7 – I7</strong> (4 bars of C7)<br>• <strong>Bars 5–8 (Repeat/Shift):</strong> <strong>IV7 – IV7 – I7 – I7</strong> (2 bars of F7, 2 bars of C7)<br>• <strong>Bars 9–12 (Turnaround):</strong> <strong>V7 – IV7 – I7 – V7</strong> (G7 → F7 → C7 → G7)',
        piano: { startMidi: 53, octaves: 2, highlights: [60, 64, 67, 70], rootMidi: 60, preferFlats: true }
      },
      {
        title: 'Harmonic rhythm: the secret acceleration',
        body: '<strong>Harmonic rhythm</strong> means how fast chords change from measure to measure. Look at the genius pacing of the 12-bar blues:<br>• Bars 1–4 hold <strong>C7</strong> for a relaxed <strong>4 whole bars</strong> — building space and anticipation.<br>• Bars 5–8 shift every <strong>2 bars</strong> (F7, then C7).<br>• Bars 9–12 accelerate to <strong>1 chord per bar</strong> (G7 → F7 → C7 → G7) — creating unstoppable momentum that slingshots right back into Bar 1!',
        audio: [
          { label: '♪ Turnaround: G7 → F7 → C7 → G7', play: { kind: 'progression', chords: [[55, 59, 62, 65], [53, 57, 60, 63], [60, 64, 67, 70], [55, 59, 62, 65]] } }
        ]
      },
      {
        title: 'The magic blues rub: ♭3 over ♮3',
        body: 'Here is the secret ingredient that gives the blues its soul: play a <strong>C minor pentatonic</strong> melody (<strong>C – E♭ – F – G – B♭</strong>) directly on top of a <strong>C7 chord</strong> (<strong>C – E♮ – G – B♭</strong>). That tangy friction between the melody’s <strong>E♭ (♭3)</strong> and the chord’s <strong>E♮ (♮3)</strong> — often bent gently upward by guitarists and singers — <em>is</em> the blues sound.',
        audio: [
          { label: '♪ C7 chord (contains E♮)', play: { kind: 'chord', midis: [60, 64, 67, 70] } },
          { label: '♪ C Minor Pentatonic (contains E♭)', play: { kind: 'scale', midis: [60, 63, 65, 67, 70, 72] } }
        ],
        tip: '<strong>Quick-change blues:</strong> Many blues bands substitute <strong>IV7 (F7)</strong> into <strong>bar 2</strong> (C7 → F7 → C7 → C7) to add an extra wink of movement right at the start.'
      },
      {
        title: 'Check 1: What is harmonic rhythm?',
        quiz: {
          prompt: 'In music theory, what does the term <strong>“harmonic rhythm”</strong> describe?',
          options: [
            'The song’s tempo measured in BPM',
            'How fast chords change per measure or beat',
            'How loudly the bass guitar plays',
            'Whether the drums swing or play straight'
          ],
          answer: 1,
          explain: 'Harmonic rhythm is the pace of chord changes — moving from 4 bars per chord to 1 bar per chord in the blues turnaround.'
        }
      },
      {
        title: 'Check 2: Anatomy of the 12-Bar Blues',
        quiz: {
          prompt: 'In a standard <strong>12-Bar Blues</strong>, which bar sequence forms the classic <strong>bars 9–12 turnaround</strong>?',
          options: [
            'I7 – I7 – I7 – I7',
            'IV7 – IV7 – I7 – I7',
            'V7 – IV7 – I7 – V7',
            'I7 – V7 – vi – IV'
          ],
          answer: 2,
          explain: 'Bars 9–12 speed up to one chord per bar (V7 → IV7 → I7 → V7), launching energy cleanly back into bar 1.'
        }
      }
    ]
  }
};
