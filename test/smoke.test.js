import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  midiToFreq, buildChord, buildInterval, buildScale,
  buildSpelledChord, buildSpelledInterval, buildSpelledScale,
  formatMidiList, samePitchClassSet, transposeMidis,
  canonicalNoteName, spelledPrefersFlats,
  SCALE_DEGREES, KEY_SIGNATURES
} from '../js/theory.js';
import { scheduleCard, createDefaultStats, formatIntervalLabel } from '../js/fsrs.js';
import { computeLevel, XP_REWARDS } from '../js/xp.js';
import { LAB_CURRICULUM, LAB_BY_ID, ROADMAP_CHAPTERS, ALL_ROADMAP_ITEMS, ROADMAP_LEVEL_XP } from '../js/data.js';
import { LESSON_CONTENT, getLessonForTopic } from '../js/lessons.js';
import { renderStaffSVG } from '../js/staff.js';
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

test('staff renderer offsets stacked 2nds to avoid overlapping noteheads', () => {
  const sus2 = buildSpelledChord(60, 'sus2');
  const svg = renderStaffSVG(sus2, { stacked: true, width: 260 });
  const cxMatches = [...svg.matchAll(/cx="([\d.]+)"/g)].map(m => Number(m[1]));
  const uniqueCx = new Set(cxMatches);
  assert.ok(uniqueCx.size >= 2, `Expected offset cx values for Csus2, got ${cxMatches.join(', ')}`);
});

