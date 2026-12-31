/**
 * Sonata — Gamified Music Theory Roadmap + Interactive Lesson Player
 */

import { ROADMAP_CHAPTERS, ROADMAP_LEVEL_XP, ROADMAP_BY_ID, ALL_ROADMAP_ITEMS } from './data.js';
import { getLessonForTopic, LESSON_CONTENT } from './lessons.js';
import { samePitchClassSet, sameExactMidiSet, pitchClass, formatMidiList } from './theory.js';
import { calculateXP } from './xp.js';
import { getState, saveState, showToast, isCardUnlocked } from './store.js';
import { playItemAudio, playClick, stopAllAudio, DRUM_KITS, getDrumKit, setDrumKit, resolveRhythmStepVoice } from './audio.js';
import { renderPiano, highlightPianoPlaying, computeWhiteKeyFrame, derivePlayEvents, syncPianoPlayback, clearAllPianoPlayback } from './piano.js';
import { renderPianoRoll, highlightPianoRollStep } from './pianoroll.js';
import { renderStaffSVG } from './staff.js';
import { esc } from './utils.js';

let activeLevel = 'L1';
let activeStatus = 'all';
let expanded = new Set();
let query = '';

let activeTopic = null;
let slideIdx = 0;
let visualMode = 'piano'; // 'piano' | 'roll'
let quizPickedBySlide = new Map();
let pianoSelected = new Set();
let pianoResultBySlide = new Map();
let guidedDoneBySlide = new Map();
let guidedWrongBySlide = new Map();
let rhythmTapSelected = new Set();
let rhythmTapResultBySlide = new Map();
let rhythmTapWrongBySlide = new Map();
let activeAudioIdx = 0;
let beatTimers = [];

function clearBeatTimers() {
  for (const t of beatTimers) clearTimeout(t);
  beatTimers = [];
}

function clearVisualTimers() {
  clearAllPianoPlayback();
}

function deriveEventsFromPlay(play) {
  return derivePlayEvents(play);
}

function runVisualSync(root, play) {
  clearVisualTimers();
  const mount = root.querySelector('#lp-piano');
  if (!mount || !play) return;
  if (visualMode === 'roll') {
    syncPianoPlayback(mount, play, {
      onStep: (i) => highlightPianoRollStep(mount, i),
      onClear: () => highlightPianoRollStep(mount, -1)
    });
  } else {
    syncPianoPlayback(mount, play);
  }
}

function getSlideVisualConfig(slide, demoIdx = 0) {
  const demo = slide.audio?.[demoIdx]?.play;
  if (slide.piano) {
    if (demo && slide.compareMode && demo.kind !== 'rhythm') {
      const ev = deriveEventsFromPlay(demo);
      const all = ev.flat();
      const frame = all.length
        ? computeWhiteKeyFrame(all)
        : computeWhiteKeyFrame([slide.piano.startMidi, slide.piano.endMidi ?? (slide.piano.startMidi + (slide.piano.octaves || 1) * 12)]);
      const octaves = Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12));
      return {
        ...slide.piano,
        startMidi: frame.startMidi,
        endMidi: frame.endMidi,
        octaves,
        highlights: [...new Set(all)],
        events: ev,
        accentMidis: demo.accentMidis || slide.piano.accentMidis || [],
        preferFlats: demo.preferFlats ?? slide.piano.preferFlats ?? false,
        noteLabels: demo.noteLabels || slide.piano.noteLabels || null,
        rootMidi: all[0] ?? slide.piano.rootMidi ?? null
      };
    }
    const rawEnd = slide.piano.endMidi ?? (slide.piano.startMidi + (slide.piano.octaves || 1) * 12);
    const frame = computeWhiteKeyFrame([
      slide.piano.startMidi,
      rawEnd,
      ...(slide.piano.highlights || []),
      ...(slide.piano.accentMidis || [])
    ]);
    return {
      ...slide.piano,
      startMidi: frame.startMidi,
      endMidi: frame.endMidi,
      octaves: Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12)),
      events: demo ? deriveEventsFromPlay(demo) : null,
      accentMidis: demo?.accentMidis || slide.piano.accentMidis || [],
      noteLabels: demo?.noteLabels || slide.piano.noteLabels || null
    };
  }
  if (demo && demo.kind !== 'rhythm') {
    const ev = deriveEventsFromPlay(demo);
    const all = ev.flat();
    if (!all.length) return null;
    const frame = computeWhiteKeyFrame(all);
    return {
      startMidi: frame.startMidi,
      endMidi: frame.endMidi,
      octaves: Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12)),
      highlights: [...new Set(all)],
      events: ev,
      accentMidis: demo.accentMidis || [],
      preferFlats: Boolean(demo.preferFlats),
      noteLabels: demo.noteLabels || null,
      rootMidi: all[0]
    };
  }
  return null;
}

function buildBeatGroups(play) {
  const pattern = play?.pattern || [];
  if (Array.isArray(play?.groups) && play.groups.length) return play.groups;
  if (play?.subdivision === 2 && pattern.length === 6) return [3, 3];
  if (play?.subdivision === 2 && pattern.length === 12) return [3, 3, 3, 3];
  if (pattern.length === 10) return [3, 2, 3, 2];
  if (play?.subdivision === 2 && pattern.length === 14) return [2, 2, 3, 2, 2, 3];
  return [pattern.length];
}

const VOICE_LABELS = {
  kick: 'Kick',
  'kick-snare': 'Kick + Snare',
  snare: 'Snare',
  hat: 'Hat',
  tom: 'Low Tom',
  clave: 'Clave',
  rest: 'Rest'
};

