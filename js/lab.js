/**
 * Sonata — Interactive Theory Lab (SRS Dependency Graph + Transposed Drills + Progression Ear Quiz)
 */

import { getState, saveState, showToast } from './store.js';
import { LAB_CURRICULUM, LAB_BY_ID, LAB_STAGES } from './data.js';
import {
  samePitchClassSet, formatMidiList, buildSpelledChord, buildSpelledInterval,
  canonicalNoteName, spelledPrefersFlats
} from './theory.js';
import { renderPiano, computeWhiteKeyFrame, syncPianoPlayback, clearAllPianoPlayback } from './piano.js';
import { renderStaffSVG } from './staff.js';
import { playItemAudio } from './audio.js';
import { esc, pickNoRepeat } from './utils.js';

let mode = 'grid'; // 'grid' | 'lesson' | 'quiz' | 'prog-quiz'
let activeItem = null;
let quizRootMidi = 60;
let selectedKeys = new Set();
let quizResult = null;
let progOptions = [];
let progPicked = null;

export function resetLabView() {
  clearAllPianoPlayback();
  mode = 'grid';
  activeItem = null;
  selectedKeys.clear();
  quizResult = null;
  progOptions = [];
  progPicked = null;
}

function getPlayMidis(play) {
  if (!play) return [];
  if (play.kind === 'progression' && Array.isArray(play.chords)) return [...new Set(play.chords.flat())];
  if (Array.isArray(play.midis)) return play.midis;
  return [];
}

export function isUnlocked(item, prog = getState().labProgress) {
  const deps = item.deps || [];
  if (!deps.length) return true;
  return deps.every(id => (prog?.[id]?.stage || 0) >= 2);
}

export function getStage(item, prog = getState().labProgress) {
  const rec = prog?.[item.id];
  if (rec && rec.stage >= 2) return rec.stage;
  return isUnlocked(item, prog) ? 1 : 0;
}

export function isLabDue(item, prog = getState().labProgress, now = Date.now()) {
  const rec = prog?.[item.id];
  if (!rec || rec.stage < 2 || rec.stage >= 5) return false;
  return (rec.nextReview || 0) <= now;
}

