import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  midiToFreq, buildChord, buildInterval, buildScale,
  buildSpelledChord, buildSpelledInterval, buildSpelledScale,
  formatMidiList, samePitchClassSet, sameExactMidiSet, transposeMidis,
  canonicalNoteName, spelledPrefersFlats,
  SCALE_DEGREES, KEY_SIGNATURES
} from '../js/theory.js';
import { scheduleCard, createDefaultStats, formatIntervalLabel } from '../js/fsrs.js';
import { computeLevel, XP_REWARDS } from '../js/xp.js';
import {
  STARTER_CARDS, LAB_CURRICULUM, LAB_BY_ID,
  ROADMAP_CHAPTERS, ALL_ROADMAP_ITEMS, ROADMAP_BY_ID, ROADMAP_LEVEL_XP
} from '../js/data.js';
import { LESSON_CONTENT, getLessonForTopic } from '../js/lessons.js';
import { renderStaffSVG } from '../js/staff.js';
import { computeWhiteKeyFrame } from '../js/piano.js';
import { DRUM_KITS, getDrumKit, setDrumKit, resolveRhythmStepVoice, playRhythm, computeNoteRegisterProfile } from '../js/audio.js';
import { buildStudyQueue } from '../js/study.js';
import { esc, clamp, pickNoRepeat } from '../js/utils.js';

test('theory math: A4=440Hz, chords, intervals, scales, modes & transposition', () => {
  assert.equal(Math.round(midiToFreq(69)), 440);
  assert.deepEqual(buildChord(60, 'maj'), [60, 64, 67]);
  assert.deepEqual(buildChord(60, 'min7'), [60, 63, 67, 70]);
  assert.deepEqual(buildChord(60, 'm7b5'), [60, 63, 66, 70]);
  assert.deepEqual(buildChord(60, 'dim7'), [60, 63, 66, 69]);
  assert.deepEqual(buildChord(60, 'aug'), [60, 64, 68]);
  assert.deepEqual(buildInterval(60, 'P5'), [60, 67]);
  assert.deepEqual(buildScale(60, 'major'), [60, 62, 64, 65, 67, 69, 71, 72]);
  assert.deepEqual(buildScale(60, 'melodic'), [60, 62, 63, 65, 67, 69, 71, 72]);
  assert.deepEqual(buildScale(60, 'phrygian'), [60, 61, 63, 65, 67, 68, 70, 72]);
  assert.deepEqual(buildScale(60, 'lydian'), [60, 62, 64, 66, 67, 69, 71, 72]);
  assert.deepEqual(buildScale(60, 'whole-tone'), [60, 62, 64, 66, 68, 70, 72]);
  assert.deepEqual(transposeMidis([60, 64, 67], 2), [62, 66, 69]);
  assert.equal(samePitchClassSet([60, 64, 67], [72, 64, 67]), true);
  assert.equal(samePitchClassSet([60, 63, 67], [60, 64, 67]), false);
  assert.equal(SCALE_DEGREES.length, 10);
  assert.equal(KEY_SIGNATURES.length, 12);
});

test('enharmonic spelling: Cm, C7, Cø7, C°7, and intervals use diatonic letters', () => {
  assert.equal(formatMidiList(buildSpelledChord(60, 'min')), 'C – E♭ – G');
  assert.equal(formatMidiList(buildSpelledChord(60, '7')), 'C – E – G – B♭');
  assert.equal(formatMidiList(buildSpelledChord(60, 'm7b5')), 'C – E♭ – G♭ – B♭');
  assert.equal(formatMidiList(buildSpelledChord(60, 'dim7')), 'C – E♭ – G♭ – B𝄫');
  assert.equal(formatMidiList(buildSpelledChord(60, 'aug')), 'C – E – G♯');
  assert.equal(formatMidiList(buildSpelledInterval(60, 'm3')), 'C – E♭');
  assert.equal(formatMidiList(buildSpelledScale(65, 'major')), 'F – G – A – B♭ – C – D – E – F');
});