function renderBeatLane(pattern, groups, laneClass = '') {
  const isLayerLow = laneClass.includes('is-low');
  const isLayerHigh = laneClass.includes('is-high');
  let cursor = 0;
  const body = groups.map(size => {
    const slice = pattern.slice(cursor, cursor + size);
    const items = slice.map((raw, offset) => {
      const idx = cursor + offset;
      const isObj = raw && typeof raw === 'object';
      const v = isObj ? (raw.hit ?? (raw.voice === 'kick' ? 3 : (raw.voice === 'snare' || raw.voice === 'tom' ? 2 : (raw.voice ? 1 : 0)))) : raw;
      const voice = isObj && raw.voice ? raw.voice : resolveRhythmStepVoice(v, { isLayerLow, isLayerHigh, isGroupStart: offset === 0, hasGroups: true });
      const isGhost = isObj && raw.vel !== undefined && raw.vel < 0.45;
      const label = `${VOICE_LABELS[voice] || 'Hit'}${isGhost ? ' (ghost)' : ''}`;
      return `<span class="beat-step level-${isGhost ? 1 : v} voice-${voice}" data-beat-idx="${idx}" data-voice="${voice}" title="${label}" aria-label="${label}"></span>`;
    }).join('');
    cursor += size;
    return `<div class="beat-group">${items}</div>`;
  }).join('');
  return `<div class="beat-lane ${laneClass}">${body}</div>`;
}

function renderBeatVizHtml(play) {
  const pattern = play?.pattern || [];
  if (play?.layers && (play.layers.high?.length || play.layers.low?.length)) {
    const high = play.layers.high || [];
    const low = play.layers.low || [];
    const len = Math.max(high.length, low.length);
    const groups = Array.isArray(play.groups) && play.groups.length ? play.groups : [len];
    return `${high.length ? renderBeatLane(high, groups, 'is-high') : ''}${low.length ? renderBeatLane(low, groups, 'is-low') : ''}`;
  }
  if (!pattern.length) return '';
  const groups = buildBeatGroups(play);
  return renderBeatLane(pattern, groups, '');
}

function runBeatVisualizer(root, play) {
  clearBeatTimers();
  const wrap = root.querySelector('#lp-beat-viz');
  if (!wrap || play?.kind !== 'rhythm') return;
  const high = play.layers?.high || [];
  const low = play.layers?.low || [];
  const isDual = Boolean(high.length && low.length);
  const hasLayers = Boolean(high.length || low.length);
  const len = hasLayers ? Math.max(high.length, low.length) : (play.pattern?.length || 0);
  if (!len) return;
  wrap.classList.toggle('is-dual', isDual);
  wrap.innerHTML = renderBeatVizHtml(play);
  const stepMs = ((60 / Math.max(40, play.bpm || 108)) / Math.max(1, play.subdivision || 1)) * 1000;
  const swingAmt = Math.min(0.75, Math.max(0.5, play.swing ?? 0.5));
  const rawList = hasLayers ? [] : (play.pattern || []);
  const delayMsFor = (i) => {
    const swingShift = (i % 2 === 1) ? (swingAmt - 0.5) * 2 * stepMs : 0;
    const raw = rawList[i];
    const offsetMs = (raw && typeof raw === 'object') ? (raw.offsetMs || 0) : 0;
    return Math.max(0, Math.round(i * stepMs + swingShift + offsetMs));
  };
  for (let i = 0; i < len; i++) {
    const t = setTimeout(() => {
      wrap.querySelectorAll('.beat-step.is-active').forEach(el => el.classList.remove('is-active'));
      wrap.querySelectorAll(`[data-beat-idx="${i}"]`).forEach(el => el.classList.add('is-active'));
    }, delayMsFor(i));
    beatTimers.push(t);
  }
  beatTimers.push(setTimeout(() => {
    wrap.querySelectorAll('.beat-step.is-active').forEach(el => el.classList.remove('is-active'));
  }, Math.round(len * stepMs + 80)));
}

const LEVEL_NAMES = { L1: 'Foundations', L2: 'Intermediate', L3: 'Modes', L4: 'Mastery', LR: 'Reading', LS: 'Songwriting', LP: 'Production', ALL: 'All' };

export function isInLesson() {
  return Boolean(activeTopic);
}

export function handleLessonKeydown(e) {
  if (!activeTopic) return;
  const lesson = getLessonForTopic(activeTopic);
  const slide = lesson?.slides?.[slideIdx];
  if (!slide) return;
  const root = document.getElementById('view-roadmap');
  if (slide.compareMode && (e.key === '1' || e.key === '2')) {
    const idx = Number(e.key) - 1;
    const a = slide.audio?.[idx];
    if (a?.play && root) {
      e.preventDefault();
      activeAudioIdx = idx;
      renderRoadmap();
      const freshRoot = document.getElementById('view-roadmap');
      playItemAudio(a.play);
      if (a.play.kind === 'rhythm') runBeatVisualizer(freshRoot, a.play);
      else runVisualSync(freshRoot, a.play);
    }
    return;
  }
  if (e.code === 'Space' && slide.audio?.length) {
    e.preventDefault();
    const chosen = slide.audio[activeAudioIdx]?.play || slide.audio[0].play;
    playItemAudio(chosen);
    if (root) {
      if (chosen.kind === 'rhythm') runBeatVisualizer(root, chosen);
      else runVisualSync(root, chosen);
    }
  }
}