function formatTimeUntil(ms) {
  const mins = Math.max(1, Math.round(ms / 60000));
  if (mins < 60) return `${mins}m`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.round(hrs / 24)}d`;
}

function getSpelledNotes(item, rootMidi = 60) {
  if (item.chordId) return buildSpelledChord(rootMidi, item.chordId);
  if (item.intervalId) return buildSpelledInterval(rootMidi, item.intervalId);
  const shift = rootMidi - 60;
  return (item.notes || []).map(m => m + shift);
}

function advanceLab(item, now = Date.now()) {
  const state = getState();
  const prev = state.labProgress[item.id] || { stage: 1, streak: 0, nextReview: 0 };
  const canAdvance = prev.stage < 2 || (prev.nextReview || 0) <= now;
  const nextStage = canAdvance ? Math.min(5, Math.max(2, prev.stage + 1)) : prev.stage;

  state.labProgress[item.id] = {
    stage: nextStage,
    streak: (prev.streak || 0) + 1,
    nextReview: canAdvance ? now + (LAB_STAGES[nextStage]?.intervalMs || 0) : prev.nextReview
  };
  saveState({ silent: true });
  return { nextStage, advanced: canAdvance };
}

function buildProgOptions(target) {
  const pool = LAB_CURRICULUM.filter(i => i.type === 'progression' && i.id !== target.id);
  const distractors = [];
  const copy = [...pool];
  while (distractors.length < 3 && copy.length) {
    const idx = Math.floor(Math.random() * copy.length);
    distractors.push(copy.splice(idx, 1)[0]);
  }
  const opts = [target, ...distractors];
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}

export function renderLab() {
  const root = document.getElementById('view-lab');
  if (!root) return;
  const state = getState();
  const prog = state.labProgress || {};

  if (mode === 'lesson' && activeItem) {
    const item = activeItem;
    const spelled = getSpelledNotes(item, 60);
    const midis = spelled.map(n => (typeof n === 'object' ? n.midi : n));
    const preferFlats = spelledPrefersFlats(spelled);
    const rec = prog[item.id];
    const waitMs = rec && rec.stage >= 2 && rec.stage < 5 ? rec.nextReview - Date.now() : 0;
    const depsHtml = (item.deps || []).map(id => {
      const d = LAB_BY_ID.get(id);
      return d ? `<span class="lab-chip type-${d.type}"><strong>${esc(d.symbol)}</strong> ${esc(d.name)}</span>` : '';
    }).join('<span class="lab-plus">+</span>');

    root.innerHTML = `
      <div class="lab-session">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-lab-back">← Drills</button>
          <span class="pill-tag is-soft">Level ${item.level}</span>
        </div>

        <div class="lab-banner type-${item.type}">
          <span class="lab-banner-type">${item.type}</span>
          <div class="lab-banner-sym">${esc(item.symbol)}</div>
          <div class="lab-banner-name">${esc(item.name)}</div>
          <div class="lab-banner-formula">${esc(item.formula)}</div>
        </div>

        <div class="lab-card-body">
          ${depsHtml ? `<div class="lab-deps"><span class="lab-deps-label">Built from</span><div>${depsHtml}</div></div>` : ''}
          ${waitMs > 0 ? `<p class="lab-srs-note">Stage: <strong>${esc(LAB_STAGES[rec.stage].name)}</strong> · Next stage unlocks in ${formatTimeUntil(waitMs)} (practice anytime).</p>` : ''}
          <p class="lab-story">${esc(item.story)}</p>

          <div class="lab-audio-row">
            <button type="button" class="btn btn-secondary" id="btn-lab-play">♪ Hear ${esc(item.name)}</button>
            ${spelled.length && item.type !== 'progression' ? `<span class="lab-notes-label">${formatMidiList(spelled)}</span>` : ''}
          </div>

          ${item.type === 'progression' ? `
            <div class="lab-visuals">
              <div id="lab-piano-mount"></div>
            </div>
          ` : (spelled.length ? `
            <div class="lab-visuals">
              <div class="lab-staff">${renderStaffSVG(spelled, { stacked: item.type !== 'interval', width: 250, height: 108 })}</div>
              <div id="lab-piano-mount"></div>
            </div>
          ` : '')}

          <div class="lab-lesson-actions">
            <button type="button" class="btn btn-primary btn-cta-full" id="btn-lab-quiz">
              ${item.type === 'progression' ? 'Identify by Ear →' : 'Build on Piano →'}
            </button>
          </div>
        </div>
      </div>
    `;

    const playLessonWithVisual = () => {
      playItemAudio(item.play);
      const m = document.getElementById('lab-piano-mount');
      if (m && item.play) syncPianoPlayback(m, item.play);
    };

    root.querySelector('#btn-lab-back')?.addEventListener('click', () => { clearAllPianoPlayback(); mode = 'grid'; renderLab(); });
    root.querySelector('#btn-lab-play')?.addEventListener('click', playLessonWithVisual);
    root.querySelector('#btn-lab-quiz')?.addEventListener('click', () => {
      clearAllPianoPlayback();
      if (item.type === 'progression') {
        progOptions = buildProgOptions(item);
        progPicked = null;
        quizResult = null;
        mode = 'prog-quiz';
        renderLab();
        playItemAudio(item.play);
      } else {
        const stage = getStage(item, prog);
        quizRootMidi = stage >= 2 ? pickNoRepeat([60, 62, 64, 65, 67, 69], quizRootMidi) : 60;
        selectedKeys = new Set();
        quizResult = null;
        mode = 'quiz';
        renderLab();
        const targetMidis = getSpelledNotes(item, quizRootMidi).map(n => (typeof n === 'object' ? n.midi : n));
        playItemAudio({ kind: item.type === 'interval' ? 'interval' : 'chord', midis: targetMidis });
      }
    });

    const mount = root.querySelector('#lab-piano-mount');
    const frameNotes = item.type === 'progression' ? getPlayMidis(item.play) : midis;
    if (mount && frameNotes.length) {
      const frame = computeWhiteKeyFrame(frameNotes);
      const octaves = Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12));
      renderPiano(mount, {
        startMidi: frame.startMidi,
        endMidi: frame.endMidi,
        octaves,
        highlights: item.type === 'progression' ? [] : midis,
        rootMidi: item.type === 'progression' ? null : midis[0],
        preferFlats: Boolean(preferFlats || item.preferFlats)
      });
    }
    return;
  }

  if (mode === 'prog-quiz' && activeItem) {
    const item = activeItem;
    root.innerHTML = `
      <div class="lab-session">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-lab-back">← Lesson</button>
          <span class="pill-tag is-soft">Ear Check</span>
        </div>

        <div class="lab-banner type-progression is-compact">
          <div class="lab-banner-sym">?</div>
          <div class="lab-banner-name">Identify the progression by ear</div>
        </div>

        <div class="lab-card-body">
          <div class="lab-audio-row">
            <button type="button" class="btn btn-secondary" id="btn-lab-hear">♪ Play target progression</button>
          </div>

          <div class="ear-options-grid">
            ${progOptions.map(opt => {
              let cls = '';
              if (progPicked !== null) {
                if (opt.id === item.id) cls = 'is-correct';
                else if (opt.id === progPicked) cls = 'is-wrong';
              }
              return `<button type="button" class="ear-opt-btn ${cls}" data-prog-opt="${esc(opt.id)}" ${progPicked !== null ? 'disabled' : ''}><strong>${esc(opt.symbol)}</strong> · ${esc(opt.name)}</button>`;
            }).join('')}
          </div>

          ${quizResult ? `
            <div class="feedback-bar is-${quizResult}">
              ${quizResult === 'correct' ? `Spot on! ${esc(item.symbol)} (${esc(item.formula)})` : `Not quite — listen again and try ${esc(item.symbol)}.`}
            </div>
          ` : ''}

          ${progPicked !== null ? `
            <div class="ear-reveal-piano" id="lab-prog-reveal-piano"></div>
            <div class="lab-quiz-actions">
              <button type="button" class="btn btn-primary" id="btn-lab-prog-done">
                ${quizResult === 'correct' ? 'Back to Drills →' : 'Try again'}
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    root.querySelector('#btn-lab-back')?.addEventListener('click', () => { clearAllPianoPlayback(); mode = 'lesson'; renderLab(); });
    root.querySelector('#btn-lab-hear')?.addEventListener('click', () => {
      playItemAudio(item.play);
      const revMount = document.getElementById('lab-prog-reveal-piano');
      if (progPicked !== null && revMount) syncPianoPlayback(revMount, item.play);
    });
    root.querySelector('#btn-lab-prog-done')?.addEventListener('click', () => {
      clearAllPianoPlayback();
      if (quizResult === 'correct') {
        mode = 'grid';
        renderLab();
      } else {
        progPicked = null;
        quizResult = null;
        renderLab();
        playItemAudio(item.play);
      }
    });
    root.querySelectorAll('[data-prog-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pickedId = btn.getAttribute('data-prog-opt');
        progPicked = pickedId;
        if (pickedId === item.id) {
          quizResult = 'correct';
          const { nextStage, advanced } = advanceLab(item);
          showToast(advanced ? `${item.symbol} → ${LAB_STAGES[nextStage].name}!` : 'Practice complete!', 'success');
        } else {
          quizResult = 'wrong';
        }
        renderLab();
        const revMount = document.getElementById('lab-prog-reveal-piano');
        if (revMount) {
          playItemAudio(item.play);
          syncPianoPlayback(revMount, item.play);
        }
      });
    });
    if (progPicked !== null) {
      const revMount = root.querySelector('#lab-prog-reveal-piano');
      const frameNotes = getPlayMidis(item.play);
      if (revMount && frameNotes.length) {
        const frame = computeWhiteKeyFrame(frameNotes);
        const octaves = Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12));
        renderPiano(revMount, {
          startMidi: frame.startMidi,
          endMidi: frame.endMidi,
          octaves,
          highlights: [],
          preferFlats: Boolean(item.preferFlats)
        });
      }
    }
    return;
  }

  if (mode === 'quiz' && activeItem) {
    const item = activeItem;
    const spelledTarget = getSpelledNotes(item, quizRootMidi);
    const targetMidis = spelledTarget.map(n => (typeof n === 'object' ? n.midi : n));
    const preferFlats = spelledPrefersFlats(spelledTarget);
    const rootName = canonicalNoteName(quizRootMidi);
    const picked = [...selectedKeys].sort((a, b) => a - b);

    root.innerHTML = `
      <div class="lab-session">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-lab-back">← Lesson</button>
          <span class="pill-tag is-soft">Build on ${esc(rootName)}</span>
        </div>

        <div class="lab-banner type-${item.type} is-compact">
          <div class="lab-banner-sym">${esc(item.symbol)}</div>
          <div class="lab-banner-name">${esc(item.name)} · ${esc(item.formula)}</div>
        </div>

        <div class="lab-card-body">
          <p class="lab-story">Tap the <strong>${targetMidis.length}</strong> notes of <strong>${esc(item.name)}</strong> starting on root <strong>${esc(rootName)}</strong>.</p>

          <div id="lab-quiz-piano"></div>

          <div class="lab-selected-row">
            <span>Selected: <strong>${picked.length ? formatMidiList(picked, preferFlats) : 'none yet'}</strong></span>
            <button type="button" class="btn-text" id="btn-lab-clear">Clear</button>
          </div>

          ${quizResult ? `
            <div class="feedback-bar is-${quizResult}">
              ${quizResult === 'correct' ? `Spot on! ${formatMidiList(spelledTarget)}` : `Not quite. Target: ${formatMidiList(spelledTarget)}.`}
            </div>
          ` : ''}

          <div class="lab-quiz-actions">
            <button type="button" class="btn btn-secondary" id="btn-lab-hear">♪ Hear target</button>
            <button type="button" class="btn btn-primary" id="btn-lab-check">
              ${quizResult === 'correct' ? 'Back to Drills →' : 'Check notes'}
            </button>
          </div>
        </div>
      </div>
    `;

    const targetPlay = { kind: item.type === 'interval' ? 'interval' : 'chord', midis: targetMidis };
    const playTarget = () => {
      playItemAudio(targetPlay);
      if (quizResult === 'correct') {
        const qMount = document.getElementById('lab-quiz-piano');
        if (qMount) syncPianoPlayback(qMount, targetPlay);
      }
    };
    root.querySelector('#btn-lab-back')?.addEventListener('click', () => { clearAllPianoPlayback(); mode = 'lesson'; renderLab(); });
    root.querySelector('#btn-lab-hear')?.addEventListener('click', playTarget);
    root.querySelector('#btn-lab-clear')?.addEventListener('click', () => { selectedKeys.clear(); quizResult = null; renderLab(); });
    root.querySelector('#btn-lab-check')?.addEventListener('click', () => {
      if (quizResult === 'correct') {
        clearAllPianoPlayback();
        mode = 'grid';
        renderLab();
        return;
      }
      if (samePitchClassSet([...selectedKeys], targetMidis)) {
        quizResult = 'correct';
        const { nextStage, advanced } = advanceLab(item);
        showToast(advanced ? `${item.symbol} → ${LAB_STAGES[nextStage].name}!` : 'Practice complete!', 'success');
        renderLab();
        playItemAudio(targetPlay);
        const qMount = document.getElementById('lab-quiz-piano');
        if (qMount) syncPianoPlayback(qMount, targetPlay);
      } else {
        quizResult = 'wrong';
        renderLab();
      }
    });

    const mount = root.querySelector('#lab-quiz-piano');
    if (mount) {
      const octaves = Math.max(...targetMidis) < 72 ? 1 : 2;
      renderPiano(mount, {
        startMidi: 60,
        octaves,
        interactive: true,
        selected: selectedKeys,
        rootMidi: quizRootMidi,
        preferFlats,
        onKeyPress: () => {
          const row = root.querySelector('.lab-selected-row strong');
          const arr = [...selectedKeys].sort((a, b) => a - b);
          if (row) row.textContent = arr.length ? formatMidiList(arr, preferFlats) : 'none yet';
        }
      });
    }
    return;
  }

  const groups = [
    { type: 'interval',    title: 'Intervals',      sub: 'Learn these first — building blocks of all chords' },
    { type: 'chord',       title: 'Triads',         sub: 'Unlocked by combining learned intervals' },
    { type: 'seventh',     title: '7ths & Color',   sub: 'Rich 4-note textures unlocked by triads & intervals' },
    { type: 'progression', title: 'Progressions',   sub: 'Modern harmonic journeys anchored on C' }
  ];

  const learnedCount = LAB_CURRICULUM.filter(i => getStage(i, prog) >= 2).length;
  const dueItems = LAB_CURRICULUM.filter(i => isLabDue(i, prog));

  const LOCK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Drills</h2>
        <p>Master intervals to unlock chords, color voicings, and modern progressions. Stage 2+ reviews transpose to new roots.</p>
      </div>
      <div class="lab-head-pills">
        ${dueItems.length ? `<span class="pill-tag is-warm">${dueItems.length} due</span>` : ''}
        <span class="pill-tag">${learnedCount} / ${LAB_CURRICULUM.length} learned</span>
      </div>
    </div>

    ${groups.map(g => {
      const items = LAB_CURRICULUM.filter(i => i.type === g.type);
      const gridCls = g.type === 'interval' ? 'is-4col' : (items.length === 5 ? 'is-5col' : '');
      return `
        <section class="lab-group">
          <div class="lab-group-head">
            <span class="type-dot type-${g.type}"></span>
            <h3>${g.title}</h3>
            <span>${g.sub}</span>
          </div>
          <div class="lab-grid ${gridCls}">
            ${items.map(item => {
              const st = getStage(item, prog);
              const locked = st === 0;
              const due = isLabDue(item, prog);
              const missingDeps = locked
                ? (item.deps || []).filter(id => (prog[id]?.stage || 0) < 2).map(id => LAB_BY_ID.get(id)?.symbol).filter(Boolean).join(' + ')
                : '';
              const badgeHtml = due
                ? '<span class="lab-tile-badge is-due">Due</span>'
                : (locked
                  ? `<span class="lab-tile-badge is-lock-icon">${LOCK_SVG}</span>`
                  : (st >= 2 ? `<span class="lab-tile-badge">${esc(LAB_STAGES[st].short)}</span>` : ''));
              return `
                <button type="button" class="lab-tile type-${item.type} ${locked ? 'is-locked' : (st >= 2 ? 'is-learned' : 'is-ready')} ${due ? 'is-due' : ''}" data-lab-id="${esc(item.id)}" ${locked ? `title="Master ${esc(missingDeps)} to unlock"` : ''}>
                  ${badgeHtml}
                  <span class="lab-tile-sym">${esc(item.symbol)}</span>
                  <span class="lab-tile-name">${esc(item.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('')}
  `;

  root.querySelectorAll('[data-lab-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = LAB_BY_ID.get(btn.getAttribute('data-lab-id'));
      if (!item) return;
      if (!isUnlocked(item, prog)) {
        const missing = (item.deps || [])
          .filter(id => (prog[id]?.stage || 0) < 2)
          .map(id => LAB_BY_ID.get(id)?.name)
          .filter(Boolean)
          .join(', ');
        showToast(`Learn first: ${missing}`, 'info');
        return;
      }
      activeItem = item;
      mode = 'lesson';
      renderLab();
      playItemAudio(item.play);
      const lessonMount = document.getElementById('lab-piano-mount');
      if (lessonMount && item.play) syncPianoPlayback(lessonMount, item.play);
    });
  });
}
