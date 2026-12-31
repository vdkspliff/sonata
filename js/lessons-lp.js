/**
 * Sonata — Production & Mixing Side-Track (LP) Micro-Step Lessons (6 lessons: L69–L74)
 * Optional applied DAW workflow track — bass/melody derivation, human groove, gain staging,
 * EQ/mono low-end, pre-drop automation/sidechain, and saturation/parallel compression.
 */

export const LESSONS_LP = {
  'rm-pm-bass-melody': {
    duration: '5 min',
    slides: [
      {
        title: 'Your chords already hold the answers',
        body: 'Never guess bass or melody notes from scratch. Copy chord roots down 1–2 octaves for bass, and build melodies mainly from chord tones.',
        audio: [
          { label: '♪ Chords + copied root bass', play: { kind: 'progression', chords: [[36, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [36, 60, 64, 67]] } }
        ]
      },
      {
        title: 'The bassline cheat code',
        body: 'Copy the lowest root of every chord onto a bass track and drop it into <strong>C1–C2</strong>. Add simple rhythm and the low end locks instantly.',
        tip: 'Sonata & FL Studio label Middle C as C4; Ableton & Logic label it C3.'
      },
      {
        title: 'Blocky roots vs. octave-dropped bass',
        body: 'Same progression, two very different feels. Dropping the root down frees the middle for shimmering chords.',
        compareMode: true,
        audio: [
          { label: 'A: Roots stuck inside chords', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } },
          { label: 'B: Root copied down into bass', play: { kind: 'progression', chords: [[36, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [36, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Copy the root down to bass (C2)',
        guidedTouch: {
          instruction: 'E3–G3 is held for your chord bed. Tap <strong>C2</strong> (sub-bass octave) to lock the root cleanly underneath.',
          heldMidis: [52, 55],
          targetMidi: 36,
          onSuccessAudio: { kind: 'chord', midis: [36, 52, 55] },
          successText: 'Locked in! Bass in C2 leaves clear air below your chord bed.'
        }
      },
      {
        title: 'The melody cheat code',
        body: 'Start your lead melody on chord tones (1, 3, or 5) on strong beats, then use neighboring scale steps only to connect them smoothly.',
        audio: [
          { label: '♪ Chord-tone hook over C–F–G–C', play: { kind: 'progression', chords: [[48, 60, 64, 67, 76], [41, 53, 57, 60, 77], [43, 55, 59, 62, 74], [48, 60, 64, 67, 72]] } }
        ]
      },
      {
        title: 'Strong beats vs. passing steps',
        body: 'Landing on a chord tone on beat 1 feels effortless and in-key. Stepping through scale notes between beats adds motion without clashing.',
        tip: 'Stuck on a vocal line? Sing the 3rd or 5th of each chord first.'
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'progression', chords: [[36, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [36, 60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'How was the low-end foundation separated from the upper chords?',
          options: ['Added random bass notes', 'Copied each root down into bass', 'Muted the upper chords', 'Switched to a minor key'],
          answer: 1,
          explain: 'Each chord root was pasted down below the triad to anchor the progression cleanly.'
        }
      },
      {
        title: 'Check 2: Build the bass + chord anchor',
        pianoQuiz: {
          prompt: 'Tap <strong>C2</strong> (bass root) plus the chord tones <strong>E3 – G3</strong>.',
          startMidi: 36,
          octaves: 2,
          target: [36, 52, 55],
          gradingMode: 'exactMidi',
          hint: 'C2 is the bottom-left key; E3 and G3 sit in the upper octave.'
        }
      },
      {
        title: 'Fix the empty bass slot (DAW transfer)',
        audio: [
          { label: '♪ Floating chords (no bass root)', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]] } }
        ],
        quiz: {
          prompt: 'Your 4-bar chord loop feels thin and weightless in a blank DAW project. What is the fastest fix?',
          options: ['Copy each chord’s root note down into C1–C2 bass', 'Add random notes two octaves higher', 'Delete the 3rd from every chord and turn up reverb'],
          answer: 0,
          explain: 'Pasting chord roots down to C1–C2 immediately locks harmonic weight under mid chords.'
        }
      }
    ]
  },

  'rm-pm-human-groove': {
    duration: '5 min',
    slides: [
      {
        title: 'Kill the robotic MIDI grid',
        body: 'Notes snapped rigidly to the grid at 100% velocity sound stiff and fake. Tiny volume dips, ghost hits, and micro-nudges bring loops alive.',
        audio: [
          { label: '♪ Grooving 8th pocket', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Velocity creates bounce',
        body: 'Drop velocity on every second hi-hat or off-beat chord note by 20–35%. Alternating strong and soft hits makes your track breathe immediately.',
        tip: 'Real drummers never hit every hat or chord note identically.'
      },
      {
        title: 'Stiff wall vs. breathing pocket',
        body: 'Hear how opening tiny rests and alternating accents shifts a flat loop into a moving groove.',
        compareMode: true,
        audio: [
          { label: 'A: Robotic straight 8ths', play: { kind: 'rhythm', pattern: [3, 3, 2, 2, 3, 3, 2, 2], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } },
          { label: 'B: Humanized pocket (vel + swing + nudge)', play: { kind: 'rhythm', pattern: [3, 0, { voice: 'hat', vel: 0.42 }, { voice: 'snare', vel: 0.30 }, { voice: 'snare', vel: 0.84, offsetMs: 10 }, 0, { voice: 'hat', vel: 0.50 }, { voice: 'snare', vel: 0.32 }], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2], swing: 0.56 } }
        ]
      },
      {
        title: 'Tuck in 16th-note ghost hits',
        body: 'Tap kicks on <strong>1</strong> &amp; <strong>3</strong>, plus quiet ghost snare hits on <strong>“a” of 2</strong> and <strong>“a” of 4</strong> across a 16-slot grid.',
        rhythmTap: {
          slots: 16,
          groups: [4, 4, 4, 4],
          labels: ['1', 'e', '&', 'a', '2', 'e', '&', 'a', '3', 'e', '&', 'a', '4', 'e', '&', 'a'],
          targetIndices: [0, 7, 8, 15],
          prompt: 'Tap <strong>1</strong>, <strong>a of 2</strong>, <strong>3</strong>, and <strong>a of 4</strong> for true 16th-note ghost bounce.'
        }
      },
      {
        title: 'Micro-timing & the nudge trick',
        body: 'In your DAW, turn off snap briefly and nudge snares or hi-hats 5–15 ms late for a laid-back pocket—or early to push energy forward.',
        tip: 'Keep the kick tightly anchored on beat 1 while hats drift slightly.'
      },
      {
        title: 'Ghost notes between backbeats',
        body: 'Quiet snare taps tucked between beats 2 and 4 fill empty air without overpowering the main hit.',
        audio: [
          { label: '♪ Backbeat + quiet ghost snares', play: { kind: 'rhythm', pattern: [3, { voice: 'hat', vel: 0.40 }, { voice: 'snare', vel: 0.84, offsetMs: 8 }, { voice: 'snare', vel: 0.28 }, 3, { voice: 'hat', vel: 0.40 }, { voice: 'snare', vel: 0.84, offsetMs: 8 }, { voice: 'snare', vel: 0.32 }], bpm: 104, subdivision: 2, groups: [2, 2, 2, 2], swing: 0.56 } }
        ]
      },
      {
        title: 'Check 1: Blind ear check',
        audio: [
          { label: '♪ Listen carefully', play: { kind: 'rhythm', pattern: [3, 0, 1, 1, 2, 0, 1, 1], bpm: 108, subdivision: 2, groups: [2, 2, 2, 2] } }
        ],
        quiz: {
          prompt: 'Why does this pattern feel human instead of robotic?',
          options: ['Every hit sits at max volume', 'Accents mix with rests and softer taps', 'The BPM changes every bar', 'All drums were muted'],
          answer: 1,
          explain: 'Varying hit strength and carving tiny rests gives the groove natural bounce.'
        }
      },
      {
        title: 'Check 2: Best humanizing move',
        quiz: {
          prompt: 'Your quantized MIDI hi-hats sound stiff and mechanical. What is the fastest fix?',
          options: ['Boost master volume +6 dB', 'Vary off-beat velocities & nudge timing slightly', 'Duplicate the track four times', 'Delete every snare hit'],
          answer: 1,
          explain: 'Lower velocity on off-beats plus subtle 5–15 ms nudges create instant human feel.'
        }
      }
    ]
  },

  'rm-pm-gain-hpf': {
    duration: '4 min',
    slides: [
      {
        title: 'Why bedroom mixes sound muddy',
        body: 'Most mud comes from invisible low-end clutter and clipping—not cheap plugins. Two free habits instantly clean up every project.',
        audio: [
          { label: '♪ Clean, uncluttered chord bed', play: { kind: 'chord', midis: [48, 60, 64, 67, 74] } }
        ]
      },
      {
        title: 'The high-pass everything trick',
        body: 'Put a basic EQ on almost every track except kick and sub-bass. Roll off rumble below <strong>100–150 Hz</strong> on guitars, keys, pads, and vocals.',
        tip: 'You barely hear the cut soloed—but the whole mix opens up.'
      },
      {
        title: 'Rumbly bed vs. cleared low end',
        body: 'Notice how clearing crowded low notes lets the chord shimmer cleanly instead of turning into mud.',
        compareMode: true,
        audio: [
          { label: 'A: Crowded low cluster', play: { kind: 'chord', midis: [48, 52, 55, 59, 60] } },
          { label: 'B: Low end cleared out', play: { kind: 'chord', midis: [48, 60, 64, 67, 71] } }
        ]
      },
      {
        title: 'Clear the muddy low middle',
        guidedTouch: {
          instruction: 'High-passing non-bass tracks above 100–150 Hz protects bass in <strong>C1–C2</strong>. Tap <strong>E3</strong> above held C2 and G3.',
          heldMidis: [36, 55],
          targetMidi: 52,
          onSuccessAudio: { kind: 'chord', midis: [36, 52, 55] },
          successText: 'Clean air between C2 bass and the mid chord bed.'
        }
      },
      {
        title: 'Leave −6 dB headroom',
        body: 'Pull your faders down so the master peaks around <strong>−6 dB</strong> while producing. Never push tracks into the red—bring loudness up at final mastering.',
        tip: 'Gain staging keeps compressors and saturation reacting smoothly.'
      },
      {
        title: 'Quick pre-mix checklist',
        body: '1. High-pass non-bass tracks (100–150 Hz). 2. Trim faders for −6 dB master peak. 3. Turn speakers up instead of clipping the bus.',
        audio: [
          { label: '♪ Balanced open triad lift', play: { kind: 'progression', chords: [[48, 60, 64, 67], [41, 60, 65, 69], [43, 59, 62, 67], [48, 60, 64, 67]] } }
        ]
      },
      {
        title: 'Check 1: Diagnostic check',
        audio: [
          { label: '♪ Compare clean reference', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
        ],
        quiz: {
          prompt: 'Which two tracks should usually NOT be high-passed at 100–150 Hz?',
          options: ['Vocals and hi-hats', 'Kick drum and sub-bass', 'Acoustic guitar and pads', 'Snare and shakers'],
          answer: 1,
          explain: 'Kick and sub-bass own the sub range below 100–150 Hz—clear everything else out of their way.'
        }
      },
      {
        title: 'Check 2: Healthy master headroom',
        quiz: {
          prompt: 'Where should your master channel peak while you are still producing and mixing?',
          options: ['Around −6 dB with zero red clipping', 'Constantly kissing +3 dB', 'Muted completely', 'Exactly −48 dB'],
          answer: 0,
          explain: 'Leaving ~6 dB of headroom prevents digital clipping and leaves clean room for mastering.'
        }
      }
    ]
  },

  'rm-pm-eq-mono': {
    duration: '5 min',
    slides: [
      {
        title: 'Carving EQ pockets & stereo space',
        body: 'Once your arrangement roles are clear, subtle <strong>mirror EQ</strong> cuts and strict <strong>mono low-end</strong> stop kick, bass, and pads from masking each other.',
        audio: [
          { label: '♪ Punchy low anchor reference', play: { kind: 'chord', midis: [36, 52, 55, 59, 74] } }
        ]
      },
      {
        title: 'Kick vs. bass frequency pockets',
        body: 'If your kick punches hardest at <strong>60 Hz</strong>, carve 2–3 dB at 60 Hz on the bass. Let the bass own <strong>120–150 Hz</strong> warmth instead.',
        tip: 'Sonata & FL Studio label Middle C as C4; Ableton & Logic label it C3.'
      },
      {
        title: 'Unbalanced lows vs. clear pocket',
        body: 'Hear how freeing the low center lets both kick attack and harmonic warmth translate clearly.',
        compareMode: true,
        audio: [
          { label: 'A: Fighting low-mid buildup', play: { kind: 'progression', chords: [[48, 52, 55, 59], [48, 52, 55, 59]] } },
          { label: 'B: Carved open focus', play: { kind: 'progression', chords: [[36, 55, 59, 74], [36, 55, 59, 74]] } }
        ]
      },
      {
        title: 'Leave space above the sub pocket',
        guidedTouch: {
          instruction: 'Kick & sub own <strong>C2 (65 Hz)</strong>. Tap <strong>D4</strong> to keep upper sparkle well above the low-mid carve zone.',
          heldMidis: [52, 55],
          targetMidi: 62,
          onSuccessAudio: { kind: 'chord', midis: [36, 52, 55, 62] },
          successText: 'Small cuts + clean frequency separation beat giant +10 dB boosts.'
        }
      },
      {
        title: 'Complementary “Mirror” EQ',
        body: 'Boost lightly only where needed—prefer <strong>2–3 dB subtractive cuts</strong>. For every bump on instrument A, dip the same spot slightly on instrument B.',
        tip: 'Always check EQ bypass level-matched so louder doesn’t fool you.'
      },
      {
        title: 'Keep the low end mono',
        body: 'Ears can’t localize deep sub frequencies, and wide stereo bass causes phase cancellation on phones and clubs. Keep everything below <strong>120–150 Hz</strong> strictly mono.',
        tip: 'Save stereo width for mids, pads, guitars, and sparkles.'
      },
      {
        title: 'Check 1: Diagnostic check',
        audio: [
          { label: '♪ Clean pocket reference', play: { kind: 'chord', midis: [36, 55, 59, 74] } }
        ],
        quiz: {
          prompt: 'Which low-end strategy prevents phase cancellation on phones and club systems?',
          options: ['Pan bass hard left', 'Keep everything below 120–150 Hz mono', 'Widen sub-bass to 200%', 'Boost 60 Hz on every track'],
          answer: 1,
          explain: 'Mono below 120–150 Hz keeps the sub solid and punchy on mono phone and club speakers.'
        }
      },
      {
        title: 'Check 2: Mirror EQ between kick & bass',
        quiz: {
          prompt: 'Your kick hits hardest at 60 Hz. What does Mirror EQ do on the bass track?',
          options: ['Boost 60 Hz +6 dB', 'Cut 2–3 dB at 60 Hz, give bass 120–150 Hz', 'Mute the kick drum', 'High-pass the bass at 500 Hz'],
          answer: 1,
          explain: 'Carving 60 Hz on the bass lets the kick punch through while the bass owns the upper-low warmth.'
        }
      }
    ]
  },

  'rm-pm-drops-sidechain': {
    duration: '5 min',
    slides: [
      {
        title: 'Loudness is relative',
        body: 'A drop only hits hard if the 2–4 bars before it feel smaller, narrower, and quieter. Contrast makes impact—without touching peak clipping.',
        audio: [
          { label: '♪ Sparse build → wide drop', play: { kind: 'progression', chords: [[60, 67], [60, 67], [36, 60, 64, 67, 72], [41, 60, 65, 69, 72]] } }
        ]
      },
      {
        title: 'The pre-drop automation trio',
        body: 'Over the last 2–4 build bars: <strong>narrow stereo width</strong> slightly toward mono, sweep a <strong>HPF up to 150–200 Hz</strong>, and dip volume <strong>1.5–2 dB</strong>.',
        tip: 'On beat 1 of the drop, snap all three right back to full.'
      },
      {
        title: 'Flat loop vs. pre-drop contrast',
        body: 'Notice how pulling size out right before the chorus makes the exact same chord bloom feel twice as big.',
        compareMode: true,
        audio: [
          { label: 'A: Same full density straight through', play: { kind: 'progression', chords: [[48, 60, 64, 67], [48, 60, 64, 67], [48, 60, 64, 67], [41, 60, 65, 69]] } },
          { label: 'B: Thin high pre-drop → full bloom', play: { kind: 'progression', chords: [[60, 67], [60, 67], [36, 60, 64, 67, 72], [41, 60, 65, 69, 72]] } }
        ]
      },
      {
        title: 'Snap the sub back on beat 1',
        guidedTouch: {
          instruction: 'C3 and G3 survived the HPF sweep. Tap <strong>C2</strong> to slam true sub-bass back in on beat 1 of the drop.',
          heldMidis: [48, 55],
          targetMidi: 36,
          onSuccessAudio: { kind: 'chord', midis: [36, 48, 55, 64] },
          successText: 'Instant weight! Returning C2 sub after a high-pass sweep feels massive.'
        }
      },
      {
        title: 'Sidechain compression (ducking)',
        body: 'Trigger a fast <strong>2–4 dB volume dip</strong> on your bass and synth pads every time the kick hits, with a <strong>50–100 ms release</strong>.',
        tip: 'Clears room for the kick transient and creates cohesive breathing glue.'
      },
      {
        title: 'Hear the breathing pulse',
        body: 'Consistent kick hits carving space through sustained harmony turn static chords into a living dance groove.',
        audio: [
          { label: '♪ Driving four-on-the-floor pulse', play: { kind: 'rhythm', pattern: [3, 1, 3, 1, 3, 1, 3, 1], bpm: 120, subdivision: 2, groups: [2, 2, 2, 2] } }
        ]
      },
      {
        title: 'Check 1: Diagnostic check',
        audio: [
          { label: '♪ Build → drop reference', play: { kind: 'progression', chords: [[60, 67], [60, 67], [36, 60, 64, 67, 72], [41, 60, 65, 69, 72]] } }
        ],
        quiz: {
          prompt: 'Which trio of subtle pre-drop moves maximizes drop impact without clipping?',
          options: ['Widen, boost sub, add +4 dB', 'Narrow width, HPF 150–200 Hz, dip 1.5–2 dB', 'Mute only the snare', 'Add heavy distortion to everything'],
          answer: 1,
          explain: 'Narrowing, thinning low end, and dipping 1.5–2 dB lets beat 1 snap back huge.'
        }
      },
      {
        title: 'Check 2: Typical sidechain setting',
        quiz: {
          prompt: 'For clean, subtle kick-to-bass ducking, what ballpark works best?',
          options: ['2–4 dB dip, 50–100 ms release', '24 dB dip, 2-second release', 'Zero compression', 'Sidechain hi-hats to bass'],
          answer: 0,
          explain: 'A light 2–4 dB duck with fast 50–100 ms recovery clears the kick cleanly.'
        }
      }
    ]
  },

  'rm-pm-saturation-parallel': {
    duration: '4 min',
    slides: [
      {
        title: 'Big sound without eating headroom',
        body: 'Cranking faders eats headroom and clips the master. Pros add <strong>harmonic density</strong> and blended punch so sounds feel louder at lower peak dB.',
        audio: [
          { label: '♪ Punchy full-spectrum hit', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } }
        ]
      },
      {
        title: 'Saturation beats raw volume',
        body: 'Subtle tape or tube saturation adds warm upper harmonics onto sub-bass and snares. Because ears hear midrange better, bass sounds louder—even on tiny phone speakers.',
        tip: 'Compare the sound level-matched so your ears judge density, not loudness.'
      },
      {
        title: 'Lone fundamental vs. harmonic stack',
        body: 'Adding upper harmonics makes a low tone clearly audible on small speakers without slamming the peak meter.',
        compareMode: true,
        audio: [
          { label: 'A: Thin single fundamental', play: { kind: 'chord', midis: [48, 60] } },
          { label: 'B: Rich harmonic density', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } }
        ]
      },
      {
        title: 'Add the audible upper harmonic',
        guidedTouch: {
          instruction: 'C2 (65 Hz sub) and C3 are playing. Tap <strong>G3</strong> to add the crisp 3rd harmonic that cuts through phone speakers.',
          heldMidis: [36, 48],
          targetMidi: 55,
          onSuccessAudio: { kind: 'chord', midis: [36, 48, 55] },
          successText: 'Hear how clearly the C2 bass tone locks in once upper harmonics appear.'
        }
      },
      {
        title: 'Parallel (“New York”) compression',
        body: 'Duplicate your drum bus (or use a Wet/Dry mix). Squash the parallel bus hard to lift sustain and body, then blend it under dry drums at <strong>15–25% wet</strong>.',
        tip: 'You keep natural transient snap while adding thick weight underneath.'
      },
      {
        title: 'Clean snap + thick body',
        body: 'Use parallel compression on drums, bass, or vocals whenever heavy compression alone kills the punchy attack.',
        audio: [
          { label: '♪ Punchy rock groove', play: { kind: 'rhythm', pattern: [3, 2, 1, 2, 3, 2, 1, 2], bpm: 112, subdivision: 1, groups: [4, 4] } }
        ]
      },
      {
        title: 'Check 1: Diagnostic check',
        audio: [
          { label: '♪ Harmonic stack reference', play: { kind: 'chord', midis: [36, 48, 55, 64, 67] } }
        ],
        quiz: {
          prompt: 'Why does subtle saturation make an 808 or bass audible on phone speakers?',
          options: ['It removes all frequencies above 200 Hz', 'It creates midrange harmonics ears hear clearly', 'It pans the sub hard right', 'It turns down the drums'],
          answer: 1,
          explain: 'Small speakers miss deep sub-bass, so generated upper harmonics let your ear reconstruct the pitch.'
        }
      },
      {
        title: 'Check 2: Parallel drum bus blend',
        quiz: {
          prompt: 'In parallel (“New York”) compression, how wet do you blend the heavily squashed drum copy?',
          options: ['100% wet (replace dry)', '15–25% wet under dry drums', '0% wet (bypassed)', 'Only on silent bars'],
          answer: 1,
          explain: 'Blending 15–25% wet preserves dry transient snap while thickening body and sustain.'
        }
      }
    ]
  }
};