const NOTATION_ROWS = {
  'note-values': {
    ariaLabel: 'Note value symbols',
    items: [
      { label: 'Whole (4)', svg: '<svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="13" cy="20" rx="7.5" ry="5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>' },
      { label: 'Half (2)', svg: '<svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="11" cy="24" rx="6.5" ry="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="17" y1="23" x2="17" y2="5" stroke="currentColor" stroke-width="2.1"/></svg>' },
      { label: 'Quarter (1)', svg: '<svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="11" cy="24" rx="6.5" ry="4.5" fill="currentColor"/><line x1="17" y1="23" x2="17" y2="5" stroke="currentColor" stroke-width="2.1"/></svg>' },
      { label: 'Eighth (½)', svg: '<svg width="26" height="32" viewBox="0 0 26 32"><ellipse cx="10" cy="24" rx="6" ry="4.2" fill="currentColor"/><line x1="15.5" y1="23" x2="15.5" y2="5" stroke="currentColor" stroke-width="2.1"/><path d="M15.5 6 C21 9 22 14 19 18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>' }
    ]
  },
  'rest-values': {
    ariaLabel: 'Rest symbols',
    items: [
      { label: 'Whole (4)', svg: '<svg width="32" height="26" viewBox="0 0 32 26"><line x1="4" y1="8" x2="28" y2="8" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><rect x="10" y="8" width="12" height="6" fill="currentColor"/></svg>' },
      { label: 'Half (2)', svg: '<svg width="32" height="26" viewBox="0 0 32 26"><line x1="4" y1="18" x2="28" y2="18" stroke="currentColor" stroke-width="1.4" opacity="0.5"/><rect x="10" y="12" width="12" height="6" fill="currentColor"/></svg>' },
      { label: 'Quarter (1)', svg: '<svg width="24" height="26" viewBox="0 0 24 26"><path d="M9 4 L15 10 L10 15 L15 20 C12 19 9 20 10 23" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
      { label: 'Eighth (½)', svg: '<svg width="24" height="26" viewBox="0 0 24 26"><circle cx="9" cy="9" r="2.6" fill="currentColor"/><path d="M11 10 C13 11 15 9 16 7 L11 22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>' }
    ]
  }
};

function renderNotationRow(kind) {
  const row = NOTATION_ROWS[kind];
  if (!row) return '';
  return `<div class="svg-notation-row" aria-label="${esc(row.ariaLabel)}">${row.items.map(it => `<span class="svg-glyph-item">${it.svg}<span>${esc(it.label)}</span></span>`).join('')}</div>`;
}

function renderRhythmTapHtml(rt, selected, result, wrongCount) {
  const labels = rt.labels || Array.from({ length: rt.slots }, (_, i) => String(i + 1));
  const groups = Array.isArray(rt.groups) && rt.groups.length ? rt.groups : [rt.slots];
  const targetSet = new Set(rt.targetIndices || []);
  const showHint = result !== 'correct' && wrongCount >= 2;
  let cursor = 0;
  const grid = groups.map(size => {
    const pads = [];
    for (let k = 0; k < size; k++) {
      const idx = cursor++;
      if (idx >= rt.slots) break;
      const isSel = selected.has(idx);
      const isHint = showHint && targetSet.has(idx) && !isSel;
      pads.push(`<button type="button" class="rhythm-tap-pad ${isSel ? 'is-selected' : ''} ${isHint ? 'is-hint-pulse' : ''}" data-rt-idx="${idx}" aria-pressed="${isSel}">${esc(labels[idx] ?? String(idx + 1))}</button>`);
    }
    return `<div class="rhythm-tap-group">${pads.join('')}</div>`;
  }).join('');
  return `
    <p class="lp-quiz-prompt">${rt.prompt}</p>
    <div class="rhythm-tap-grid" role="group" aria-label="Rhythm tap pattern">${grid}</div>
    <div class="lab-selected-row">
      <span>Tapped: <strong>${selected.size ? [...selected].sort((a, b) => a - b).map(i => labels[i] ?? (i + 1)).join(', ') : 'none yet'}</strong></span>
      <button type="button" class="btn-text" id="btn-rt-clear">Clear</button>
    </div>
    ${result ? `<div class="feedback-bar is-${result}">${esc(result === 'correct' ? rt.explain : (showHint ? 'Look for the pulsing counts and try again.' : 'Not quite — listen again and tap the accented counts.'))}</div>` : ''}
    <button type="button" class="btn btn-secondary btn-sm" id="btn-rt-check">Check pattern</button>
  `;
}

export function resetRoadmapView() {
  clearBeatTimers();
  clearVisualTimers();
  activeTopic = null;
  slideIdx = 0;
  activeAudioIdx = 0;
  quizPickedBySlide = new Map();
  pianoSelected.clear();
  pianoResultBySlide = new Map();
  guidedDoneBySlide = new Map();
  guidedWrongBySlide = new Map();
  rhythmTapSelected.clear();
  rhythmTapResultBySlide = new Map();
  rhythmTapWrongBySlide = new Map();
  document.body?.classList?.remove('is-in-lesson');
}

export function openTopicLesson(topicId) {
  const item = ROADMAP_BY_ID.get(topicId);
  if (!item) return;
  clearBeatTimers();
  clearVisualTimers();
  stopAllAudio();
  activeTopic = item;
  slideIdx = 0;
  activeAudioIdx = 0;
  quizPickedBySlide = new Map();
  pianoSelected = new Set();
  pianoResultBySlide = new Map();
  guidedDoneBySlide = new Map();
  guidedWrongBySlide = new Map();
  rhythmTapSelected = new Set();
  rhythmTapResultBySlide = new Map();
  rhythmTapWrongBySlide = new Map();
  const firstSlide = getLessonForTopic(item)?.slides?.[0];
  visualMode = firstSlide?.defaultVisualMode || 'piano';
  document.body?.classList?.add('is-in-lesson');
  renderRoadmap();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

export function getNextUnfinishedTopic() {
  const done = getState().roadmapDone || {};
  return ALL_ROADMAP_ITEMS.find(i => !done[i.id]) || null;
}

function completeTopic(item) {
  stopAllAudio();
  const state = getState();
  const wasDone = Boolean(state.roadmapDone[item.id]);
  const prevLv = calculateXP(state).overall.level;
  const xpGain = ROADMAP_LEVEL_XP[item.level] || 25;
  if (!wasDone) {
    const beforeUnlocked = (state.cards || []).filter(c => isCardUnlocked(c, state)).length;
    state.roadmapDone[item.id] = Date.now();
    saveState();
    const afterUnlocked = (state.cards || []).filter(c => isCardUnlocked(c, state)).length;
    const newlyUnlocked = Math.max(0, afterUnlocked - beforeUnlocked);
    const newLv = calculateXP(state).overall.level;
    const cardNote = newlyUnlocked > 0 ? ` · +${newlyUnlocked} card${newlyUnlocked === 1 ? '' : 's'} unlocked` : '';
    showToast(newLv > prevLv ? `Level Up! Lv. ${newLv} (+${xpGain} XP)${cardNote}` : `Lesson complete! +${xpGain} XP${cardNote}`, 'success');
  } else {
    showToast(`Reviewed ${item.title}`, 'info');
  }
  activeTopic = null;
  document.body?.classList?.remove('is-in-lesson');
  renderRoadmap();
}

function renderLessonPlayer(root) {
  const lesson = getLessonForTopic(activeTopic);
  const slide = lesson.slides[slideIdx];
  const total = lesson.slides.length;
  const isLast = slideIdx === total - 1;
  const pct = Math.round(((slideIdx + 1) / total) * 100);
  const xpVal = ROADMAP_LEVEL_XP[activeTopic.level] || 25;
  const quizPicked = quizPickedBySlide.has(slideIdx) ? quizPickedBySlide.get(slideIdx) : null;
  const pianoResult = pianoResultBySlide.get(slideIdx) || null;
  const guidedDone = Boolean(guidedDoneBySlide.get(slideIdx));
  const guidedWrong = guidedWrongBySlide.get(slideIdx) || 0;
  const rtResult = rhythmTapResultBySlide.get(slideIdx) || null;
  const rtWrong = rhythmTapWrongBySlide.get(slideIdx) || 0;
  const needsCheck = (slide.quiz && quizPicked === null)
    || (slide.pianoQuiz && pianoResult !== 'correct')
    || (slide.guidedTouch && !guidedDone)
    || (slide.rhythmTap && rtResult !== 'correct');
  const isBlindAudioQuiz = Boolean(slide.quiz && slide.audio?.length);
  const revealQuizVisual = isBlindAudioQuiz && quizPicked !== null;
  const showBeatViz = (!isBlindAudioQuiz || revealQuizVisual)
    && !slide.piano && !slide.staff && slide.audio?.some(a => a.play?.kind === 'rhythm');
  const visualCfg = ((!slide.quiz || revealQuizVisual) && !slide.pianoQuiz && !slide.guidedTouch)
    ? getSlideVisualConfig(slide, activeAudioIdx)
    : null;

  let quizHtml = '';
  if (slide.quiz) {
    const answered = quizPicked !== null;
    quizHtml = `
      <p class="lp-quiz-prompt">${slide.quiz.prompt}</p>
      <div class="lp-quiz-options">
        ${slide.quiz.options.map((opt, i) => {
          let cls = '';
          if (answered) {
            if (i === slide.quiz.answer) cls = 'is-correct';
            else if (i === quizPicked) cls = 'is-wrong';
          }
          return `<button type="button" class="lp-opt ${cls}" data-lp-opt="${i}" ${answered ? 'disabled' : ''}>${esc(opt)}</button>`;
        }).join('')}
      </div>
      ${answered ? `<div class="feedback-bar is-${quizPicked === slide.quiz.answer ? 'correct' : 'wrong'}">${esc(quizPicked === slide.quiz.answer ? slide.quiz.explain : `Not quite — ${slide.quiz.explain}`)}</div>` : ''}
    `;
  }

  let pianoQuizHtml = '';
  if (slide.pianoQuiz) {
    const preferFlats = Boolean(slide.pianoQuiz.preferFlats);
    const noteLabels = slide.pianoQuiz.noteLabels || null;
    const formatQuizNotes = (arr) => noteLabels
      ? arr.map(m => noteLabels[m] ?? formatMidiList([m], preferFlats)).join(' – ')
      : formatMidiList(arr, preferFlats);
    const picked = [...pianoSelected].sort((a, b) => a - b);
    pianoQuizHtml = `
      <p class="lp-quiz-prompt">${slide.pianoQuiz.prompt}</p>
      <div id="lp-quiz-piano"></div>
      <div class="lab-selected-row">
        <span>Selected: <strong id="lp-selected-text">${picked.length ? formatQuizNotes(picked) : 'none yet'}</strong></span>
        <button type="button" class="btn-text" id="btn-lp-clear">Clear</button>
      </div>
      ${pianoResult ? `<div class="feedback-bar is-${pianoResult}">${esc(pianoResult === 'correct' ? slide.pianoQuiz.explain : `Try ${formatQuizNotes(slide.pianoQuiz.target)}.`)}</div>` : ''}
      <button type="button" class="btn btn-secondary btn-sm" id="btn-lp-check-piano">Check notes</button>
    `;
  }

  let guidedHtml = '';
  if (slide.guidedTouch) {
    guidedHtml = `
      <p class="lp-quiz-prompt">${slide.guidedTouch.instruction}</p>
      <div class="lp-piano-wrap" id="lp-guided-piano"></div>
      ${guidedDone
        ? `<div class="feedback-bar is-correct lp-guided-success">${esc(slide.guidedTouch.successText)}</div>`
        : (guidedWrong >= 2
          ? `<p class="lp-guided-hint">Look for the pulsing key and tap it to hear the change.</p>`
          : `<p class="lp-guided-hint">Tap the keyboard to explore — zero penalty.</p>`)}
    `;
  }

  root.innerHTML = `
    <div class="lp-wrap">
      <div class="lp-top">
        <button type="button" class="btn-text" id="btn-lp-exit">← Learn</button>
        <div class="lp-progress-wrap">
          <div class="lp-progress-meta"><span>${LEVEL_NAMES[activeTopic.level]} · ${esc(activeTopic.title)}</span><span>${slideIdx + 1}/${total}</span></div>
          <div class="mini-progress"><div style="width:${pct}%"></div></div>
        </div>
        <span class="pill-tag is-sage">+${xpVal} XP</span>
        <button type="button" class="icon-btn lp-piano-toggle ${document.body.classList.contains('has-piano-dock') ? 'is-active' : ''}" id="btn-lp-piano" aria-label="Toggle piano dock" aria-pressed="${document.body.classList.contains('has-piano-dock')}" title="Free-Play Piano">♪</button>
      </div>

      <article class="lp-card">
        <h2 class="lp-title">${esc(slide.title)}</h2>
        ${slide.body ? `<p class="lp-body">${slide.body}</p>` : ''}
        ${slide.notationRow ? renderNotationRow(slide.notationRow) : ''}

        ${slide.audio?.length ? (
          slide.compareMode ? `
            <div class="compare-grid" role="group" aria-label="A/B audio comparison">
              ${slide.audio.map((a, i) => `<button type="button" class="compare-card ${activeAudioIdx === i ? 'is-selected' : ''}" data-lp-audio="${i}"><span>${esc(a.label)}</span><kbd class="compare-kbd">${i + 1}</kbd></button>`).join('')}
            </div>
          ` : `
            <div class="lp-audio-row">
              ${slide.audio.map((a, i) => `<button type="button" class="btn ${i === 0 ? 'btn-audio-hero' : 'btn-secondary btn-sm'}" data-lp-audio="${i}">${esc(a.label)}</button>`).join('')}
            </div>
          `
        ) : ''}
        ${showBeatViz && !visualCfg ? (() => {
          const rPlay = slide.audio.find(a => a.play?.kind === 'rhythm')?.play;
          const isDual = Boolean(rPlay?.layers?.high?.length && rPlay?.layers?.low?.length);
          const curKit = getDrumKit();
          const legend = isDual
            ? `<span class="drum-dot is-tom">Low Tom / Kick</span><span class="drum-dot is-clave">Clave</span>`
            : `<span class="drum-dot is-kick">Kick</span><span class="drum-dot is-snare">Snare</span><span class="drum-dot is-hat">Hat</span>`;
          return `
            <div class="lp-visual-head drum-viz-head">
              <div class="drum-legend" aria-hidden="true">${legend}</div>
              <div class="segmented-bar is-mini-toggle" role="group" aria-label="Drum kit">
                ${DRUM_KITS.map(k => `<button type="button" class="seg-btn ${curKit === k.id ? 'active' : ''}" data-lp-kit="${k.id}">${k.label}</button>`).join('')}
              </div>
            </div>
            <div class="beat-viz ${isDual ? 'is-dual' : ''}" id="lp-beat-viz" role="presentation">${renderBeatVizHtml(rPlay)}</div>
          `;
        })() : ''}

        ${slide.staff && (!isBlindAudioQuiz || revealQuizVisual) ? `<div class="lab-staff">${renderStaffSVG(slide.staff.midis, { stacked: slide.staff.stacked, width: 280, height: slide.staff.clef === 'grand' ? 156 : 112, clef: slide.staff.clef || 'treble', preferFlats: Boolean(slide.staff.preferFlats) })}</div>` : ''}
        ${visualCfg ? `
          <div class="lp-visual-head">
            <div class="segmented-bar is-mini-toggle" role="group" aria-label="Visual mode">
              <button type="button" class="seg-btn ${visualMode === 'piano' ? 'active' : ''}" data-lp-vmode="piano">Keyboard</button>
              <button type="button" class="seg-btn ${visualMode === 'roll' ? 'active' : ''}" data-lp-vmode="roll">Piano Roll</button>
            </div>
          </div>
          <div class="lp-piano-wrap" id="lp-piano"></div>
        ` : ''}
        ${slide.tip ? `<div class="lp-tip">${slide.tip}</div>` : ''}
        ${guidedHtml}
        ${slide.rhythmTap ? renderRhythmTapHtml(slide.rhythmTap, rhythmTapSelected, rtResult, rtWrong) : ''}
        ${quizHtml}
        ${pianoQuizHtml}

        <div class="lp-footer">
          <button type="button" class="btn btn-secondary" id="btn-lp-prev" ${slideIdx === 0 ? 'disabled' : ''}>← Back</button>
          <span class="lp-hint">${slide.audio?.length ? 'Press Space to replay audio' : `Step ${slideIdx + 1} of ${total}`}</span>
          <button type="button" class="btn btn-primary" id="btn-lp-next" ${needsCheck ? 'disabled' : ''}>${isLast ? `Complete (+${xpVal} XP)` : 'Continue →'}</button>
        </div>
      </article>
    </div>
  `;

  root.querySelector('#btn-lp-exit')?.addEventListener('click', () => {
    clearBeatTimers();
    clearVisualTimers();
    stopAllAudio();
    activeTopic = null;
    document.body?.classList?.remove('is-in-lesson');
    renderRoadmap();
  });
  root.querySelector('#btn-lp-piano')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('sonata:toggle-piano'));
  });
  root.querySelector('#btn-lp-prev')?.addEventListener('click', () => {
    if (slideIdx > 0) {
      clearBeatTimers();
      clearVisualTimers();
      stopAllAudio();
      slideIdx--;
      activeAudioIdx = 0;
      visualMode = lesson.slides[slideIdx]?.defaultVisualMode || 'piano';
      pianoSelected.clear();
      rhythmTapSelected.clear();
      renderRoadmap();
    }
  });
  root.querySelector('#btn-lp-next')?.addEventListener('click', () => {
    if (needsCheck) return;
    clearBeatTimers();
    clearVisualTimers();
    stopAllAudio();
    if (isLast) completeTopic(activeTopic);
    else {
      slideIdx++;
      activeAudioIdx = 0;
      visualMode = lesson.slides[slideIdx]?.defaultVisualMode || 'piano';
      pianoSelected.clear();
      rhythmTapSelected.clear();
      renderRoadmap();
    }
  });

  root.querySelectorAll('[data-lp-dot]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetIdx = Number(btn.getAttribute('data-lp-dot'));
      if (targetIdx === slideIdx || targetIdx < 0 || targetIdx >= total) return;
      stopAllAudio();
      slideIdx = targetIdx;
      pianoSelected.clear();
      rhythmTapSelected.clear();
      renderRoadmap();
    });
  });

  root.querySelectorAll('[data-lp-audio]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-lp-audio'));
      const a = slide.audio[i];
      if (!a?.play) return;
      activeAudioIdx = i;
      if (slide.compareMode || (visualCfg && a.play.kind !== 'rhythm')) {
        renderRoadmap();
        const freshRoot = document.getElementById('view-roadmap');
        playItemAudio(a.play);
        if (a.play.kind === 'rhythm') runBeatVisualizer(freshRoot, a.play);
        else runVisualSync(freshRoot, a.play);
      } else {
        playItemAudio(a.play);
        if (a.play.kind === 'rhythm') runBeatVisualizer(root, a.play);
        else { clearBeatTimers(); runVisualSync(root, a.play); }
      }
    });
  });

  root.querySelectorAll('[data-lp-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      quizPickedBySlide.set(slideIdx, Number(btn.getAttribute('data-lp-opt')));
      renderRoadmap();
    });
  });

  root.querySelectorAll('[data-lp-kit]').forEach(btn => {
    btn.addEventListener('click', () => {
      setDrumKit(btn.getAttribute('data-lp-kit'));
      renderRoadmap();
      const freshRoot = document.getElementById('view-roadmap');
      const rPlay = slide.audio?.[activeAudioIdx]?.play?.kind === 'rhythm'
        ? slide.audio[activeAudioIdx].play
        : slide.audio?.find(a => a.play?.kind === 'rhythm')?.play;
      if (rPlay && freshRoot) {
        playItemAudio(rPlay);
        runBeatVisualizer(freshRoot, rPlay);
      }
    });
  });

  root.querySelectorAll('[data-lp-vmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      visualMode = btn.getAttribute('data-lp-vmode');
      renderRoadmap();
    });
  });

  const lessonTimbre = lesson.timbre || null;

  if (visualCfg) {
    const mount = root.querySelector('#lp-piano');
    const slideTimbre = visualCfg.timbre ?? slide.audio?.[activeAudioIdx]?.play?.timbre ?? lessonTimbre;
    if (visualMode === 'roll') renderPianoRoll(mount, visualCfg);
    else renderPiano(mount, { ...visualCfg, timbre: slideTimbre });
  }

  if (slide.guidedTouch) {
    const gt = slide.guidedTouch;
    const held = gt.heldMidis || [];
    const allNotes = [...held, gt.targetMidi];
    const frame = gt.startMidi !== undefined
      ? { startMidi: gt.startMidi, endMidi: gt.startMidi + (gt.octaves || 1) * 12 }
      : computeWhiteKeyFrame(allNotes);
    renderPiano(root.querySelector('#lp-guided-piano'), {
      startMidi: frame.startMidi,
      endMidi: frame.endMidi,
      octaves: Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12)),
      heldMidis: held,
      accentMidis: guidedDone ? [gt.targetMidi] : [],
      hintMidi: (!guidedDone && guidedWrong >= 2) ? gt.targetMidi : null,
      showLabels: gt.hideLabels ? false : (gt.showLabels ?? true),
      preferFlats: Boolean(gt.preferFlats),
      noteLabels: gt.noteLabels || null,
      timbre: gt.timbre ?? gt.onSuccessAudio?.timbre ?? lessonTimbre,
      onKeyPress: (midi) => {
        const mode = gt.gradingMode || 'pitchClass';
        const isHit = mode === 'exactMidi'
          ? midi === gt.targetMidi
          : pitchClass(midi) === pitchClass(gt.targetMidi);
        if (isHit) {
          guidedDoneBySlide.set(slideIdx, true);
          playItemAudio(gt.onSuccessAudio || { kind: 'chord', midis: [...held, gt.targetMidi] });
          renderRoadmap();
        } else if (!guidedDone) {
          guidedWrongBySlide.set(slideIdx, (guidedWrongBySlide.get(slideIdx) || 0) + 1);
          if (guidedWrongBySlide.get(slideIdx) === 2) renderRoadmap();
        }
      }
    });
  }

  if (slide.rhythmTap) {
    const rt = slide.rhythmTap;
    root.querySelectorAll('[data-rt-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-rt-idx'));
        if (rhythmTapSelected.has(idx)) rhythmTapSelected.delete(idx);
        else {
          rhythmTapSelected.add(idx);
          playClick({ accent: idx === 0 ? 3 : 2, volume: 0.65 });
        }
        renderRoadmap();
      });
    });
    root.querySelector('#btn-rt-clear')?.addEventListener('click', () => {
      rhythmTapSelected.clear();
      rhythmTapResultBySlide.delete(slideIdx);
      renderRoadmap();
    });
    root.querySelector('#btn-rt-check')?.addEventListener('click', () => {
      const targetSet = new Set(rt.targetIndices || []);
      const ok = rhythmTapSelected.size === targetSet.size
        && [...targetSet].every(i => rhythmTapSelected.has(i));
      rhythmTapResultBySlide.set(slideIdx, ok ? 'correct' : 'wrong');
      if (!ok) rhythmTapWrongBySlide.set(slideIdx, (rhythmTapWrongBySlide.get(slideIdx) || 0) + 1);
      else if (slide.audio?.[0]?.play) {
        playItemAudio(slide.audio[0].play);
      }
      renderRoadmap();
    });
  }

  if (slide.pianoQuiz) {
    const preferFlats = Boolean(slide.pianoQuiz.preferFlats);
    const noteLabels = slide.pianoQuiz.noteLabels || null;
    const formatQuizNotes = (arr) => noteLabels
      ? arr.map(m => noteLabels[m] ?? formatMidiList([m], preferFlats)).join(' – ')
      : formatMidiList(arr, preferFlats);
    const target = slide.pianoQuiz.target || [60];
    const frame = slide.pianoQuiz.startMidi !== undefined
      ? { startMidi: slide.pianoQuiz.startMidi, endMidi: slide.pianoQuiz.startMidi + (slide.pianoQuiz.octaves || 1) * 12 }
      : computeWhiteKeyFrame(target);
    const quizTimbre = slide.pianoQuiz.timbre ?? lessonTimbre;
    renderPiano(root.querySelector('#lp-quiz-piano'), {
      startMidi: frame.startMidi,
      endMidi: frame.endMidi,
      octaves: Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12)),
      interactive: true,
      selected: pianoSelected,
      rootMidi: (!slide.pianoQuiz.hideLabels && target.includes(frame.startMidi)) ? frame.startMidi : null,
      showLabels: slide.pianoQuiz.hideLabels ? false : (slide.pianoQuiz.showLabels ?? true),
      noteLabels,
      preferFlats,
      timbre: quizTimbre,
      onKeyPress: () => {
        const el = root.querySelector('#lp-selected-text');
        const arr = [...pianoSelected].sort((a, b) => a - b);
        if (el) el.textContent = arr.length ? formatQuizNotes(arr) : 'none yet';
      }
    });
    root.querySelector('#btn-lp-clear')?.addEventListener('click', () => { pianoSelected.clear(); pianoResultBySlide.delete(slideIdx); renderRoadmap(); });
    root.querySelector('#btn-lp-check-piano')?.addEventListener('click', () => {
      const mode = slide.pianoQuiz.gradingMode || 'pitchClass';
      const ok = mode === 'exactMidi'
        ? sameExactMidiSet([...pianoSelected], slide.pianoQuiz.target)
        : samePitchClassSet([...pianoSelected], slide.pianoQuiz.target);
      pianoResultBySlide.set(slideIdx, ok ? 'correct' : 'wrong');
      if (ok) playItemAudio({ kind: 'chord', midis: slide.pianoQuiz.target, ...(quizTimbre ? { timbre: quizTimbre } : {}) });
      renderRoadmap();
    });
  }
}