test('staff renderer uses vector inline SVG clefs (no Unicode glyph dependency)', () => {
  const treble = renderStaffSVG([60, 64, 67], { clef: 'treble' });
  const bass = renderStaffSVG([43, 47, 50], { clef: 'bass' });
  const grand = renderStaffSVG([48, 55, 60, 64, 67], { clef: 'grand' });
  assert.ok(treble.includes('data-clef="treble"'));
  assert.ok(bass.includes('data-clef="bass"'));
  assert.ok(grand.includes('data-clef="treble"') && grand.includes('data-clef="bass"'));
  assert.ok(!treble.includes('𝄞') && !bass.includes('𝄢'));
});

test('staff renderer offsets stacked 2nds and staggers accidentals', () => {
  const sus2 = buildSpelledChord(60, 'sus2');
  const svg = renderStaffSVG(sus2, { stacked: true, width: 260 });
  const cxMatches = [...svg.matchAll(/cx="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.ok(new Set(cxMatches).size >= 2);

  const hdim = buildSpelledChord(60, 'm7b5');
  const svg2 = renderStaffSVG(hdim, { stacked: true, width: 260 });
  const axMatches = [...svg2.matchAll(/<text x="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.equal(axMatches.length, 3);
  assert.ok(new Set(axMatches).size >= 2);
});

test('staff renderer spaces grand staff non-stacked notes horizontally', () => {
  const grand = renderStaffSVG([48, 55, 60, 64], { clef: 'grand', stacked: false, width: 300 });
  const noteMatches = [...grand.matchAll(/<ellipse cx="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.equal(noteMatches.length, 4);
  assert.equal(new Set(noteMatches).size, 4);
});

test('white-key auto-framing keeps edge clusters unbroken', () => {
  assert.deepEqual(computeWhiteKeyFrame([43, 47, 50]), { startMidi: 41, endMidi: 53 }); // F2–F3
  assert.deepEqual(computeWhiteKeyFrame([48, 64, 71, 74]), { startMidi: 48, endMidi: 76 }); // C3–E5
  assert.deepEqual(computeWhiteKeyFrame([65, 69, 72, 79]), { startMidi: 65, endMidi: 83 }); // F4–B5
});

test('FSRS scheduling advances intervals and respects difficulty', () => {
  const card = { stats: createDefaultStats() };
  const g1 = scheduleCard(card, 3, 1000);
  assert.ok(g1.interval >= 2);
  const g2 = scheduleCard({ stats: g1 }, 3, 1000);
  assert.ok(g2.interval > g1.interval);
  const lapsed = scheduleCard({ stats: g2 }, 1, 1000);
  assert.equal(lapsed.interval, 0);
  assert.equal(lapsed.lapses, 1);

  const baseTime = 1000;
  const easyCard = { stats: { state: 2, stability: 10, difficulty: 2, reps: 3, lapses: 0, interval: 10, lastReview: baseTime, nextReview: baseTime } };
  const hardCard = { stats: { state: 2, stability: 10, difficulty: 9, reps: 3, lapses: 0, interval: 10, lastReview: baseTime, nextReview: baseTime } };
  assert.ok(scheduleCard(easyCard, 3, baseTime + 10 * 86400000).interval > scheduleCard(hardCard, 3, baseTime + 10 * 86400000).interval);
  assert.equal(formatIntervalLabel(easyCard, 1, baseTime), '<10m');
});

test('shared utils & XP constants remain single source of truth', () => {
  assert.equal(esc('<script>"\'&'), '&lt;script&gt;&quot;&#39;&amp;');
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(pickNoRepeat(['a', 'b'], 'a'), 'b');
  assert.equal(pickNoRepeat([]), undefined);
  assert.equal(computeLevel(0, 50).level, 1);
  assert.equal(computeLevel(50, 50).level, 2);
  assert.equal(computeLevel(200, 50).level, 3);
  assert.equal(XP_REWARDS.ROADMAP, ROADMAP_LEVEL_XP);
  assert.equal(XP_REWARDS.EAR_CORRECT, 12);
});

test('Drills graph integrity (39 items, 0 cycles, valid deps)', () => {
  assert.equal(LAB_CURRICULUM.length, 39);
  for (const item of LAB_CURRICULUM) {
    for (const dep of item.deps || []) {
      assert.ok(LAB_BY_ID.has(dep), `Missing Lab dependency ${dep} on ${item.id}`);
    }
  }
});

test('v2.1 79-lesson roadmap (10 chapters incl. Phase 6 L4), 79 cards, 100% blind checks & zero retired IDs', () => {
  assert.equal(ROADMAP_CHAPTERS.length, 10);
  assert.equal(ALL_ROADMAP_ITEMS.length, 79);
  assert.equal(new Set(ALL_ROADMAP_ITEMS.map(i => i.id)).size, 79);
  assert.equal(STARTER_CARDS.length, 79);

  const mainItems = ALL_ROADMAP_ITEMS.filter(i => i.level !== 'LR' && i.level !== 'LS' && i.level !== 'LP');
  assert.equal(mainItems.length, 61);
  assert.equal(ALL_ROADMAP_ITEMS.filter(i => i.level === 'LR').length, 7);
  assert.equal(ALL_ROADMAP_ITEMS.filter(i => i.level === 'LS').length, 6);
  assert.equal(ALL_ROADMAP_ITEMS.filter(i => i.level === 'LP').length, 5);

  const retired = ['rm-groove-feels', 'rm-maj7-min7', 'rm-dim-pass', 'rm-dorian-mixo'];
  for (const r of retired) {
    assert.ok(!ROADMAP_BY_ID.has(r), `Retired ID ${r} still in roadmap`);
    assert.ok(!LESSON_CONTENT[r], `Retired ID ${r} still in LESSON_CONTENT`);
  }

  for (const card of STARTER_CARDS) {
    for (const id of card.unlockedBy?.roadmap || []) {
      assert.ok(ROADMAP_BY_ID.has(id), `Card ${card.id} maps to invalid lesson ${id}`);
    }
  }

  for (const item of ALL_ROADMAP_ITEMS) {
    assert.ok(LESSON_CONTENT[item.id], `Missing lesson content for ${item.id}`);
    const lesson = getLessonForTopic(item);
    assert.ok(lesson.slides.length >= 7 && lesson.slides.length <= 9, `${item.id} has ${lesson.slides.length} slides`);
    assert.ok(lesson.slides.some(s => s.quiz && s.audio?.length > 0), `${item.id} missing blind Check 1`);
    if (item.level === 'L1') {
      assert.ok(lesson.slides.every(s => !s.staff), `L1 lesson ${item.id} must not leak staff visuals`);
    }
  }
});

test('v2.0 technical fixes: noteLabels, dual-voice 3:2, Am9, bass clef & Emaj7 LIL', () => {
  assert.equal(canonicalNoteName(58), 'B♭');
  assert.equal(spelledPrefersFlats(buildSpelledChord(69, '7')), false);
  assert.equal(spelledPrefersFlats(buildSpelledChord(60, '7')), true);

  assert.deepEqual(LESSON_CONTENT['rm-passing-dim'].slides[7].pianoQuiz.noteLabels, { 61: 'C♯', 70: 'B♭' });
  assert.deepEqual(LESSON_CONTENT['rm-tritone-sub'].slides[1].piano.startMidi, 48);
  assert.deepEqual(LESSON_CONTENT['rm-tritone-sub'].slides[1].piano.endMidi, 71);
  assert.deepEqual(LESSON_CONTENT['rm-tritone-sub'].slides[6].audio[0].play.noteLabels, { 52: 'F♭' });
  assert.deepEqual(LESSON_CONTENT['rm-tritone-sub'].slides[7].pianoQuiz.noteLabels, { 61: 'D♭', 68: 'A♭', 71: 'C♭' });
  assert.deepEqual(LESSON_CONTENT['rm-dim-chords'].slides[2].piano.noteLabels, { 69: 'B𝄫' });
  assert.deepEqual(LESSON_CONTENT['rm-chrom-mediant'].slides[1].piano.rootMidi, 51);
  assert.deepEqual(LESSON_CONTENT['rm-bass-grand'].slides[7].pianoQuiz.target, [43, 47, 50]);
  assert.deepEqual(LESSON_CONTENT['rm-sw-loop-to-song'].slides[0].audio[0].play.chords[0], [45, 55, 60, 64, 71]);
  assert.deepEqual(LESSON_CONTENT['rm-chrom-mediant'].slides[4].audio[0].play.chords[0], [40, 47, 56, 59, 63]);
  assert.ok(LESSON_CONTENT['rm-polyrhythms'].slides[0].audio[0].play.layers?.low?.length === 12);
  const fcMin7 = STARTER_CARDS.find(c => c.id === 'fc-min7');
  assert.deepEqual(fcMin7.unlockedBy.lab, ['ch-min7', 'int-m7']);
});

test('v2.0 automated curriculum validator: word cap, glyphs, groups, white-key bounds & LIL', () => {
  const WHITE_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);
  const LIL = { 1: 52, 2: 51, 3: 48, 4: 46, 5: 46, 6: 47, 7: 34, 8: 43, 9: 41, 10: 41, 11: 41 };
  const MUD_ALLOWLIST = new Set([
    'rm-extensions:S1:[36,40,43,47,50]',
    'rm-extensions:S8:[36,40,43,47,50]',
    'rm-sw-three-lanes:S3:[36,40,43,47,48]',
    'rm-sw-three-lanes:S6:[36,40,43,47,48]',
    'rm-sw-three-lanes:S7:[41,45,48,52,53]'
  ]);
  const glyphRe = /[\u{1D15D}\u{1D15E}\u{1D13B}\u{1D13C}\u{1D13D}\u{1D13E}]/u;

  let totalScreens = 0;
  let guidedCount = 0;
  let pianoQuizCount = 0;
  const coveredLessons = new Set(STARTER_CARDS.flatMap(c => c.unlockedBy?.roadmap || []));

  for (const item of ALL_ROADMAP_ITEMS) {
    assert.ok(coveredLessons.has(item.id), `No STARTER_CARD maps to ${item.id}`);
    const slides = LESSON_CONTENT[item.id].slides;
    totalScreens += slides.length;
    if (slides.some(s => s.guidedTouch)) guidedCount++;
    if (slides.some(s => s.pianoQuiz)) pianoQuizCount++;

    slides.forEach((s, i) => {
      const sn = i + 1;
      const bodyWords = (s.body || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
      assert.ok(bodyWords <= 40, `${item.id} S${sn} body has ${bodyWords} words (> 40)`);
      assert.ok(!glyphRe.test(JSON.stringify(s)), `${item.id} S${sn} contains fragile Unicode rhythm glyph`);

      if (s.piano) {
        const end = s.piano.endMidi ?? (s.piano.startMidi + (s.piano.octaves || 1) * 12);
        const sPc = ((s.piano.startMidi % 12) + 12) % 12;
        const ePc = ((end % 12) + 12) % 12;
        assert.ok(WHITE_PCS.has(sPc) && WHITE_PCS.has(ePc), `${item.id} S${sn} piano has black-key edge [${s.piano.startMidi}, ${end}]`);
        assert.ok(sPc !== 2 && sPc !== 7, `${item.id} S${sn} piano left edge bisects black-key cluster (${s.piano.startMidi})`);
        assert.ok(ePc !== 2 && ePc !== 7 && ePc !== 9, `${item.id} S${sn} piano right edge bisects black-key cluster (${end})`);
        for (const n of [...(s.piano.highlights || []), ...(s.piano.accentMidis || [])]) {
          assert.ok(n >= s.piano.startMidi && n <= end, `${item.id} S${sn} piano note ${n} outside [${s.piano.startMidi}, ${end}]`);
        }
      }

      for (const a of s.audio || []) {
        const p = a.play;
        if (p?.kind === 'rhythm') {
          const len = p.layers ? Math.max(p.layers.low?.length || 0, p.layers.high?.length || 0) : (p.pattern?.length || 0);
          assert.ok(Array.isArray(p.groups) && p.groups.reduce((x, y) => x + y, 0) === len, `${item.id} S${sn} rhythm groups must sum to ${len}`);
        }
        const stacks = p?.kind === 'chord' ? [p.midis] : (p?.kind === 'progression' ? p.chords : []);
        for (const st of stacks || []) {
          const sorted = [...new Set(st)].sort((x, y) => x - y);
          const key = `${item.id}:S${sn}:[${sorted.join(',')}]`;
          if (MUD_ALLOWLIST.has(key)) continue;
          for (let k = 0; k < sorted.length - 1; k++) {
            const iv = sorted[k + 1] - sorted[k];
            if (LIL[iv]) {
              assert.ok(sorted[k] >= LIL[iv], `LIL violation in ${key}: [${sorted[k]}, ${sorted[k + 1]}] (iv=${iv}, min=${LIL[iv]})`);
            }
          }
        }
      }
    });
  }

  assert.equal(totalScreens, 637);
  assert.equal(guidedCount, 65);
  assert.equal(pianoQuizCount, 55);
});

test('v2.1 upgrades: exactMidi vs pitchClass, 2 bridge screens, clean flats & rhythm polish', () => {
  assert.equal(sameExactMidiSet([74, 71, 67, 64], [64, 67, 71, 74]), true);
  assert.equal(sameExactMidiSet([52, 67, 71, 74], [64, 67, 71, 74]), false);
  assert.equal(samePitchClassSet([72, 64, 67], [60, 64, 67]), true);

  const exactChecks = [
    'rm-octaves', 'rm-inversions', 'rm-slash', 'rm-add9',
    'rm-vocal-tones', 'rm-extensions', 'rm-bass-grand',
    'rm-sw-three-lanes'
  ];
  for (const id of exactChecks) {
    const pq = LESSON_CONTENT[id].slides.find(s => s.pianoQuiz)?.pianoQuiz;
    assert.equal(pq?.gradingMode, 'exactMidi', `${id} pianoQuiz should use exactMidi grading`);
  }

  assert.equal(LESSON_CONTENT['rm-dim-chords'].slides[1].title, 'Why B𝄫 and C♭ exist');
  assert.equal(LESSON_CONTENT['rm-maj7'].slides[2].title, 'Quick bridge: triads → 7th chords');
  assert.equal(LESSON_CONTENT['rm-modal-int'].slides[1].title, 'Relative vs. parallel minor');
  assert.deepEqual(LESSON_CONTENT['rm-lydian'].slides[7].pianoQuiz.target, [48, 52, 59, 66]);
  assert.equal(LESSON_CONTENT['rm-lydian'].slides[7].pianoQuiz.gradingMode, 'exactMidi');
  assert.equal(Boolean(LESSON_CONTENT['rm-pentatonic'].slides[7].pianoQuiz.preferFlats), false);

  const dt = LESSON_CONTENT['rm-half-time'].slides[1].audio?.[0]?.play;
  assert.equal(dt?.kind, 'rhythm');
  assert.equal(dt.groups.reduce((a, b) => a + b, 0), dt.pattern.length);

  assert.ok(/6-unit cycle/i.test(LESSON_CONTENT['rm-polyrhythms'].slides[0].body));
  assert.ok(/6-unit cycle/i.test(LESSON_CONTENT['rm-polyrhythms'].slides[1].body));
  assert.ok(/6-unit cycle/i.test(LESSON_CONTENT['rm-polyrhythms'].slides[3].title));
});

test('v2.2 polish: zero raw <svg> in lessons, allowlisted notationRow & rhythmTap checks', () => {
  for (const item of ALL_ROADMAP_ITEMS) {
    LESSON_CONTENT[item.id].slides.forEach((s, i) => {
      assert.ok(!/<svg/i.test(JSON.stringify(s)), `${item.id} S${i + 1} still embeds raw <svg>`);
    });
  }
  assert.equal(LESSON_CONTENT['rm-note-values'].slides[0].notationRow, 'note-values');
  assert.equal(LESSON_CONTENT['rm-note-values'].slides[3].notationRow, 'rest-values');

  for (const id of ['rm-triple-compound', 'rm-half-time', 'rm-odd-meters', 'rm-polyrhythms']) {
    const rt = LESSON_CONTENT[id].slides.find(s => s.rhythmTap)?.rhythmTap;
    assert.ok(rt, `${id} missing rhythmTap check`);
    assert.equal(rt.groups.reduce((a, b) => a + b, 0), rt.slots, `${id} rhythmTap groups mismatch`);
    assert.ok(rt.targetIndices.every(idx => idx >= 0 && idx < rt.slots), `${id} rhythmTap target out of bounds`);
  }
});

test('drum kit engine: DRUM_KITS, deterministic voice mapping & safe dual-layer sync', () => {
  assert.deepEqual(DRUM_KITS.map(k => k.id), ['rock', 'studio', 'click']);
  setDrumKit('studio');
  assert.equal(getDrumKit(), 'studio');
  setDrumKit('click');
  assert.equal(getDrumKit(), 'click');
  setDrumKit('rock');
  assert.equal(getDrumKit(), 'rock');

  const mapPattern = (pat, groups) => {
    const starts = new Set([0]);
    let acc = 0;
    for (const g of groups) { starts.add(acc); acc += g; }
    return pat.map((h, i) => resolveRhythmStepVoice(h, { isGroupStart: starts.has(i) }));
  };

  // rm-pulse 4/4 rock beat
  assert.deepEqual(
    mapPattern([3, 2, 1, 2, 3, 2, 1, 2], [4, 4]),
    ['kick', 'snare', 'hat', 'snare', 'kick', 'snare', 'hat', 'snare']
  );
  // rm-half-time snare drop on 3
  assert.deepEqual(
    mapPattern([3, 0, 2, 0, 3, 0, 2, 0], [4, 4]),
    ['kick', 'rest', 'snare', 'rest', 'kick', 'rest', 'snare', 'rest']
  );
  // rm-odd-meters 7/8 (2+2+3)
  assert.deepEqual(
    mapPattern([3, 1, 2, 1, 2, 1, 1], [2, 2, 3]),
    ['kick', 'hat', 'snare', 'hat', 'snare', 'hat', 'hat']
  );
  // rm-polyrhythms dual-voice layers
  assert.equal(resolveRhythmStepVoice(3, { isLayerLow: true }), 'kick');
  assert.equal(resolveRhythmStepVoice(2, { isLayerLow: true }), 'tom');
  assert.equal(resolveRhythmStepVoice(0, { isLayerLow: true }), 'rest');
  assert.equal(resolveRhythmStepVoice(2, { isLayerHigh: true }), 'clave');
  assert.equal(resolveRhythmStepVoice(0, { isLayerHigh: true }), 'rest');

  // Headless smoke call across 88–136 BPM including empty solo layers
  playRhythm([], { bpm: 88, subdivision: 2, layers: { low: [3, 0, 0, 2, 0, 0], high: [] } });
  playRhythm([], { bpm: 136, subdivision: 2, layers: { low: [], high: [2, 0, 2, 0, 2, 0] } });
  playRhythm([3, 2, 1, 2], { bpm: 120, subdivision: 1, groups: [4] });
});

test('audio register trim prevents low-end pumping and high-octave harmonic aliasing', () => {
  const low = computeNoteRegisterProfile(36, 'piano');   // C2
  const mid = computeNoteRegisterProfile(60, 'piano');   // C4
  const high = computeNoteRegisterProfile(96, 'epiano'); // C7
  assert.equal(mid.gainScale, 1);
  assert.ok(low.gainScale < mid.gainScale);
  assert.ok(low.detuneScale < mid.detuneScale);
  assert.ok(high.gainScale < mid.gainScale);
  assert.equal(high.h2Scale, 0);
  assert.equal(high.h3Scale, 0);
  assert.ok(high.hammerScale < mid.hammerScale);
});

test('study queue: no default 10-card cap, honors limit, rotates least-recently-practiced first', () => {
  const cards = Array.from({ length: 15 }, (_, i) => ({
    id: `c${i + 1}`,
    stats: { state: 0, lastReview: 0, nextReview: 0 }
  }));

  // Default limit 0 runs full set (all 15 cards)
  assert.equal(buildStudyQueue(cards, { practice: false, limit: 0 }).length, 15);
  assert.equal(buildStudyQueue(cards, { practice: true, limit: 0 }).length, 15);

  // Configured limit caps cleanly
  assert.equal(buildStudyQueue(cards, { practice: false, limit: 10 }).length, 10);

  // Practicing cards c1..c10 pushes them behind unseen c11..c15 on the next session
  const lastPracticed = {};
  for (let i = 0; i < 10; i++) lastPracticed[`c${i + 1}`] = 1000 + i;
  const nextPractice = buildStudyQueue(cards, { practice: true, limit: 5, lastPracticed });
  assert.deepEqual(nextPractice.map(c => c.id), ['c11', 'c12', 'c13', 'c14', 'c15']);

  // Due review ordering: overdue review cards come before new cards
  const mixed = [
    { id: 'new1', stats: { state: 0, lastReview: 0, nextReview: 0 } },
    { id: 'late', stats: { state: 2, lastReview: 500, nextReview: 100 } },
    { id: 'soon', stats: { state: 2, lastReview: 600, nextReview: 200 } }
  ];
  assert.deepEqual(buildStudyQueue(mixed, { practice: false, limit: 0 }).map(c => c.id), ['late', 'soon', 'new1']);
});

test('pre-tag sweep: L26 rhythmTap, L34 noteLabels > preferFlats, L60 unordered set, gradingMode & accentMidis', () => {
  // L26 (rm-syncopation) 8-slot push grid: target [0, 4, 7] (1, 3, & of 4), excluding 6 (beat 4)
  const l26Rt = LESSON_CONTENT['rm-syncopation'].slides[3].rhythmTap;
  assert.ok(l26Rt);
  assert.equal(l26Rt.slots, 8);
  assert.deepEqual(l26Rt.groups, [2, 2, 2, 2]);
  assert.deepEqual(l26Rt.targetIndices, [0, 4, 7]);
  assert.ok(!l26Rt.targetIndices.includes(6), 'Beat 4 (index 6) must be a miss');

  // L34 (rm-passing-dim) explicit noteLabels override preferFlats: true
  const l34Piano = LESSON_CONTENT['rm-passing-dim'].slides[1].piano;
  const l34Gt = LESSON_CONTENT['rm-passing-dim'].slides[3].guidedTouch;
  const l34Pq = LESSON_CONTENT['rm-passing-dim'].slides[7].pianoQuiz;
  for (const cfg of [l34Piano, l34Gt, l34Pq]) {
    assert.equal(cfg.preferFlats, true);
    assert.deepEqual(cfg.noteLabels, { 61: 'C♯', 70: 'B♭' });
    // Exact precedence rule used by piano.js / pianoroll.js / roadmap.js
    const resolve = (m) => (cfg.noteLabels && cfg.noteLabels[m] !== undefined) ? cfg.noteLabels[m] : (cfg.preferFlats ? 'D♭' : 'C♯');
    assert.equal(resolve(61), 'C♯');
    assert.equal(resolve(70), 'B♭');
  }

  // L60 (rm-key-sigs) unordered set grading on [61, 66]
  const l60Target = LESSON_CONTENT['rm-key-sigs'].slides[7].pianoQuiz.target;
  assert.deepEqual(l60Target, [61, 66]);
  assert.equal(samePitchClassSet([66, 61], l60Target), true);
  assert.equal(samePitchClassSet([61, 66], l60Target), true);
  assert.equal(sameExactMidiSet([66, 61], l60Target), true);
  assert.equal(sameExactMidiSet([61, 66], l60Target), true);

  // Lint gradingMode & accentMidis membership across all 68 lessons
  const validModes = new Set([undefined, 'pitchClass', 'exactMidi']);
  for (const item of ALL_ROADMAP_ITEMS) {
    LESSON_CONTENT[item.id].slides.forEach((s, i) => {
      const sn = i + 1;
      if (s.guidedTouch) assert.ok(validModes.has(s.guidedTouch.gradingMode), `${item.id} S${sn} invalid guidedTouch gradingMode`);
      if (s.pianoQuiz) assert.ok(validModes.has(s.pianoQuiz.gradingMode), `${item.id} S${sn} invalid pianoQuiz gradingMode`);
      if (s.piano?.accentMidis?.length) {
        const hs = new Set(s.piano.highlights || []);
        for (const m of s.piano.accentMidis) assert.ok(hs.has(m), `${item.id} S${sn} piano accent ${m} not in highlights`);
      }
      (s.audio || []).forEach((a, ai) => {
        const p = a.play;
        if (!p?.accentMidis?.length) return;
        const pool = new Set(Array.isArray(p.chords) ? p.chords.flat() : (Array.isArray(p.midis) ? p.midis : []));
        for (const m of p.accentMidis) assert.ok(pool.has(m), `${item.id} S${sn} audio[${ai}] accent ${m} not in notes`);
      });
    });
  }
});

test('v2.0.1 lock-in: metadata, no <code>, 3+ quiz options, <=24st guidedTouch & voicing fixes', () => {
  const expectedCounts = { L1: 19, L2: 23, L3: 9, L4: 10, LR: 7, LS: 6, LP: 5 };
  const expectedXp = { L1: 25, L2: 35, L3: 50, L4: 50, LR: 25, LS: 35, LP: 35 };
  const counts = { L1: 0, L2: 0, L3: 0, L4: 0, LR: 0, LS: 0, LP: 0 };

  for (const item of ALL_ROADMAP_ITEMS) {
    const lesson = LESSON_CONTENT[item.id];
    assert.equal(lesson.level, item.level, `${item.id} level mismatch`);
    assert.equal(lesson.xp, expectedXp[item.level], `${item.id} xp mismatch`);
    counts[item.level]++;

    lesson.slides.forEach((s, i) => {
      const sn = i + 1;
      assert.ok(!/<code>/i.test(JSON.stringify(s)), `${item.id} S${sn} leaks raw <code> tag`);
      if (s.quiz) {
        assert.ok(s.quiz.options.length >= 3, `${item.id} S${sn} quiz has only ${s.quiz.options.length} options`);
        assert.ok(s.quiz.answer >= 0 && s.quiz.answer < s.quiz.options.length, `${item.id} S${sn} quiz answer out of bounds`);
      }
      if (s.guidedTouch) {
        const notes = [...(s.guidedTouch.heldMidis || []), s.guidedTouch.targetMidi];
        const frame = computeWhiteKeyFrame(notes);
        assert.ok(Math.max(...notes) - Math.min(...notes) <= 24, `${item.id} S${sn} guidedTouch raw span > 24`);
        assert.ok(frame.endMidi - frame.startMidi <= 24, `${item.id} S${sn} guidedTouch frame span > 24`);
        const osa = s.guidedTouch.onSuccessAudio;
        const isSimultaneous = osa?.kind === 'chord' || (osa?.kind === 'interval' && osa.melodic === false);
        if (isSimultaneous && Array.isArray(osa?.midis) && osa.midis.length >= 2) {
          assert.equal(new Set(osa.midis).size, osa.midis.length, `${item.id} S${sn} doubled unison onSuccessAudio`);
        }
      }
    });
  }

  assert.deepEqual(counts, expectedCounts);
  assert.deepEqual(LESSON_CONTENT['rm-guide-tones'].slides[2].audio[1].play.chords[2], [43, 53, 59]);
  assert.deepEqual(LESSON_CONTENT['rm-cadences'].slides[6].audio[0].play.chords, [[55, 59, 62], [60, 64, 67], [55, 59, 62]]);
  assert.deepEqual(LESSON_CONTENT['rm-deceptive'].slides[6].audio[0].play.chords, [[43, 55, 59, 62], [50, 57, 60, 66], [52, 59, 64, 67]]);
  assert.deepEqual(LESSON_CONTENT['rm-sw-bridges'].slides[5].audio[0].play.chords, [[45, 57, 60, 64], [41, 53, 57, 60], [43, 55, 59, 62, 65], [48, 60, 64, 67]]);
  assert.deepEqual(LESSON_CONTENT['rm-sw-three-lanes'].slides[6].audio[0].play.chords, [[41, 45, 48, 52, 53], [41, 57, 60, 64, 79]]);

  // Verify solo polyrhythm layers resolve step count via max length
  const polyA = LESSON_CONTENT['rm-polyrhythms'].slides[2].audio;
  assert.equal(Math.max(polyA[0].play.layers.low.length, polyA[0].play.layers.high.length), 12);
  assert.equal(Math.max(polyA[1].play.layers.low.length, polyA[1].play.layers.high.length), 12);

  // Verify MIDI-integer-set grading ignores enharmonic spelling labels
  assert.equal(samePitchClassSet([71, 68, 65, 61], LESSON_CONTENT['rm-tritone-sub'].slides[7].pianoQuiz.target), true);
  assert.equal(samePitchClassSet([70, 67, 64, 61], LESSON_CONTENT['rm-passing-dim'].slides[7].pianoQuiz.target), true);
});