test('staff renderer staggers stacked accidentals into separate columns', () => {
  const hdim = buildSpelledChord(60, 'm7b5'); // C Eb Gb Bb (3 flats)
  const svg = renderStaffSVG(hdim, { stacked: true, width: 260 });
  const axMatches = [...svg.matchAll(/<text x="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.equal(axMatches.length, 3);
  assert.ok(new Set(axMatches).size >= 2, `Expected staggered accidental columns, got ${axMatches.join(', ')}`);
});

test('staff renderer spaces grand staff non-stacked notes horizontally', () => {
  const grand = renderStaffSVG([48, 55, 60, 64], { clef: 'grand', stacked: false, width: 300 });
  const noteMatches = [...grand.matchAll(/<ellipse cx="([\d.]+)"/g)].map(m => Number(m[1]));
  assert.equal(noteMatches.length, 4);
  assert.equal(new Set(noteMatches).size, 4, 'Grand staff melodic notes must not stack on the same x');
});

test('FSRS scheduling advances intervals on Good/Easy and resets on Again', () => {
  const card = { stats: createDefaultStats() };
  const g1 = scheduleCard(card, 3, 1000);
  assert.ok(g1.interval >= 2);
  const g2 = scheduleCard({ stats: g1 }, 3, 1000);
  assert.ok(g2.interval > g1.interval);
  const lapsed = scheduleCard({ stats: g2 }, 1, 1000);
  assert.equal(lapsed.interval, 0);
  assert.equal(lapsed.lapses, 1);
});

test('FSRS difficulty affects stability growth (easy cards grow faster than hard cards)', () => {
  const baseTime = 1000;
  const easyCard = { stats: { state: 2, stability: 10, difficulty: 2, reps: 3, lapses: 0, interval: 10, lastReview: baseTime, nextReview: baseTime } };
  const hardCard = { stats: { state: 2, stability: 10, difficulty: 9, reps: 3, lapses: 0, interval: 10, lastReview: baseTime, nextReview: baseTime } };
  const easyNext = scheduleCard(easyCard, 3, baseTime + 10 * 86400000);
  const hardNext = scheduleCard(hardCard, 3, baseTime + 10 * 86400000);
  assert.ok(easyNext.interval > hardNext.interval, `Expected easy (${easyNext.interval}d) > hard (${hardNext.interval}d)`);
  assert.equal(formatIntervalLabel(easyCard, 1, baseTime), '<10m');
});

test('shared utils: esc, clamp, and pickNoRepeat work safely', () => {
  assert.equal(esc('<script>"\'&'), '&lt;script&gt;&quot;&#39;&amp;');
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(pickNoRepeat(['a', 'b'], 'a'), 'b');
  assert.equal(pickNoRepeat([]), undefined);
});

test('XP constants remain single source of truth', () => {
  assert.equal(computeLevel(0, 50).level, 1);
  assert.equal(computeLevel(50, 50).level, 2);
  assert.equal(computeLevel(200, 50).level, 3);
  assert.equal(XP_REWARDS.ROADMAP, ROADMAP_LEVEL_XP);
  assert.equal(XP_REWARDS.EAR_CORRECT, 12);
});

test('Theory Lab graph integrity & all dependencies resolve', () => {
  assert.ok(LAB_CURRICULUM.length >= 23, `Expected >= 23 lab items, got ${LAB_CURRICULUM.length}`);
  for (const item of LAB_CURRICULUM) {
    for (const dep of item.deps || []) {
      assert.ok(LAB_BY_ID.has(dep), `Missing Lab dependency ${dep} on ${item.id}`);
    }
  }
});

test('Roadmap & 100% handcrafted lessons (45 main + 6 Reading + 6 Songwriting) with zero-leak L1', () => {
  assert.equal(ROADMAP_CHAPTERS.length, 7, `Expected 7 chapters (5 phases + Reading + Songwriting), got ${ROADMAP_CHAPTERS.length}`);
  assert.equal(new Set(ALL_ROADMAP_ITEMS.map(i => i.id)).size, ALL_ROADMAP_ITEMS.length);
  assert.equal(ALL_ROADMAP_ITEMS.length, 57);

  const mainItems = ALL_ROADMAP_ITEMS.filter(i => i.level !== 'LR' && i.level !== 'LS');
  const readingItems = ALL_ROADMAP_ITEMS.filter(i => i.level === 'LR');
  const songwritingItems = ALL_ROADMAP_ITEMS.filter(i => i.level === 'LS');
  assert.equal(mainItems.length, 45);
  assert.equal(readingItems.length, 6);
  assert.equal(songwritingItems.length, 6);

  for (const item of ALL_ROADMAP_ITEMS) {
    assert.ok(LESSON_CONTENT[item.id], `Missing handcrafted lesson for ${item.id}`);
    const lesson = getLessonForTopic(item);
    assert.ok(Array.isArray(lesson.slides) && lesson.slides.length >= 6, `Need >= 6 slides for ${item.id}`);
    const checks = lesson.slides.filter(s => Boolean(s.quiz || s.pianoQuiz));
    assert.ok(checks.length >= 2, `Need >= 2 checks for ${item.id}`);
    if (item.level === 'L1') {
      assert.ok(lesson.slides.every(s => !s.staff), `L1 lesson ${item.id} must not leak staff visuals`);
    }
  }

  // Verify rm-dynamics uses distinct velocity / crescendo payloads
  const dynAudio = LESSON_CONTENT['rm-dynamics'].slides[0].audio;
  assert.ok(dynAudio.some(a => a.play?.velocity !== undefined && a.play.velocity < 0.5));
  assert.ok(dynAudio.some(a => a.play?.crescendo === true));
});

test('canonical key names, transposed enharmonic flat detection & lesson downbeats', () => {
  assert.equal(canonicalNoteName(58), 'B♭');
  assert.equal(canonicalNoteName(63), 'E♭');
  assert.equal(canonicalNoteName(66), 'F♯');
  assert.equal(spelledPrefersFlats(buildSpelledChord(69, '7')), false); // A7 uses C♯
  assert.equal(spelledPrefersFlats(buildSpelledChord(60, '7')), true);  // C7 uses B♭
  assert.equal(LESSON_CONTENT['rm-groove-feels'].slides[0].audio[0].play.pattern[0], 3);
  assert.equal(LESSON_CONTENT['rm-odd-meters'].slides[0].audio[0].play.pattern[0], 3);
  const triadPianoQuiz = LESSON_CONTENT['rm-maj-min-triad'].slides.find(s => s.pianoQuiz)?.pianoQuiz;
  assert.ok(triadPianoQuiz && triadPianoQuiz.preferFlats === true);
});

test('QA pass regressions: voicings, ranges, zero syntax leaks & blind ear checks', () => {
  // L12 split demos
  const l12s4 = LESSON_CONTENT['rm-maj-scale'].slides[3].audio;
  assert.equal(l12s4.length, 2);
  assert.equal(l12s4[0].play.midis.at(-1), 71);
  assert.equal(l12s4[1].play.midis.at(-1), 72);

  // L13 rootMidi = 66 (F#/Gb)
  assert.equal(LESSON_CONTENT['rm-pentatonic'].slides[3].piano.rootMidi, 66);

  // L22 no internal velocity integers in quiz options
  const syncOpts = LESSON_CONTENT['rm-syncopation'].slides[5].quiz.options.join(' ');
  assert.ok(!syncOpts.includes('3 · 0 · 1'));

  // L29 all 7 flats listed
  assert.ok(LESSON_CONTENT['rm-circle5'].slides[3].tip.includes('C♭ – F♭'));

  // L32 spread Cmaj7#11 & clean check 2
  assert.deepEqual(LESSON_CONTENT['rm-lydian'].slides[0].audio[0].play.midis, [48, 55, 64, 71, 78]);
  assert.deepEqual(LESSON_CONTENT['rm-lydian'].slides[5].pianoQuiz.target, [60, 64, 66, 71]);

  // L37 V/IV + E7 voicing with B (59)
  assert.ok(ALL_ROADMAP_ITEMS.find(i => i.id === 'rm-sec-dom').form.includes('V/IV'));
  assert.deepEqual(LESSON_CONTENT['rm-sec-dom'].slides[0].audio[1].play.chords[1], [52, 59, 62, 68]);

  // L39 Dm9 clean voicing
  assert.deepEqual(LESSON_CONTENT['rm-tritone-sub'].slides[3].audio[0].play.chords[2], [50, 53, 57, 60, 64]);

  // L40 piano startMidi covers A2 (45) and real modulation return
  assert.equal(LESSON_CONTENT['rm-modulation'].slides[1].piano.startMidi, 45);
  assert.equal(LESSON_CONTENT['rm-modulation'].slides[3].audio[0].play.chords.length, 6);

  // L44 ascending bass triad, L45 no fragile glyphs, L47 Cmaj7 visual
  assert.deepEqual(LESSON_CONTENT['rm-bass-grand'].slides[5].pianoQuiz.target, [55, 59, 62]);
  const l45Text = JSON.stringify(LESSON_CONTENT['rm-note-values']);
  for (const g of ['𝅝', '𝅗𝅥', '𝄻', '𝄼', '𝄽', '𝄾']) assert.ok(!l45Text.includes(g), `Unexpected fragile glyph ${g}`);
  assert.deepEqual(LESSON_CONTENT['rm-lead-sheets'].slides[1].staff.midis, [60, 64, 67, 71]);

  // Blind ear check audio attached on upgraded Slide 5 quizzes
  for (const id of ['rm-thirds', 'rm-intervals-core', 'rm-groove-feels', 'rm-chord-function', 'rm-dorian', 'rm-mixolydian', 'rm-lydian', 'rm-phrygian', 'rm-modal-int', 'rm-chrom-mediant']) {
    const s5 = LESSON_CONTENT[id].slides.find(s => s.quiz && s.audio?.length > 0);
    assert.ok(s5, `Expected blind ear check on ${id}`);
  }
});