function renderTimeline(root) {
  const timeline = root.querySelector('#rm-timeline');
  if (!timeline) return;

  const state = getState();
  const doneMap = state.roadmapDone || {};
  const q = query.trim().toLowerCase();
  const chapters = ROADMAP_CHAPTERS.filter(ch => activeLevel === 'ALL' || ch.level === activeLevel);

  const nextTopic = getNextUnfinishedTopic();
  const nextTopicId = nextTopic?.id || null;

  const chapterHtml = chapters.map(ch => {
    const items = ch.items.filter(item => {
      const done = Boolean(doneMap[item.id]);
      if (activeStatus === 'todo' && done) return false;
      if (activeStatus === 'done' && !done) return false;
      if (!q) return true;
      return `${item.title} ${item.form} ${item.desc}`.toLowerCase().includes(q);
    });
    if (!items.length) return '';
    const chDone = ch.items.filter(i => doneMap[i.id]).length;
    const xpVal = ROADMAP_LEVEL_XP[ch.level] || 25;

    return `
      <article class="rm-chapter">
        <div class="rm-rail" aria-hidden="true">
          <span class="rm-node ${chDone === ch.items.length ? 'is-complete' : (chDone > 0 ? 'is-partial' : '')}"></span>
          <span class="rm-line"></span>
        </div>
        <div class="rm-chapter-body">
          <div class="rm-chapter-head">
            <div><span class="lv-pill lv-${ch.level.toLowerCase()}">${LEVEL_NAMES[ch.level]}</span><h3>${esc(ch.title)}</h3></div>
            <span class="rm-count">${chDone}/${ch.items.length}</span>
          </div>
          ${ch.subtitle ? `<p class="rm-chapter-sub">${esc(ch.subtitle)}</p>` : ''}
          <div class="rm-list">
            ${items.map(item => {
              const done = Boolean(doneMap[item.id]);
              const isNext = !done && item.id === nextTopicId;
              const open = expanded.has(item.id);
              const hasFull = Boolean(LESSON_CONTENT[item.id]);
              return `
                <div class="rm-row ${done ? 'is-done' : ''} ${isNext ? 'is-next' : ''} ${open ? 'is-open' : ''}">
                  <div class="rm-row-main">
                    <button type="button" class="rm-check ${done ? 'checked' : ''}" data-rm-check="${esc(item.id)}" title="${done ? 'Mark as unlearned' : 'Mark as already known'}" aria-label="${done ? 'Unmark' : 'Mark'} ${esc(item.title)} as known" aria-pressed="${done}">
                      ${done ? '✓' : ''}
                    </button>
                    <button type="button" class="rm-toggle" data-rm-open="${esc(item.id)}" aria-expanded="${open}">
                      <span class="rm-title">${esc(item.title)}</span>
                      <span class="rm-meta">
                        <span class="rm-xp ${done ? 'is-earned' : ''}">+${xpVal} XP</span>
                        <span class="rm-chev">⌄</span>
                      </span>
                    </button>
                    <button type="button" class="btn ${isNext ? 'btn-primary' : 'btn-secondary'} btn-sm rm-learn-btn" data-rm-learn="${esc(item.id)}">${hasFull ? 'Learn' : 'Open'}</button>
                  </div>
                  ${open ? `
                    <div class="rm-detail">
                      <div class="rm-form">${esc(item.form)}</div>
                      <p>${esc(item.desc)}</p>
                      <div class="rm-detail-actions">
                        <button type="button" class="btn btn-primary btn-sm" data-rm-learn="${esc(item.id)}">Start interactive lesson →</button>
                        ${item.play ? `<button type="button" class="btn btn-secondary btn-sm" data-rm-play="${esc(item.id)}">♪ Hear example</button>` : ''}
                      </div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  timeline.innerHTML = chapterHtml || '<div class="empty-msg">No topics match your search.</div>';

  timeline.querySelectorAll('[data-rm-learn]').forEach(b => b.addEventListener('click', () => openTopicLesson(b.getAttribute('data-rm-learn'))));
  timeline.querySelectorAll('[data-rm-open]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-rm-open');
    if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
    renderTimeline(root);
  }));
  timeline.querySelectorAll('[data-rm-play]').forEach(b => b.addEventListener('click', () => {
    const item = ROADMAP_BY_ID.get(b.getAttribute('data-rm-play'));
    if (item?.play) playItemAudio(item.play);
  }));
  timeline.querySelectorAll('[data-rm-check]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-rm-check');
    const item = ROADMAP_BY_ID.get(id);
    if (!item) return;
    const prevLv = calculateXP(state).overall.level;
    const wasDone = Boolean(state.roadmapDone[id]);
    const xpGain = ROADMAP_LEVEL_XP[item.level] || 25;
    if (wasDone) delete state.roadmapDone[id];
    else state.roadmapDone[id] = Date.now();
    saveState({ silent: true });
    const nextLv = calculateXP(state).overall.level;
    renderRoadmap();
    if (!wasDone) showToast(nextLv > prevLv ? `Level Up! Lv. ${nextLv} (+${xpGain} XP)` : `+${xpGain} XP · ${item.title}`, 'success');
  }));
}

export function renderRoadmap() {
  const root = document.getElementById('view-roadmap');
  if (!root) return;

  if (activeTopic) {
    renderLessonPlayer(root);
    return;
  }

  const state = getState();
  const { overall, tracks } = calculateXP(state);
  const nextTopic = getNextUnfinishedTopic();

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Learn</h2>
        <p>Step-by-step interactive lessons from scratch. Earn XP across Lessons, Ear, and Drills &amp; Cards.</p>
      </div>
      ${nextTopic ? `<button type="button" class="btn btn-primary btn-sm rm-next-btn" data-rm-next="${esc(nextTopic.id)}"><span class="rm-next-label">Next: ${esc(nextTopic.title)}</span><span aria-hidden="true">→</span></button>` : `<span class="pill-tag is-sage">All ${ALL_ROADMAP_ITEMS.length} complete ✓</span>`}
    </div>

    <div class="xp-card">
      <div class="xp-top">
        <div class="xp-badge-wrap">
          <div class="xp-lv">Lv. ${overall.level}</div>
          <div>
            <div class="xp-rank">${esc(overall.rank)}</div>
            <div class="xp-sub">${overall.xp} total XP · ${overall.needed - overall.current} XP to Lv. ${overall.level + 1}</div>
          </div>
        </div>
        <div class="xp-nums"><strong>${overall.current}</strong> <span>/ ${overall.needed} XP</span></div>
      </div>
      <div class="xp-track is-hero"><div class="xp-fill" style="width:${overall.pct}%"></div></div>

      <div class="xp-tracks">
        <div class="track-card is-harmony">
          <div class="track-head"><span><i></i>Lessons</span><strong>Lv. ${tracks.harmony.level}</strong></div>
          <div class="xp-track"><div class="xp-fill" style="width:${tracks.harmony.pct}%"></div></div>
          <div class="track-meta"><span>${tracks.harmony.xp} XP</span><span>${tracks.harmony.done}/${tracks.harmony.total} lessons</span></div>
        </div>
        <div class="track-card is-ear">
          <div class="track-head"><span><i></i>Ear</span><strong>Lv. ${tracks.ear.level}</strong></div>
          <div class="xp-track"><div class="xp-fill" style="width:${tracks.ear.pct}%"></div></div>
          <div class="track-meta"><span>${tracks.ear.xp} XP</span><span>${tracks.ear.correct} ear reps</span></div>
        </div>
        <div class="track-card is-theory">
          <div class="track-head"><span><i></i>Drills &amp; Cards</span><strong>Lv. ${tracks.theory.level}</strong></div>
          <div class="xp-track"><div class="xp-fill" style="width:${tracks.theory.pct}%"></div></div>
          <div class="track-meta"><span>${tracks.theory.xp} XP</span><span>${tracks.theory.labLearned} drills · ${tracks.theory.reviewedCards} cards</span></div>
        </div>
      </div>
    </div>

    <div class="rm-levels" role="tablist">
      ${['L1', 'L2', 'L3', 'L4', 'LR', 'LS', 'LP', 'ALL'].map(lv => {
        const d = lv === 'ALL' ? tracks.harmony.done : tracks.harmony[lv].done;
        const t = lv === 'ALL' ? tracks.harmony.total : tracks.harmony[lv].total;
        const p = Math.round((d / Math.max(1, t)) * 100);
        return `
          <button type="button" class="rm-lv-card lv-${lv.toLowerCase()} ${activeLevel === lv ? 'active' : ''}" data-rm-lv="${lv}">
            <div><strong>${LEVEL_NAMES[lv]}</strong><span>${d}/${t}</span></div>
            <div class="xp-track is-mini"><div class="xp-fill" style="width:${p}%"></div></div>
          </button>
        `;
      }).join('')}
    </div>

    <div class="rm-toolbar">
      <input type="search" id="rm-search" value="${esc(query)}" placeholder="Search scales, cadences, modes…" aria-label="Search roadmap">
      <div class="segmented-bar is-compact">
        ${['all', 'todo', 'done'].map(st => `<button type="button" class="seg-btn ${activeStatus === st ? 'active' : ''}" data-rm-st="${st}">${st === 'all' ? 'All' : (st === 'todo' ? 'To learn' : 'Learned')}</button>`).join('')}
      </div>
    </div>

    <div class="rm-timeline" id="rm-timeline"></div>
  `;

  root.querySelector('[data-rm-next]')?.addEventListener('click', e => openTopicLesson(e.currentTarget.getAttribute('data-rm-next')));
  root.querySelectorAll('[data-rm-lv]').forEach(b => b.addEventListener('click', () => { activeLevel = b.getAttribute('data-rm-lv'); renderRoadmap(); }));
  root.querySelectorAll('[data-rm-st]').forEach(b => b.addEventListener('click', () => { activeStatus = b.getAttribute('data-rm-st'); renderRoadmap(); }));
  // Search updates ONLY #rm-timeline — preserves XP card, level tabs, and input focus
  root.querySelector('#rm-search')?.addEventListener('input', e => { query = e.target.value; renderTimeline(root); });

  renderTimeline(root);
}
