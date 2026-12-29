/**
 * Sonata — Foundations (L1) Interactive Lessons (14 handcrafted lessons)
 * Zero-leak, ear-first modern music curriculum for musicians, vocalists,
 * and alt / shoegaze / indie / heavy-rock writers.
 *
 * Phase 1 (Pulse, Space & The 12 Notes):
 *   1. rm-pulse
 *   2. rm-subdivisions
 *   3. rm-notes
 *   4. rm-half-whole
 *   5. rm-octaves
 *   6. rm-dynamics
 *
 * Phase 2 (Intervals, Power & First Scales):
 *   7. rm-interval-steps
 *   8. rm-power-5th
 *   9. rm-thirds
 *  10. rm-intervals-core
 *  11. rm-min-scale
 *  12. rm-maj-scale
 *  13. rm-pentatonic
 *  14. rm-groove-feels
 */

export const LESSONS_L1 = {
  /* =========================================================================
   * PHASE 1 — PULSE, SPACE & THE 12 NOTES
   * Zero staff visuals. No jargon (no interval, chord, triad, tritone, Hz, etc.).
   * ========================================================================= */

  'rm-pulse': {
    duration: '4 min',
    slides: [
      {
        title: 'Feel the floor move before you count',
        body: 'Close your eyes and press play. Before you name anything, just notice where your head naturally nods — that steady magnetic throb underneath the sound is the <strong>pulse</strong>.<br><br>Every slow-burn ballad, fuzz-drenched indie verse, and mosh-pit breakdown rides on this invisible floor. When the pulse stays rock-steady, even silence hits like a snare drum.',
        audio: [
          { label: '♪ Feel a steady pulse (4-count loop)', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1], bpm: 96, subdivision: 1 } }
        ],
        tip: 'Tap your foot or collarbone along with the loudest hit. Your body usually locks onto the pulse faster than your counting brain.'
      },
      {
        title: 'The 4-count grid: home is always Beat 1',
        body: 'Most modern songs bundle the pulse into looping groups of four beats called a <strong>bar</strong>: <strong>1 – 2 – 3 – 4</strong>.<br><br>Not all four beats carry the same weight:<br>• <strong>Beat 1 (downbeat)</strong> feels like gravity pulling you back home.<br>• <strong>Beats 2 &amp; 4 (backbeat)</strong> give rock, pop, and shoegaze their forward snap — that’s where the snare lives.<br>• <strong>Beat 3</strong> leans gently forward to set up the turn back to 1.',
        audio: [
          { label: '♪ Bar of 4: heavy 1, backbeat on 2 &amp; 4', play: { kind: 'rhythm', pattern: [3, 2, 1, 2], bpm: 100, subdivision: 1 } }
        ]
      },
      {
        title: 'Compare: flat clicks vs. living gravity',
        body: 'Hear what happens when every click is identical versus when Beat 1 carries weight and Beats 2 &amp; 4 crack back. The notes didn’t change — only the <strong>weight</strong> did, and suddenly the grid breathes like a real drummer.',
        audio: [
          { label: '♪ A: Flat clicks (no home base)', play: { kind: 'rhythm', pattern: [1, 1, 1, 1, 1, 1, 1, 1], bpm: 104, subdivision: 1 } },
          { label: '♪ B: Weighted 4-count (1 &amp; backbeat)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 104, subdivision: 1 } }
        ]
      },
      {
        title: 'Lock it into your body',
        body: '<strong>Try this right now:</strong> Start the groove below and count aloud: <em>“ONE, two, THREE, four.”</em> Next, drop your voice on 1 and 3 and <strong>clap on 2 and 4</strong>.<br><br>Notice how the entire loop flips from marching to swaggering the instant your hands lock onto the backbeat. That push-and-pull between a grounded 1 and a cracking 2 &amp; 4 is the backbone of almost every song you love.',
        audio: [
          { label: '♪ Practice loop (clap on 2 &amp; 4)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 92, subdivision: 1 } }
        ],
        tip: '<strong>Vocalist trick:</strong> When a vocal line feels rushed, anchor the first stressed syllable slightly <em>behind</em> Beat 2 or 4 instead of lunging straight at Beat 1.'
      },
      {
        title: 'Check 1: Hearing home base',
        audio: [
          { label: '♪ Listen to the 2-bar loop', play: { kind: 'rhythm', pattern: [3, 1, 2, 1, 3, 1, 2, 1], bpm: 98, subdivision: 1 } }
        ],
        quiz: {
          prompt: 'Which beat in a 4-count bar acts like gravity pulling the loop back home?',
          options: ['Beat 1 (the downbeat)', 'Beat 2', 'Beat 3', 'Beat 4'],
          answer: 0,
          explain: 'Beat 1 is the downbeat — the heaviest anchor in the bar that resets the 1–2–3–4 cycle.'
        }
      },
      {
        title: 'Check 2: Where the snare snaps',
        quiz: {
          prompt: 'In rock, indie, and alt music, which pair of beats creates the classic backbeat clap?',
          options: ['Beats 1 and 3', 'Beats 1 and 2', 'Beats 2 and 4', 'Beats 3 and 4'],
          answer: 2,
          explain: 'Clapping or hitting the snare on 2 and 4 gives a 4-count groove its forward bounce and pocket.'
        }
      }
    ]
  },

  'rm-subdivisions': {
    duration: '4 min',
    slides: [
      {
        title: 'Between the beats is where the groove lives',
        body: 'If you only ever land on 1, 2, 3, and 4, your parts sound stiff and robotic. The magic happens when you split each beat in half — and even more when you leave <strong>empty air</strong> inside the grid.<br><br>Press play and hear how adding quiet steps <em>between</em> the main beats turns a stomp into a driving guitar chug.',
        audio: [
          { label: '♪ Feel the forward momentum', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 112, subdivision: 2 } }
        ],
        tip: 'Count out loud as <strong>“1 &amp; 2 &amp; 3 &amp; 4 &amp;”</strong> — the word “&amp;” lands right halfway between two main beats.'
      },
      {
        title: 'Splitting beats &amp; respecting silence',
        body: 'Every time you split a beat into two equal halves, you get <strong>eighth-note speed</strong> (“1 &amp; 2 &amp; 3 &amp; 4 &amp;”). Leaving any slot empty creates a <strong>rest</strong> — active, intentional silence.<br><br>A rest is not a mistake or a dead spot. Think of the breath right before a heavy chorus slams back in: the silence makes the next hit feel twice as huge.',
        audio: [
          { label: '♪ Straight eighth chug (no gaps)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 108, subdivision: 2 } },
          { label: '♪ Same bar with carved-out rests', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 0, 1, 2, 0], bpm: 108, subdivision: 2 } }
        ]
      },
      {
        title: 'Compare: wall of sound vs. pocket with air',
        body: 'Notice how completely the mood transforms when you mute just two tiny slots. One feels relentless and motoric; the other bounces, leans, and leaves room for a vocal hook or bass line to poke through.',
        audio: [
          { label: '♪ A: Continuous drive (all slots full)', play: { kind: 'rhythm', pattern: [3, 1, 1, 1, 2, 1, 1, 1], bpm: 114, subdivision: 2 } },
          { label: '♪ B: Syncopated pocket (off-beat hits + air)', play: { kind: 'rhythm', pattern: [3, 0, 0, 2, 0, 1, 2, 0], bpm: 114, subdivision: 2 } }
        ]
      },
      {
        title: 'Hand drill: whisper the rests',
        body: '<strong>Try this right now:</strong> Keep your right hand nodding steadily on “1 &amp; 2 &amp; 3 &amp; 4 &amp;.” Speak every number aloud, but on the silent gaps, <em>pull your hand away</em> like touching a hot stove.<br><br><strong>Songwriter’s rule:</strong> If a riff feels cluttered or muddy in a dense mix, don’t add another layer — erase one hit and let the silence punch harder than another note ever could.',
        audio: [
          { label: '♪ Stop-start alt-rock riff feel', play: { kind: 'rhythm', pattern: [3, 1, 0, 2, 0, 0, 3, 0], bpm: 104, subdivision: 2 } }
        ],
        tip: 'Hitting on an “&amp;” while leaving the main beat empty is called <strong>syncopation</strong> — it’s how vocals float effortlessly over drums.'
      },
      {
        title: 'Check 1: Hearing the missing hit',
        audio: [
          { label: '♪ Listen to the groove with silence', play: { kind: 'rhythm', pattern: [3, 0, 1, 0, 2, 0, 0, 1], bpm: 106, subdivision: 2 } }
        ],
        quiz: {
          prompt: 'Why do experienced writers intentionally leave rests inside a rhythm part?',
          options: [
            'To make the tempo slow down randomly',
            'To give the hands a break while keeping the song quieter',
            'To create groove, tension, and room for other parts to hit harder',
            'Because you can only play four notes per bar'
          ],
          answer: 2,
          explain: 'Silence shapes momentum: rests make the hits that remain feel sharper, heavier, and more memorable.'
        }
      },
      {
        title: 'Check 2: Counting the “&amp;”',
        quiz: {
          prompt: 'When you split each beat in half and count “1 &amp; 2 &amp; 3 &amp; 4 &amp;”, how many equal slots fit inside one 4-count bar?',
          options: ['4 slots', '6 slots', '8 slots', '12 slots'],
          answer: 2,
          explain: 'Four main beats × 2 halves per beat = 8 equal slots in a single bar.'
        }
      }
    ]
  },

  'rm-notes': {
    duration: '5 min',
    slides: [
      {
        title: 'All of Western music runs on just 12 keys',
        body: 'Press play and listen closely. From a bedroom acoustic demo to a wall of fuzz guitars, every melody you’ve ever hummed borrows from a repeating loop of just <strong>12 distinct pitches</strong>.<br><br>Count the steps as the sound climbs from one key straight up to its twin higher up — every single key, white or black, sits one equal step away from its neighbor.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71], rootMidi: 60 },
        audio: [
          { label: '♪ Hear all 12 repeating pitches', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } }
        ],
        tip: 'You don’t have to memorize 88 keys. Learn one 12-key block and the entire keyboard instantly unlocks.'
      },
      {
        title: 'The secret map: black-key 2s and 3s',
        body: 'Look at the black keys. They never sit in a solid row — they always cluster in repeating groups of <strong>2 and 3</strong>. That shape is your instant GPS:<br>• White key directly <strong>left of 2 black keys</strong> = <strong>C</strong>.<br>• White key directly <strong>left of 3 black keys</strong> = <strong>F</strong>.<br>• The white keys simply cycle <strong>A – B – C – D – E – F – G</strong> and loop right back to A.<br><br>Notice the two missing black keys: there is <strong>no black key between E–F</strong> and <strong>no black key between B–C</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 64, 71], rootMidi: 60 },
        audio: [
          { label: '♪ Landmarks: C then F', play: { kind: 'scale', midis: [60, 65] } },
          { label: '♪ Natural neighbors: E–F and B–C', play: { kind: 'scale', midis: [64, 65, 71, 72] } }
        ]
      },
      {
        title: 'Compare: white keys vs. black keys',
        body: 'Hear the difference in color between the 7 white keys and the 5 black keys sitting between them. The black keys alone instantly give off a glassy, floating, late-night vibe — you can literally slide your thumb across them and sound musical right away.',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 63, 66, 68, 70], rootMidi: 60 },
        audio: [
          { label: '♪ A: All 7 white keys (C to B)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71] } },
          { label: '♪ B: Just the 5 black keys', play: { kind: 'scale', midis: [61, 63, 66, 68, 70] } }
        ]
      },
      {
        title: 'Touch drill: find your compass in 3 seconds',
        body: '<strong>Keyboard scan:</strong> Look at the interactive keys above or your own synth/MIDI controller. Without counting from A:<br>1. Spot every group of <strong>2 black keys</strong> and tap the <strong>C</strong> just to its left.<br>2. Spot every group of <strong>3 black keys</strong> and tap the <strong>F</strong> just to its left.<br>3. Check the gaps: <strong>E–F</strong> and <strong>B–C</strong> touch directly with nothing squeezed between them.<br><br>Once your eyes spot 2s and 3s automatically, you’ll never get lost on a keyboard again.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 53, 60, 65], rootMidi: 60 },
        audio: [
          { label: '♪ Two C’s and two F’s across the board', play: { kind: 'scale', midis: [48, 53, 60, 65] } }
        ],
        tip: 'No piano in front of you? Picture the 2-3 pattern in your head like a light switch panel — C is always left of the pair, F is always left of the trio.'
      },
      {
        title: 'Check 1: Spot the missing black keys',
        quiz: {
          prompt: 'Which two white-key pairs sit directly next to each other with NO black key between them?',
          options: ['C–D and F–G', 'D–E and G–A', 'E–F and B–C', 'A–B and C–D'],
          answer: 2,
          explain: 'E–F and B–C have no black key between them, which is why the black keys break into repeating groups of 2 and 3.'
        }
      },
      {
        title: 'Check 2: Landmark hunt',
        pianoQuiz: {
          prompt: 'Use the black-key groups as your compass: tap <strong>C</strong> (left of 2 black keys) and <strong>F</strong> (left of 3 black keys).',
          target: [60, 65],
          showLabels: false,
          explain: 'C sits directly left of the group of 2 black keys, and F sits directly left of the group of 3 black keys.'
        }
      }
    ]
  },

  'rm-half-whole': {
    duration: '4 min',
    slides: [
      {
        title: 'Two distances rule the whole fretboard &amp; keyboard',
        body: 'Forget fancy music words for a second. Think of the 12 keys like a flight of stairs where <em>every single key</em> — white or black — is one stair.<br><br>Press play and feel the contrast: stepping to the very next stair sounds tight and magnetic, while skipping one stair sounds open and conversational.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ One stair up: tight pull', play: { kind: 'scale', midis: [60, 61] } },
          { label: '♪ Two stairs up: open step', play: { kind: 'scale', midis: [60, 62] } }
        ],
        tip: 'On guitar, <strong>1 fret = 1 half step</strong> and <strong>2 frets = 1 whole step</strong>. On keys, just count every adjacent key including black ones.'
      },
      {
        title: 'Half steps (H), whole steps (W) &amp; ♯ / ♭',
        body: 'Here is the whole ruler:<br>• <strong>Half step (H)</strong> = move to the very next key (1 stair / 1 fret).<br>• <strong>Whole step (W)</strong> = skip exactly one key (2 stairs / 2 frets).<br><br>And those two tiny symbols just tell you which way to nudge a note by <strong>one half step</strong>:<br>• <strong>Sharp (♯)</strong> = nudge UP one key (C → <strong>C♯</strong>).<br>• <strong>Flat (♭)</strong> = nudge DOWN one key (D → <strong>D♭</strong>).<br><br>Because they land on the exact same physical key, <strong>C♯ and D♭ are two names for the same sound</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ C → C♯ / D♭ (up 1 half step)', play: { kind: 'scale', midis: [60, 61] } },
          { label: '♪ D → D♭ / C♯ (down 1 half step)', play: { kind: 'scale', midis: [62, 61] } }
        ]
      },
      {
        title: 'Compare: white-key trap vs. real whole step',
        body: 'Because there is <strong>no black key between E–F or B–C</strong>, moving from E directly to F is only a <strong>half step</strong> — even though both keys are white! To walk a real whole step up from E, you have to climb onto <strong>F♯</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [64, 65, 66], rootMidi: 64 },
        audio: [
          { label: '♪ A: E → F (only a half step!)', play: { kind: 'scale', midis: [64, 65] } },
          { label: '♪ B: E → F♯ (true whole step)', play: { kind: 'scale', midis: [64, 66] } }
        ]
      },
      {
        title: 'Sing the tension, release the step',
        body: '<strong>Ear drill:</strong> Play or sing a half step up and hold the second note for two seconds — feel how badly it wants to lean back or keep climbing? That’s the <em>Jaws</em> creepiness.<br><br>Now sing a whole step up — notice how calm and matter-of-fact it feels. Half steps create suspense and melancholy; whole steps build smooth, singable melodies.',
        audio: [
          { label: '♪ Half-step creep (E → F → E)', play: { kind: 'scale', midis: [64, 65, 64] } },
          { label: '♪ Whole-step glide (C → D → E)', play: { kind: 'scale', midis: [60, 62, 64] } }
        ],
        tip: '<strong>Common myth:</strong> Sharps and flats aren’t “only black keys.” E♯ lands on F, and C♭ lands on B — they always just mean <em>one key up or down</em>.'
      },
      {
        title: 'Check 1: Whole step from E',
        quiz: {
          prompt: 'Which note is exactly <strong>one whole step (2 keys) above E</strong>?',
          options: ['F', 'F♯', 'G', 'E♭'],
          answer: 1,
          explain: 'E to F has no black key between them, so it is only 1 half step. One more half step takes you to F♯.'
        }
      },
      {
        title: 'Check 2: Find the black key',
        pianoQuiz: {
          prompt: 'Tap the black key that sits one half step <strong>below A</strong> (<strong>A♭</strong>, also called <strong>G♯</strong>).',
          target: [68],
          preferFlats: true,
          explain: 'A♭ sits one key directly to the left of A — right in the middle of the group of 3 black keys.'
        }
      }
    ]
  },

  'rm-octaves': {
    duration: '4 min',
    slides: [
      {
        title: 'Same soul, different altitude',
        body: 'Hit both notes below and listen to how eerily they melt into each other — almost like one thicker, wider voice instead of two separate pitches.<br><br>That twin sound is an <strong>octave</strong>: the exact same note letter living <strong>12 half steps higher or lower</strong>.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 60], rootMidi: 48 },
        audio: [
          { label: '♪ Low C → High C (same name)', play: { kind: 'scale', midis: [48, 60] } },
          { label: '♪ Both together (fused twin sound)', play: { kind: 'interval', midis: [48, 60], melodic: false } }
        ],
        tip: 'Ever hear a singer double a verse line an octave up in the chorus? Same notes, instant emotional lift.'
      },
      {
        title: 'Register: carving out space in a song',
        body: 'A full keyboard spans more than seven octaves. Musicians call each height zone a <strong>register</strong> — low, mid, and high:<br>• <strong>Low register (bass)</strong> gives weight, rumble, and floor.<br>• <strong>Mid register (warmth)</strong> carries vocals, snare body, and rhythm guitars.<br>• <strong>High register (air)</strong> adds shimmer, sparkle, and fragile lead lines.<br><br>Moving the exact same riff one octave up or down completely changes its job in the band.',
        piano: { startMidi: 36, octaves: 3, highlights: [36, 48, 60], rootMidi: 60 },
        audio: [
          { label: '♪ Low C → Mid C → High C', play: { kind: 'scale', midis: [36, 48, 60] } }
        ]
      },
      {
        title: 'Compare: muddy crowding vs. wide separation',
        body: 'Listen to how much clearer and more cinematic a simple pair of notes sounds when you lift one part up an octave. In shoegaze, indie, and heavy rock, giving each instrument its own register is the fastest way to make a mix sound huge without turning up the volume.',
        audio: [
          { label: '♪ A: Low &amp; tight (heavy rumble)', play: { kind: 'scale', midis: [48, 50, 52, 55] } },
          { label: '♪ B: Lifted two octaves (glassy shimmer)', play: { kind: 'scale', midis: [72, 74, 76, 79] } }
        ]
      },
      {
        title: 'Arrangement hack: the instant chorus lift',
        body: '<strong>Try this on your next demo:</strong> Keep your verse melody tucked comfortably in your speaking register. When the chorus hits, don’t even write new notes — jump the synth or lead guitar <strong>one octave higher</strong> while the bass drops low.<br><br>The ear reads that sudden vertical stretch as a burst of energy and width.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 60, 72], rootMidi: 60 },
        audio: [
          { label: '♪ Three octaves of C blooming wide', play: { kind: 'chord', midis: [48, 60, 72] } }
        ],
        tip: 'On a keyboard, every octave repeats the exact same white-and-black shape — just count 12 keys up to land on the twin.'
      },
      {
        title: 'Check 1: Distance of an octave',
        quiz: {
          prompt: 'How many half steps separate any note from the next higher octave of the same letter?',
          options: ['7 half steps', '8 half steps', '10 half steps', '12 half steps'],
          answer: 3,
          explain: 'There are 12 distinct keys in one cycle, so moving 12 half steps always lands back on the same note name one octave higher.'
        }
      },
      {
        title: 'Check 2: Spot the twin',
        pianoQuiz: {
          prompt: 'Tap <strong>both C keys</strong> visible on this keyboard (low C and high C, one octave apart).',
          target: [60, 72],
          explain: 'Both keys sit directly left of the group of 2 black keys — 12 half steps apart, same note family.'
        }
      }
    ]
  },

  'rm-dynamics': {
    duration: '4 min',
    slides: [
      {
        title: 'Volume isn’t just loudness — it’s drama',
        body: 'Hit both play buttons below and feel how differently your nervous system reacts. One leans in like a late-night whisper; the other slowly builds pressure like a wall of distortion rolling toward the chorus.<br><br>Those shifts in volume and attack are called <strong>dynamics</strong> — and they turn simple loops into stories.',
        audio: [
          { label: '♪ Quiet &amp; fragile (whispered feel)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69], velocity: 0.32 } },
          { label: '♪ Slow build into impact (crescendo)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72], crescendo: true } }
        ],
        tip: 'If everything in a song plays at 10/10 volume, nothing actually feels loud. Contrast creates impact.'
      },
      {
        title: 'Loud vs. soft &amp; texture density',
        body: 'Heavy songs rarely stay heavy by staying loud the whole time. You shape emotional weight with two dials:<br>• <strong>Dynamics (velocity)</strong>: how soft or hard you strike each note. A gradual swell up is a <strong>crescendo</strong>.<br>• <strong>Texture</strong>: how <em>thin</em> (one lonely vocal or clean guitar) or <em>thick</em> (drums, bass, and fuzz stacked together) the sound feels.',
        audio: [
          { label: '♪ Soft single line (thin texture)', play: { kind: 'scale', midis: [64, 67, 69, 71], velocity: 0.38 } },
          { label: '♪ Hard hit (thick weight)', play: { kind: 'chord', midis: [48, 55, 60, 67], velocity: 0.92 } }
        ]
      },
      {
        title: 'Compare: flat loudness vs. rising swell',
        body: 'The exact same sequence of notes can feel polite and static or aching and unstoppable. Listen to the difference between hitting every note at equal strength versus climbing smoothly from a hush into full weight.',
        audio: [
          { label: '♪ A: Flat strength (every note identical)', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69], velocity: 0.72 } },
          { label: '♪ B: Crescendo swell (quiet → roaring)', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69], crescendo: true } }
        ]
      },
      {
        title: 'The loud-quiet-loud blueprint',
        body: '<strong>Try this songwriter move:</strong> Strip your verse down to a soft, sparse single line with plenty of air. In the last bar before the chorus, let your playing swell gradually — then slam every instrument in hard on Beat 1.<br><br>That contrast is the exact secret behind classic alt-rock, post-rock, and shoegaze climaxes: the quiet verse makes the loud chorus feel like a tidal wave.',
        audio: [
          { label: '♪ Hear the rising pre-chorus swell', play: { kind: 'scale', midis: [52, 55, 59, 62, 64, 67, 71], crescendo: true } }
        ],
        tip: '<strong>Vocal tip:</strong> Pull back physically to sing softer on intimate lines — breathy restraint pulls the listener closer than shouting every bar.'
      },
      {
        title: 'Check 1: Blind ear check — Dynamic shape',
        audio: [
          { label: '♪ Listen to the clip', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69], crescendo: true } }
        ],
        quiz: {
          prompt: 'Listen to the clip — what dynamic shape did you just hear?',
          options: ['Flat quiet', 'Flat loud', 'Crescendo swell', 'Sudden silence'],
          answer: 2,
          explain: 'That gradual climb from soft to loud is a crescendo swell, building tension straight into a release or chorus drop.'
        }
      },
      {
        title: 'Check 2: Making a chorus hit harder',
        quiz: {
          prompt: 'You want your chorus to feel massive without just turning up the master speaker knob. What works best?',
          options: [
            'Play the verse and chorus at the exact same loudness and thickness',
            'Drop the verse softer and thinner so the chorus blooms louder and fuller',
            'Remove Beat 1 from the chorus',
            'Use only high-register notes in the chorus'
          ],
          answer: 1,
          explain: 'Dynamic and textural contrast — soft/thin before loud/thick — tricks the ear into feeling way more punch and size.'
        }
      }
    ]
  },

  /* =========================================================================
   * PHASE 2 — INTERVALS, POWER & FIRST SCALES
   * No staff visuals.
   * Zero-leak gates:
   *   - "interval" begins at rm-interval-steps (#7)
   *   - "power chord" / "chord" begins at rm-power-5th (#8)
   *   - "tritone" begins at rm-intervals-core (#10)
   *   - "triad" is NEVER used anywhere in L1
   * ========================================================================= */

  'rm-interval-steps': {
    duration: '4 min',
    slides: [
      {
        title: 'Feel the pull between two notes',
        body: 'Now that you know how to walk the 12 keys, listen to what happens when two notes interact. Press play — notice how the first pair feels tight, restless, and magnetic, while the second feels calm and open.<br><br>That felt distance between any two pitches is called an <strong>interval</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ Tight magnetic pull (1 half step)', play: { kind: 'interval', midis: [60, 61], melodic: true } },
          { label: '♪ Calm open step (2 half steps)', play: { kind: 'interval', midis: [60, 62], melodic: true } }
        ],
        tip: 'Every melody, riff, and vocal hook is just a chain of intervals — learn the <em>feeling</em> of each distance, not just a number.'
      },
      {
        title: 'The two step intervals: m2 vs. M2',
        body: 'The smallest intervals are both kinds of “2nds” (stepping to the next letter), measured in half steps:<br>• <strong>Minor 2nd (m2) = 1 half step.</strong> Dark, razor-sharp, urgent — it feels like it’s scraping against gravity and begging to resolve.<br>• <strong>Major 2nd (M2) = 2 half steps.</strong> Warm, smooth, forward-moving — the classic storytelling step.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ m2: C → D♭ (1 half step — urgent)', play: { kind: 'interval', midis: [60, 61], melodic: true } },
          { label: '♪ M2: C → D (2 half steps — open)', play: { kind: 'interval', midis: [60, 62], melodic: true } }
        ]
      },
      {
        title: 'Compare: melodic vs. crushed together',
        body: 'Play both intervals back-to-back as simultaneous hits. That buzzing friction of a minor 2nd is pure shoegaze/alt-metal tension — when two notes rub a single half step apart, they literally wobble against each other in the air.',
        audio: [
          { label: '♪ A: m2 together (razor friction)', play: { kind: 'interval', midis: [60, 61], melodic: false } },
          { label: '♪ B: M2 together (warm crunch)', play: { kind: 'interval', midis: [60, 62], melodic: false } }
        ]
      },
      {
        title: 'Vocal gravity drill',
        body: '<strong>Try this with your voice:</strong> Sing any comfortable low note, then slide up just a tiny notch (m2) and hold it — hear the uneasy tension like the <em>Jaws</em> theme? Now drop back down and step smoothly up a whole step (M2), like the opening of a lullaby or folk verse.<br><br><strong>Riff tip:</strong> Ending a quiet vocal phrase on a minor 2nd pull makes the listener lean forward waiting for the drop.',
        audio: [
          { label: '♪ Hear m2 resolve back down (E → F → E)', play: { kind: 'scale', midis: [64, 65, 64] } },
          { label: '♪ Hear M2 climb calmly (C → D → E)', play: { kind: 'scale', midis: [60, 62, 64] } }
        ],
        tip: '<strong>Quick ear cues:</strong> m2 = <em>Jaws</em> theme · M2 = <em>Happy Birthday</em> (first two notes).'
      },
      {
        title: 'Check 1: Blind ear check — Spot the step',
        audio: [
          { label: '♪ Listen to this step', play: { kind: 'interval', midis: [60, 61], melodic: true } }
        ],
        quiz: {
          prompt: 'Listen carefully — which step interval did you just hear?',
          options: ['Major 2nd (M2)', 'Minor 2nd (m2)', 'Octave', 'Unison (same note)'],
          answer: 1,
          explain: 'That tight, tense 1-half-step pull is the minor 2nd (m2) — the closest step between two pitches.'
        }
      },
      {
        title: 'Check 2: Build a Major 2nd',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and the note a <strong>Major 2nd (M2 — 2 half steps) above it</strong>.',
          target: [60, 62],
          explain: 'C to D skips C♯, giving you 2 half steps — a smooth, open Major 2nd.'
        }
      }
    ]
  },

  'rm-power-5th': {
    duration: '5 min',
    slides: [
      {
        title: 'The sound that built heavy music',
        body: 'Hit play and feel your chest vibrate. No sweetness, no sadness — just pure, bulletproof concrete. That towering hollow roar is the <strong>Perfect 5th</strong>.<br><br>Stack a root note with its Perfect 5th and you unlock the single most famous shape in rock, grunge, punk, and metal: the <strong>power chord</strong>.',
        piano: { startMidi: 52, octaves: 1, highlights: [52, 59], rootMidi: 52 },
        audio: [
          { label: '♪ Hit the E5 power chord (1 + 5)', play: { kind: 'chord', midis: [52, 59], velocity: 0.9 } }
        ],
        tip: 'Power chords are called <strong>“5” chords</strong> (like E5, A5, or D5) because they contain only the root (1) and the Perfect 5th (5).'
      },
      {
        title: 'Count the power interval: 7 half steps',
        body: 'From any starting note (called the <strong>root</strong>), count up exactly <strong>7 half steps</strong> to find its Perfect 5th.<br>• From <strong>C</strong> → count 7 half steps up → <strong>G</strong> (C5).<br>• From <strong>E</strong> → count 7 half steps up → <strong>B</strong> (E5).<br>• From <strong>A</strong> → count 7 half steps up → <strong>E</strong> (A5).<br><br>Add the root again one octave up (<strong>1 – 5 – 8</strong>) and that simple two-note wall turns even wider and heavier.',
        piano: { startMidi: 48, octaves: 2, highlights: [48, 55, 60], rootMidi: 48 },
        audio: [
          { label: '♪ 1 → 5 melodic (C → G)', play: { kind: 'interval', midis: [48, 55], melodic: true } },
          { label: '♪ Thick 1–5–8 power stack (C–G–C)', play: { kind: 'chord', midis: [48, 55, 60], velocity: 0.9 } }
        ]
      },
      {
        title: 'Compare: moody friction vs. clean distortion power',
        body: 'Why do distorted guitars adore power chords? Fuzz and overdrive amplify tiny clashes between notes. A Perfect 5th locks together so cleanly that distortion makes it roar like a jet engine instead of turning into mud.',
        audio: [
          { label: '♪ A: 2-note clash (m2 rubbing)', play: { kind: 'interval', midis: [52, 53], melodic: false } },
          { label: '♪ B: Locked Perfect 5th (E5 power)', play: { kind: 'chord', midis: [52, 59], velocity: 0.88 } }
        ]
      },
      {
        title: 'Move the shape, own the riff',
        body: '<strong>Play this progression in your head (or on keys/guitar):</strong> Slide that exact 1–5 power shape around three roots: <strong>E5 → G5 → A5 → D5</strong>.<br><br>Notice it doesn’t force a bright or sad mood — it leaves the emotion wide open so your vocal line gets to decide whether the chorus feels triumphant, furious, or heartbroken.',
        audio: [
          { label: '♪ Alt-rock power riff: E5 → G5 → A5 → D5', play: { kind: 'progression', chords: [[40, 47, 52], [43, 50, 55], [45, 52, 57], [50, 57, 62]], beat: 0.72 } }
        ],
        tip: '<strong>Ear cue:</strong> The Perfect 5th is the heroic opening leap of the <em>Star Wars</em> theme — wide, bold, and unmistakable.'
      },
      {
        title: 'Check 1: Semitones in a Perfect 5th',
        quiz: {
          prompt: 'How many half steps above the root is a <strong>Perfect 5th</strong> (the top note of a power chord)?',
          options: ['4 half steps', '5 half steps', '7 half steps', '12 half steps'],
          answer: 2,
          explain: 'A Perfect 5th is always exactly 7 half steps above the root — giving power chords their clean, massive stability.'
        }
      },
      {
        title: 'Check 2: Build a C5 power chord',
        pianoQuiz: {
          prompt: 'Build a <strong>C5 power chord</strong>: tap the root <strong>C</strong> and its <strong>Perfect 5th (G)</strong>.',
          target: [60, 67],
          explain: 'C (root) + G (7 half steps above C) creates the C5 power chord.'
        }
      }
    ]
  },

  'rm-thirds': {
    duration: '5 min',
    slides: [
      {
        title: 'The single note that paints the whole mood',
        body: 'A power chord is neutral — it’s a blank canvas. Now listen to what happens when you add just <strong>one middle color</strong>. Press play on both examples: the first feels dark, aching, and bruised; the second opens up warm, bright, and sunlit.<br><br>That instant emotional flip comes from a single half-step shift: the <strong>3rd</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 64], rootMidi: 60 },
        audio: [
          { label: '♪ Dark &amp; moody (minor 3rd)', play: { kind: 'interval', midis: [60, 63], melodic: false } },
          { label: '♪ Bright &amp; open (Major 3rd)', play: { kind: 'interval', midis: [60, 64], melodic: false } }
        ],
        tip: 'Minor 3rd = shadow. Major 3rd = sunlight. One single key apart separates them.'
      },
      {
        title: 'Minor 3rd (3) vs. Major 3rd (4)',
        body: 'Count up from any root note in half steps:<br>• <strong>Minor 3rd (m3) = 3 half steps.</strong> Think heavy nostalgia, late-night rain, indie sadness (e.g., <strong>C → E♭</strong>).<br>• <strong>Major 3rd (M3) = 4 half steps.</strong> Think lift, clarity, bittersweet warmth (e.g., <strong>C → E</strong>).<br><br>Because they’re only 1 half step apart, flattening a single note turns a bright hook haunting instantly.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 64], rootMidi: 60 },
        audio: [
          { label: '♪ C → E♭ (m3: 3 half steps)', play: { kind: 'interval', midis: [60, 63], melodic: true } },
          { label: '♪ C → E (M3: 4 half steps)', play: { kind: 'interval', midis: [60, 64], melodic: true } }
        ]
      },
      {
        title: 'Compare: melodic mood flip',
        body: 'Hear both 3rds starting from the exact same root <strong>A</strong>. Notice how <strong>A → C</strong> instantly drops into classic brooding alt-rock territory, while <strong>A → C♯</strong> lifts the curtain and lets light pour into the room.',
        audio: [
          { label: '♪ A: A → C (minor 3rd — brooding)', play: { kind: 'interval', midis: [57, 60], melodic: true } },
          { label: '♪ B: A → C♯ (Major 3rd — sunlit)', play: { kind: 'interval', midis: [57, 61], melodic: true } }
        ]
      },
      {
        title: 'Shoegaze &amp; indie ear trick',
        body: '<strong>Try singing this:</strong> Drone a steady low root note (or play it on one finger). First slide up 3 half steps (m3) and notice the melancholy ache. Then slide up just <em>one more half step</em> to the Major 3rd (M3) — feel your chest literally brighten?<br><br>Many classic alt-rock vocals float right on the 3rd over a neutral power chord, letting the singer bend the mood on a dime.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 64, 67], rootMidi: 60 },
        audio: [
          { label: '♪ C5 shell flipping m3 → M3', play: { kind: 'progression', chords: [[60, 63, 67], [60, 64, 67]] } }
        ],
        tip: '<strong>Ear cues:</strong> m3 = heavy opening riff of <em>Smoke on the Water</em> · M3 = first two notes of <em>When the Saints Go Marching In</em>.'
      },
      {
        title: 'Check 1: Blind ear check — Name the interval',
        audio: [
          { label: '♪ Listen to this interval', play: { kind: 'interval', midis: [60, 63], melodic: false } }
        ],
        quiz: {
          prompt: 'Listen carefully — which interval did you just hear?',
          options: ['Major 2nd (M2)', 'Minor 3rd (m3)', 'Major 3rd (M3)', 'Perfect 5th (P5)'],
          answer: 1,
          explain: 'That dark, moody interval is the minor 3rd (3 half steps) — it gives melodies and harmonies their melancholic shade.'
        }
      },
      {
        title: 'Check 2: Build the minor 3rd',
        pianoQuiz: {
          prompt: 'From <strong>C</strong>, tap <strong>C</strong> and the note a <strong>minor 3rd (3 half steps) above it</strong>.',
          target: [60, 63],
          preferFlats: true,
          explain: 'C up 3 half steps lands on E♭ — the moody minor 3rd.'
        }
      }
    ]
  },

  'rm-intervals-core': {
    duration: '5 min',
    slides: [
      {
        title: 'Peace vs. alarm: every interval sits on a spectrum',
        body: 'Listen to these two pairs back to back. The first feels grounded and settled; the second feels dizzy, haunted, and ready to snap.<br><br>Songwriters don’t just chase “pretty” sounds — they ride the push-and-pull between <strong>consonance</strong> (rest) and <strong>tension</strong> (unrest).',
        audio: [
          { label: '♪ Rest &amp; glow (Perfect 4th &amp; 5th)', play: { kind: 'scale', midis: [60, 65, 60, 67] } },
          { label: '♪ Haunted tension (the tritone)', play: { kind: 'interval', midis: [60, 66], melodic: false } }
        ],
        tip: 'Tension makes the listener care; resolution makes them exhale. Great riffs use both.'
      },
      {
        title: 'Your core tension map',
        body: 'Line up the intervals you’ll hear every single day from smoothest to sharpest:<br>• <strong>Consonant (home / smooth):</strong> <strong>P5</strong> (7), <strong>P4</strong> (5 — open, anthemic), <strong>M3</strong> (4), and <strong>m3</strong> (3).<br>• <strong>Tense (bittersweet / sharp):</strong> <strong>m2</strong> (1 — scraping pull), <strong>M7</strong> (11 — dreamy, yearning shoegaze ache, just 1 half step below the octave).<br>• <strong>Pure danger:</strong> <strong>Tritone (TT) = 6 half steps</strong> — dead center between the root and its octave, famous in doom metal, grunge, and horror scores.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 66, 67, 71], rootMidi: 60 },
        audio: [
          { label: '♪ P4 (5): C → F (anthemic)', play: { kind: 'interval', midis: [60, 65], melodic: false } },
          { label: '♪ TT (6): C → F♯ (unsettled)', play: { kind: 'interval', midis: [60, 66], melodic: false } },
          { label: '♪ M7 (11): C → B (dreamy ache)', play: { kind: 'interval', midis: [60, 71], melodic: false } }
        ]
      },
      {
        title: 'Compare: tritone clash vs. P5 release',
        body: 'Notice how the tritone (6 half steps) sits just <em>one key below</em> the rock-solid Perfect 5th (7 half steps). Play them back to back and feel the floor vanish — then lock right back into place.',
        audio: [
          { label: '♪ A: Tritone (C + F♯ — floating dread)', play: { kind: 'interval', midis: [60, 66], melodic: false } },
          { label: '♪ B: Perfect 5th (C + G — instant ground)', play: { kind: 'interval', midis: [60, 67], melodic: false } }
        ]
      },
      {
        title: 'Shoegaze &amp; heavy-rock cheat codes',
        body: '<strong>Two instant textures to steal:</strong><br>1. Let a high <strong>Major 7th (M7)</strong> ring over a low root note — it feels like staring out a rainy train window (nostalgic, bittersweet, never fully resolved).<br>2. Drop a single <strong>tritone (TT)</strong> between two heavy power chords — instant menace and doom.<br><br>Both sounds come from nudging just <em>one key</em> away from safety.',
        audio: [
          { label: '♪ Dreamy M7 haze (C + B)', play: { kind: 'interval', midis: [60, 71], melodic: true } },
          { label: '♪ Heavy tritone drop (C + F♯)', play: { kind: 'interval', midis: [48, 54], melodic: true } }
        ],
        tip: '<strong>Quick semitone trick:</strong> P4 = <strong>5</strong> · Tritone = <strong>6</strong> · P5 = <strong>7</strong>. Three neighbors, three wildly different worlds.'
      },
      {
        title: 'Check 1: Blind ear check — Rest or danger?',
        audio: [
          { label: '♪ Listen to this interval', play: { kind: 'interval', midis: [60, 66], melodic: false } }
        ],
        quiz: {
          prompt: 'Listen carefully — which interval did you just hear?',
          options: ['Perfect 4th (P4)', 'Tritone (TT)', 'Perfect 5th (P5)', 'Major 7th (M7)'],
          answer: 1,
          explain: 'That tense, unstable buzz is the tritone (6 half steps) — splitting the 12-key octave dead in half.'
        }
      },
      {
        title: 'Check 2: Build the dreamy M7',
        pianoQuiz: {
          prompt: 'Build the bittersweet <strong>Major 7th (M7)</strong> above <strong>C</strong>: tap <strong>C</strong> and the note <strong>11 half steps above it</strong> (1 key below high C).',
          target: [60, 71],
          explain: 'C + B sits 11 half steps wide — just one half step shy of the octave, giving it that glassy shoegaze ache.'
        }
      }
    ]
  },

  'rm-min-scale': {
    duration: '5 min',
    slides: [
      {
        title: 'Home in the dark: the soundtrack of alt &amp; indie',
        body: 'Press play and notice how instantly familiar this ladder feels. Sad, brooding, cinematic, defiant — this is the <strong>Natural Minor Scale</strong>, the single most used mood palette in alt-rock, post-punk, metal, and moody pop.<br><br>We’re learning minor <em>first</em> because it’s the home base of modern guitar and synth writing.',
        piano: { startMidi: 57, octaves: 1, highlights: [57, 59, 60, 62, 64, 65, 67, 69], rootMidi: 57 },
        audio: [
          { label: '♪ Hear A Natural Minor (home in the dark)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } }
        ],
        tip: '<strong>Cheat code:</strong> Start on <strong>A</strong> and play every white key up to the next A — instant A minor, zero black keys needed!'
      },
      {
        title: 'The minor blueprint: W – H – W – W – H – W – W',
        body: 'Every minor scale on any starting note follows the exact same step recipe:<br><strong>W – H – W – W – H – W – W</strong> <em>(degrees: 1 – 2 – ♭3 – 4 – 5 – ♭6 – ♭7)</em><br><br>On <strong>A</strong>, that gives you <strong>A – B – C – D – E – F – G – A</strong>. Notice where the dark magic lives: that early <strong>half step (B → C)</strong> creates a brooding <strong>minor 3rd</strong> (A → C) right away, and the soft <strong>F → E</strong> drop feels like sighing at the end of a line.',
        piano: { startMidi: 57, octaves: 1, highlights: [57, 59, 60, 62, 64, 65, 67], rootMidi: 57 },
        audio: [
          { label: '♪ Slow climb: A–B–C–D–E–F–G–A', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } }
        ]
      },
      {
        title: 'Compare: A minor vs. E minor (same dark DNA)',
        body: 'Move the exact same <strong>W–H–W–W–H–W–W</strong> recipe to <strong>E</strong> (the lowest open string on a guitar!) and you only need one black key: <strong>F♯</strong>. Same aching mood, just sitting lower and heavier.',
        piano: { startMidi: 52, octaves: 1, highlights: [52, 54, 55, 57, 59, 60, 62], rootMidi: 52 },
        audio: [
          { label: '♪ A: A minor (all white keys)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
          { label: '♪ B: E minor (adds F♯ — guitar classic)', play: { kind: 'scale', midis: [52, 54, 55, 57, 59, 60, 62, 64] } }
        ]
      },
      {
        title: 'Write a brooding riff in 10 seconds',
        body: '<strong>Try this right now:</strong> Keep your thumb anchored on <strong>A</strong> (home). Bounce up to <strong>C</strong> (the moody minor 3rd), creep down to <strong>G</strong>, and fall onto <strong>F → E</strong>.<br><br>Almost every melancholic indie vocal hook and post-punk bass line lives right inside those five white keys.',
        audio: [
          { label: '♪ Moody minor phrase (A–C–G–F–E–A)', play: { kind: 'scale', midis: [57, 60, 55, 53, 52, 57] } }
        ],
        tip: '<strong>Vocalist trick:</strong> When a note feels like the place you can stop and breathe peacefully, you’ve found your <strong>root (home note)</strong>.'
      },
      {
        title: 'Check 1: The minor step recipe',
        quiz: {
          prompt: 'Which step formula builds every Natural Minor scale from any starting note?',
          options: [
            'W – W – H – W – W – W – H',
            'W – H – W – W – H – W – W',
            'H – W – W – H – W – W – W',
            'W – W – W – H – W – W – H'
          ],
          answer: 1,
          explain: 'Natural Minor follows W–H–W–W–H–W–W, which puts the half steps early (giving you the dark minor 3rd right away).'
        }
      },
      {
        title: 'Check 2: E minor’s one sharp',
        pianoQuiz: {
          prompt: 'In the <strong>E minor</strong> scale (E–F♯–G–A–B–C–D), tap the root <strong>E</strong> and the <strong>one black key</strong> required to keep the minor recipe intact.',
          target: [64, 66],
          explain: 'E to F is only a half step, so E minor steps up a whole step to F♯ (66) before continuing cleanly on white keys.'
        }
      }
    ]
  },

  'rm-maj-scale': {
    duration: '5 min',
    slides: [
      {
        title: 'Home in the light: the brightest ladder in music',
        body: 'Press play and feel the contrast with minor. Clear skies, open windows, anthemic choruses, bittersweet nostalgia — this is the <strong>Major Scale</strong>.<br><br>Even in heavy or shoegaze music, switching into major for a chorus hits like sunlight breaking straight through storm clouds.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 65, 67, 69, 71, 72], rootMidi: 60 },
        audio: [
          { label: '♪ Hear C Major (home in the light)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }
        ],
        tip: '<strong>Cheat code:</strong> Start on <strong>C</strong> and play every white key up to the next C — instant C major!'
      },
      {
        title: 'The major blueprint: W – W – H – W – W – W – H',
        body: 'Every major scale follows the exact same bright recipe:<br><strong>W – W – H – W – W – W – H</strong><br><br>On <strong>C</strong>, that’s <strong>C – D – E – F – G – A – B – C</strong>. Two features give it its sunlit pull:<br>• Two whole steps right off the bat create a bright <strong>Major 3rd (C → E)</strong>.<br>• The final <strong>half step (B → C)</strong> acts like a magnet that snaps triumphantly back home.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 65, 67, 69, 71], rootMidi: 60 },
        audio: [
          { label: '♪ Hear the magnetic pull B → C', play: { kind: 'scale', midis: [69, 71, 72] } }
        ]
      },
      {
        title: 'Compare: same 7 white keys, two opposite worlds',
        body: 'Wild plot twist: <strong>C Major</strong> and <strong>A Minor</strong> use the exact same seven white keys — the only thing that changes is <strong>which note feels like home</strong>! Listen side by side and feel your entire emotional center flip.',
        audio: [
          { label: '♪ A: A Minor (same white keys, home = A)', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
          { label: '♪ B: C Major (same white keys, home = C)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }
        ]
      },
      {
        title: 'The shoegaze magic of the 7th note',
        body: '<strong>Try this:</strong> Climb straight up C Major (C–D–E–F–G–A–B) and <em>freeze</em> right on <strong>B</strong> without finishing on C. Feel that floating, unresolved daydream? That’s why indie and dream-pop songs love hanging on the top half step right before resolving home.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67, 71], rootMidi: 60 },
        audio: [
          { label: '♪ A: Climb and freeze on B (floating!)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71] } },
          { label: '♪ B: Same climb resolved home to C', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }
        ],
        tip: 'The final note just one half step below home is called the <strong>leading tone</strong> — it literally leads your ear straight back to the root.'
      },
      {
        title: 'Check 1: Major step recipe',
        quiz: {
          prompt: 'Which step formula builds the Major Scale from any root note?',
          options: [
            'W – H – W – W – H – W – W',
            'W – W – H – W – W – W – H',
            'W – W – W – H – W – W – H',
            'H – W – W – W – H – W – W'
          ],
          answer: 1,
          explain: 'Major follows W–W–H–W–W–W–H, putting the Major 3rd early and a magnetic half-step pull right before the octave.'
        }
      },
      {
        title: 'Check 2: Relative neighbors',
        quiz: {
          prompt: 'If C Major and A Minor share the exact same 7 white keys, what completely changes the mood from bright to dark?',
          options: [
            'Playing faster',
            'Playing louder',
            'Which note acts as the gravitational home base (root)',
            'Using only the black keys'
          ],
          answer: 2,
          explain: 'Centering your phrases on A brings out minor gravity; centering on C brings out major sunlight.'
        }
      }
    ]
  },

  'rm-pentatonic': {
    duration: '4 min',
    slides: [
      {
        title: 'Five notes that almost never sound wrong',
        body: 'Press play and notice how effortlessly this five-note loop sings. No harsh clashes, no awkward tension — just instant vocal hook and guitar-solo magic.<br><br>That is the <strong>pentatonic scale</strong> (“penta” = five): the secret weapon behind rock solos, indie leads, R&amp;B runs, and folk melodies worldwide.',
        piano: { startMidi: 57, octaves: 1, highlights: [57, 60, 62, 64, 67], rootMidi: 57 },
        audio: [
          { label: '♪ Hear A Minor Pentatonic (5 effortless notes)', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } }
        ],
        tip: 'Stuck writing a melody? Drop two notes from the 7-note scale and instantly get cleaner, catchier hooks.'
      },
      {
        title: 'Why cutting two notes unlocks freedom',
        body: 'Take your 7-note scale and simply pull out the two tightest half-step friction notes. What’s left is pure open space:<br>• <strong>Minor Pentatonic</strong> (dark, bluesy, heavy): <strong>1 – ♭3 – 4 – 5 – ♭7</strong> (in A: <strong>A – C – D – E – G</strong>).<br>• <strong>Major Pentatonic</strong> (bright, warm, wide open): <strong>1 – 2 – 3 – 5 – 6</strong> (in C: <strong>C – D – E – G – A</strong>).<br><br>With the cramped half steps gone, you can jump in any direction and still land gracefully.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 67, 69], rootMidi: 60 },
        audio: [
          { label: '♪ C Major Pentatonic (C–D–E–G–A–C)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } }
        ]
      },
      {
        title: 'Compare: moody pentatonic vs. bright pentatonic',
        body: 'Listen to the exact same five-note simplicity wearing two totally different jackets: grit and shadow in A minor pentatonic versus sunlit lift in C major pentatonic.',
        audio: [
          { label: '♪ A: A Minor Pentatonic (grit &amp; shadow)', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } },
          { label: '♪ B: C Major Pentatonic (bright &amp; anthemic)', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } }
        ]
      },
      {
        title: 'Instant jam: the 5 black keys shortcut',
        body: '<strong>Zero-effort improvisation hack:</strong> Remember the 5 black keys from Phase 1? Together they form a complete <strong>major pentatonic scale</strong> (G♭/F♯)!<br><br>Press the black keys in <em>any random order</em>, add a couple of rests, and repeat your favorite two-note shape — congrats, you just wrote a catchy synth riff in ten seconds.',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 63, 66, 68, 70], rootMidi: 66 },
        audio: [
          { label: '♪ Black-key G♭/F♯ pentatonic phrase', play: { kind: 'scale', midis: [66, 68, 70, 68, 66, 61, 66] } }
        ],
        tip: '<strong>Vocalist trick:</strong> Sing a short 3-note pentatonic phrase, leave one full beat of silence, then answer it higher. Instant chorus melody.'
      },
      {
        title: 'Check 1: Why pentatonics feel so easy',
        quiz: {
          prompt: 'Why is the 5-note pentatonic scale so forgiving for singing and improvising fast?',
          options: [
            'It uses only the quietest notes on the keyboard',
            'It removes the two tight half-step tension notes from the 7-note scale',
            'It only plays octaves',
            'It locks every note to Beat 1'
          ],
          answer: 1,
          explain: 'Removing the two tense half steps leaves five open, resonant notes that blend smoothly in almost any order.'
        }
      },
      {
        title: 'Check 2: Build A Minor Pentatonic',
        pianoQuiz: {
          prompt: 'Tap the first three notes of <strong>A minor pentatonic</strong>: <strong>A</strong> (root), <strong>C</strong> (♭3), and <strong>D</strong> (4).',
          target: [57, 60, 62],
          preferFlats: true,
          explain: 'A – C – D opens up the classic minor pentatonic box — add E and G to complete all five notes.'
        }
      }
    ]
  },

  'rm-groove-feels': {
    duration: '5 min',
    slides: [
      {
        title: 'Break out of the 4-count box',
        body: 'Press play and notice how your body stops marching straight and starts <strong>swaying</strong> like a pendulum. Not every song lives in a square 4-count — shifting the pulse grouping immediately unlocks slow-burn waltzes, soaring indie ballads, and crushing sludgy breakdowns.',
        audio: [
          { label: '♪ Feel the sway (3-pulse loop)', play: { kind: 'rhythm', pattern: [3, 1, 1, 3, 1, 1], bpm: 108, subdivision: 1 } }
        ],
        tip: 'Don’t do math first — listen to whether your shoulders move <em>side-to-side</em> (3/4, 6/8) or <em>head-nod slow-heavy</em> (half-time).'
      },
      {
        title: 'Three iconic feels: 3/4, 6/8 &amp; Half-Time',
        body: 'Here are the three easiest ways to break a flat 4/4 groove:<br>• <strong>3/4 (Waltz):</strong> Count <strong>“1 – 2 – 3, 1 – 2 – 3.”</strong> Crisp, spinning, intimate — classic acoustic indie sway.<br>• <strong>6/8 (Slow-burn rock sway):</strong> Two big waves per bar, each split into three quick pulses: <strong>“ONE-two-three, FOUR-five-six.”</strong> Huge, dramatic, towering (think shoegaze &amp; slow ballads).<br>• <strong>Half-Time:</strong> Same fast song speed, but the heavy snare drops from 2 &amp; 4 to just <strong>Beat 3</strong> — instantly doubling the weight and sludge!',
        audio: [
          { label: '♪ 3/4 waltz: 1–2–3, 1–2–3', play: { kind: 'rhythm', pattern: [3, 1, 1, 3, 1, 1], bpm: 112, subdivision: 1 } },
          { label: '♪ 6/8 sway: ONE-2-3 FOUR-5-6', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 92, subdivision: 2 } }
        ]
      },
      {
        title: 'Compare: normal 4/4 vs. heavy Half-Time drop',
        body: 'Same exact tempo, zero extra notes — listen to what happens when the snare stops cracking on 2 &amp; 4 and slams down once on Beat 3 instead. Suddenly the groove feels twice as wide, slow, and massive.',
        audio: [
          { label: '♪ A: Standard rock (snare on 2 &amp; 4)', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 120, subdivision: 1 } },
          { label: '♪ B: Half-time breakdown (snare on 3 only)', play: { kind: 'rhythm', pattern: [3, 0, 2, 0, 3, 0, 2, 0], bpm: 120, subdivision: 1 } }
        ]
      },
      {
        title: 'Songwriter’s bridge trick',
        body: '<strong>Instant drama without changing chords:</strong> Play your verse in steady 4/4 with snare on 2 &amp; 4. When the final bridge or breakdown arrives, keep your guitar playing the same speed — just drop the drums into <strong>half-time</strong>.<br><br>The floor suddenly opens beneath the band and the whole room drops into slow motion.',
        audio: [
          { label: '♪ 6/8 dramatic rock pulse', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 96, subdivision: 2 } }
        ],
        tip: '<strong>Quick ear test:</strong> Count “ONE-two-three, TWO-two-three.” If Beat 4 feels like a big warm second wave, you’re in <strong>6/8</strong>.'
      },
      {
        title: 'Check 1: Blind ear check — Name the groove feel',
        audio: [
          { label: '♪ Listen to the groove pattern', play: { kind: 'rhythm', pattern: [3, 1, 1, 2, 1, 1], bpm: 90, subdivision: 2 } }
        ],
        quiz: {
          prompt: 'Listen carefully — which groove feel did you just hear?',
          options: ['4/4 straight rock', 'Half-time', '6/8 sway', '3/4 waltz'],
          answer: 2,
          explain: 'That sweeping two-wave feel (“ONE-two-three, FOUR-five-six”) is 6/8 — beloved in indie ballads, post-rock, and slow-burn alt-rock.'
        }
      },
      {
        title: 'Check 2: How half-time hits heavier',
        quiz: {
          prompt: 'You want a loud breakdown to suddenly feel twice as slow and heavy <em>without</em> changing the tempo. What do you do?',
          options: [
            'Add twice as many notes inside every beat',
            'Drop the main snare hit to half-time (landing once on Beat 3 instead of 2 and 4)',
            'Remove Beat 1 completely',
            'Switch everything to a higher octave'
          ],
          answer: 1,
          explain: 'Dropping the snare to Beat 3 cuts the perceived backbeat speed in half, instantly opening huge space and sludge weight.'
        }
      }
    ]
  }
};
