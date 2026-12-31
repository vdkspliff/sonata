/**
 * Sonata — Ear Training Studio (6 Modes, Tiered Difficulty, A/B Replay)
 */

import {
  INTERVALS, CHORD_TYPES, SCALES, SCALE_DEGREES,
  buildInterval, buildChord, buildScale, canonicalNoteName, transposeMidis
} from './theory.js';
import { playInterval, playChord, playScale, playProgression, playScaleDegree, playRhythm, playClick, playNote, stopAllAudio } from './audio.js';
import { renderPiano, computeWhiteKeyFrame, syncPianoPlayback, clearAllPianoPlayback } from './piano.js';
import { getState, saveState, showToast } from './store.js';
import { XP_REWARDS } from './xp.js';
import { pickNoRepeat } from './utils.js';

let category = 'intervals';
let tier = 1; // Default to Starter (friendly symmetrical 2x2 / 3x2 grid)
let intervalDir = 'asc'; // 'asc' | 'desc' | 'harm'
let allKeys = false;
let question = null;
let lastQuestionId = undefined;
let lastRootMidi = 60;
let answered = null;
let options = [];

let tapTimes = [];
let tapBpm = null;

const PROGRESSIONS = [
  { id: '1451',      tier: 1, name: 'I – IV – V – I',  hint: 'Classic home → away → tension → home', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] },
  { id: '1564',      tier: 1, name: 'I – V – vi – IV', hint: 'Four-chord pop anthem progression',    chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] },
  { id: 'plagal',    tier: 1, name: 'IV – I (Plagal)', hint: 'Warm “Amen” cadence without tritone',  chords: [[53, 57, 60], [60, 64, 67]] },
  { id: '251',       tier: 2, name: 'ii – V – I',      hint: 'Smooth jazz turnaround (Dm7→G7→Cmaj7)',chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] },
  { id: 'deceptive', tier: 2, name: 'V – vi (Deceptive)', hint: 'Surprise bittersweet detour from I', chords: [[55, 59, 62, 65], [57, 60, 64]] },
  { id: 'epic',      tier: 3, name: '♭VI – ♭VII – I',  hint: 'Heroic borrowed major cadence',        chords: [[56, 60, 63], [58, 62, 65], [60, 64, 67]] }
];

// 3 = downbeat, 2 = secondary accent, 1 = subdivision (2 full bars each)
const METERS = [
  { id: '4/4', tier: 1, name: '4/4 (Common)',    hint: 'ONE–two–three–four',            pattern: [3, 1, 2, 1, 3, 1, 2, 1],             bpm: 108, subdivision: 1 },
  { id: '3/4', tier: 1, name: '3/4 (Waltz)',     hint: 'ONE–two–three swaying feel',    pattern: [3, 1, 1, 3, 1, 1],                   bpm: 112, subdivision: 1 },
  { id: '6/8', tier: 2, name: '6/8 (Compound)',  hint: 'ONE-two-three, FOUR-two-three', pattern: [3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1], bpm: 108, subdivision: 2 },
  { id: '5/4', tier: 3, name: '5/4 (3 + 2)',     hint: 'Take Five asymmetric groove',   pattern: [3, 1, 1, 2, 1, 3, 1, 1, 2, 1],       bpm: 118, subdivision: 1 },
  { id: '7/8', tier: 3, name: '7/8 (2 + 2 + 3)', hint: 'Driving odd-meter grouping',    pattern: [3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1], bpm: 128, subdivision: 2 }
];

const CAT_LABELS = [
  ['intervals', 'Intervals'],
  ['degrees', 'Degrees'],
  ['chords', 'Chords'],
  ['scales', 'Scales'],
  ['progressions', 'Harmony'],
  ['rhythm', 'Rhythm']
];

const TIER_LABELS = [[1, 'Starter'], [2, 'Core'], [3, 'All']];
const DIR_LABELS = { asc: 'Ascending', desc: 'Descending', harm: 'Harmonic' };

function getRootMidi() {
  if (!allKeys) return 60;
  lastRootMidi = pickNoRepeat([55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66], lastRootMidi);
  return lastRootMidi;
}

function getPlayMidis(play) {
  if (!play) return [];
  if (play.kind === 'progression' && Array.isArray(play.chords)) return [...new Set(play.chords.flat())];
  if (play.kind === 'degree') return [play.rootMidi - 12, play.rootMidi, play.rootMidi + 7, play.rootMidi + play.semitones];
  if (Array.isArray(play.midis)) return play.midis;
  return [];
}

function renderAndSyncReveal(mount, play, { rootMidi = null, staticHighlights = true } = {}) {
  if (!mount || !play) return;
  const allMidis = getPlayMidis(play);
  if (!allMidis.length) return;
  const frame = computeWhiteKeyFrame(allMidis);
  const octaves = Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12));
  renderPiano(mount, {
    startMidi: frame.startMidi,
    endMidi: frame.endMidi,
    octaves,
    highlights: staticHighlights && play.kind !== 'progression' && play.kind !== 'degree' ? allMidis : [],
    rootMidi: play.kind === 'progression' ? null : rootMidi
  });
  syncPianoPlayback(mount, play);
}

function nextQuestion() {
  stopAllAudio();
  clearAllPianoPlayback();
  const rootMidi = getRootMidi();

  if (category === 'intervals') {
    const pool = INTERVALS.filter(i => i.tier <= tier);
    const target = pickNoRepeat(pool, lastQuestionId, x => x.id);
    const midis = buildInterval(rootMidi, target.id);
    options = pool.map(i => {
      const m = buildInterval(rootMidi, i.id);
      return {
        id: i.id,
        name: i.name,
        revealPlay: { kind: 'interval', midis: m, melodic: intervalDir !== 'harm', descending: intervalDir === 'desc', gap: 0.55 },
        play: () => playInterval(m, { melodic: intervalDir !== 'harm', descending: intervalDir === 'desc' })
      };
    });
    question = {
      id: target.id,
      label: target.name,
      hint: `${target.feel} · ${target.song}`,
      rootMidi,
      revealMidis: midis,
      revealPlay: { kind: 'interval', midis, melodic: intervalDir !== 'harm', descending: intervalDir === 'desc', gap: 0.55 },
      play: () => playInterval(midis, { melodic: intervalDir !== 'harm', descending: intervalDir === 'desc' })
    };
  } else if (category === 'degrees') {
    const pool = SCALE_DEGREES.filter(d => d.tier <= tier);
    const target = pickNoRepeat(pool, lastQuestionId, x => x.id);
    options = pool.map(d => ({
      id: d.id,
      name: d.label,
      revealPlay: { kind: 'degree', rootMidi, semitones: d.semitones },
      play: () => playScaleDegree(rootMidi, d.semitones)
    }));
    question = {
      id: target.id,
      label: `${target.label} in ${canonicalNoteName(rootMidi)}`,
      hint: target.feel,
      rootMidi,
      revealMidis: [rootMidi, rootMidi + target.semitones],
      revealPlay: { kind: 'degree', rootMidi, semitones: target.semitones },
      play: () => playScaleDegree(rootMidi, target.semitones)
    };
  } else if (category === 'chords') {
    const allowed = ['maj', 'min', 'dim', 'aug', 'sus2', 'sus4', 'add9', 'maj7', 'min7', '7', 'm7b5', 'dim7'];
    const pool = CHORD_TYPES.filter(c => allowed.includes(c.id) && c.tier <= tier);
    const target = pickNoRepeat(pool, lastQuestionId, x => x.id);
    const midis = buildChord(rootMidi, target.id);
    options = pool.map(c => {
      const m = buildChord(rootMidi, c.id);
      return {
        id: c.id,
        name: c.name,
        revealPlay: { kind: 'chord', midis: m },
        play: () => playChord(m)
      };
    });
    question = {
      id: target.id,
      label: `${canonicalNoteName(rootMidi)} ${target.name}`,
      hint: target.feel,
      rootMidi,
      revealMidis: midis,
      revealPlay: { kind: 'chord', midis },
      play: () => playChord(midis)
    };
  } else if (category === 'scales') {
    const allowed = ['major', 'minor', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'harmonic', 'melodic'];
    const pool = SCALES.filter(s => allowed.includes(s.id) && s.tier <= tier);
    const target = pickNoRepeat(pool, lastQuestionId, x => x.id);
    const midis = buildScale(rootMidi, target.id);
    options = pool.map(s => {
      const m = buildScale(rootMidi, s.id);
      return {
        id: s.id,
        name: s.name.replace(' Mode', ''),
        revealPlay: { kind: 'scale', midis: m, step: 0.2 },
        play: () => playScale(m, { step: 0.2 })
      };
    });
    question = {
      id: target.id,
      label: `${canonicalNoteName(rootMidi)} ${target.name}`,
      hint: target.feel,
      rootMidi,
      revealMidis: midis,
      revealPlay: { kind: 'scale', midis, step: 0.2 },
      play: () => playScale(midis, { step: 0.2 })
    };
  } else if (category === 'progressions') {
    const shift = rootMidi - 60;
    const pool = PROGRESSIONS.filter(p => p.tier <= tier);
    const target = pickNoRepeat(pool, lastQuestionId, x => x.id);
    const chords = target.chords.map(c => transposeMidis(c, shift));
    options = pool.map(p => {
      const ch = p.chords.map(c => transposeMidis(c, shift));
      return {
        id: p.id,
        name: p.name,
        revealPlay: { kind: 'progression', chords: ch, beat: 0.78 },
        play: () => playProgression(ch, { beat: 0.78 })
      };
    });
    question = {
      id: target.id,
      label: `${target.name} (in ${canonicalNoteName(rootMidi)})`,
      hint: target.hint,
      rootMidi,
      revealMidis: [...new Set(chords.flat())],
      revealPlay: { kind: 'progression', chords, beat: 0.78 },
      play: () => playProgression(chords, { beat: 0.78 })
    };
  } else {
    const pool = METERS.filter(m => m.tier <= tier);
    const target = pickNoRepeat(pool, lastQuestionId, x => x.id);
    options = pool.map(m => ({
      id: m.id,
      name: m.name,
      play: () => playRhythm(m.pattern, { bpm: m.bpm, subdivision: m.subdivision })
    }));
    question = {
      id: target.id,
      label: target.name,
      hint: target.hint,
      rootMidi: null,
      play: () => playRhythm(target.pattern, { bpm: target.bpm, subdivision: target.subdivision })
    };
  }

  lastQuestionId = question.id;
  answered = null;
}

export function renderEar() {
  const root = document.getElementById('view-ear');
  if (!root) return;
  if (!question) nextQuestion();

  const stats = getState().earStats || { correct: 0, total: 0, streak: 0, bestStreak: 0, byMode: {} };
  const modeStats = stats.byMode?.[category] || { correct: 0, total: 0 };
  const modeAcc = modeStats.total ? `${Math.round((modeStats.correct / modeStats.total) * 100)}%` : '—';
  const playWord = category === 'degrees' ? 'degree + drone'
    : (category === 'rhythm' ? 'groove'
      : (category === 'progressions' ? 'progression' : category.slice(0, -1)));

  const wrongOpt = answered && answered !== question.id ? options.find(o => o.id === answered) : null;

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Ear Training</h2>
        <p>Train your ear to recognize intervals, chords, and grooves. Every right answer earns +${XP_REWARDS.EAR_CORRECT} XP.</p>
      </div>
    </div>

    <div class="ear-stats-strip">
      <div class="stat-pill"><strong>${modeAcc}</strong> ${CAT_LABELS.find(([k]) => k === category)?.[1]} acc</div>
      <div class="stat-pill"><strong>${stats.streak}</strong> Streak</div>
      <div class="stat-pill"><strong>${stats.correct}</strong> Total Right</div>
    </div>

    <div class="ear-modes-scroll" role="tablist">
      <div class="segmented-bar is-ear-modes">
        ${CAT_LABELS.map(([id, label]) => `<button type="button" class="seg-btn ${category === id ? 'active' : ''}" data-ear-cat="${id}">${label}</button>`).join('')}
      </div>
    </div>

    <div class="ear-controls-row">
      <div class="segmented-bar is-compact is-tier-bar">
        ${TIER_LABELS.map(([val, label]) => `<button type="button" class="seg-btn ${tier === val ? 'active' : ''}" data-ear-tier="${val}">${label}</button>`).join('')}
      </div>
      ${category !== 'rhythm' ? `
        <button type="button" class="pill-toggle ${allKeys ? 'is-on' : ''}" id="btn-ear-keys">
          ${allKeys ? 'Key: All 12 Keys' : 'Key: C Anchor'}
        </button>
      ` : ''}
      ${category === 'intervals' ? `
        <button type="button" class="pill-toggle ${intervalDir !== 'asc' ? 'is-on' : ''}" id="btn-ear-dir">
          ${DIR_LABELS[intervalDir]}
        </button>
      ` : ''}
    </div>

    <article class="ear-card">
      <div class="ear-play-row">
        <button type="button" class="ear-play-btn" id="btn-ear-play">
          <span class="ear-play-icon">♪</span>
          <span>Play ${playWord}</span>
          <kbd class="kbd-hint-light">Space</kbd>
        </button>
        ${question.rootMidi !== null ? `
          <button type="button" class="btn btn-secondary" id="btn-ear-root" title="Play anchor root (R)">
            <span>♪ Root (${canonicalNoteName(question.rootMidi)})</span>
            <kbd class="kbd-hint-subtle">R</kbd>
          </button>
        ` : ''}
      </div>
      <p class="ear-prompt">
        ${category === 'degrees'
          ? `Listen to the home tone (${canonicalNoteName(question.rootMidi)}) and feel which scale degree pulls against it.`
          : `Listen carefully and choose what you heard (keys 1–${Math.min(9, options.length)} to answer).`}
      </p>

      <div class="ear-options-grid ${options.length >= 10 ? 'is-dense' : ''}">
        ${options.map((opt, idx) => {
          let cls = '';
          if (answered) {
            if (opt.id === question.id) cls = 'is-correct';
            else if (opt.id === answered) cls = 'is-wrong';
          }
          const keyBadge = idx < 9 ? `<kbd class="opt-kbd">${idx + 1}</kbd>` : '';
          return `<button type="button" class="ear-opt-btn ${cls}" data-ear-opt="${opt.id}" ${answered ? 'disabled' : ''}>${keyBadge}<span>${opt.name}</span></button>`;
        }).join('')}
      </div>

      ${answered ? `
        <div class="feedback-bar is-${answered === question.id ? 'correct' : 'wrong'}">
          <span>${answered === question.id ? `Correct — ${question.label}` : `That was ${question.label}`} <small>· ${question.hint}</small></span>
          <div class="feedback-actions">
            ${wrongOpt ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-ear-compare">♪ Hear ${wrongOpt.name}</button>` : ''}
            <button type="button" class="btn btn-primary btn-sm" id="btn-ear-next">Next →</button>
          </div>
        </div>
        ${question.revealMidis?.length ? `<div class="ear-reveal-piano" id="ear-reveal-mount"></div>` : ''}
      ` : ''}

      ${category === 'rhythm' ? `
        <div class="tap-pad-wrap">
          <div class="tap-pad-meta">
            <strong>Tap the pulse</strong>
            <span id="tap-bpm-label">${tapBpm ? `${tapBpm} BPM` : 'Tap 3+ times to measure tempo'}</span>
          </div>
          <button type="button" class="tap-pad-btn" id="btn-tap-pad">TAP BEAT</button>
        </div>
      ` : ''}
    </article>
  `;

  root.querySelectorAll('[data-ear-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      category = btn.getAttribute('data-ear-cat');
      lastQuestionId = undefined;
      tapTimes = [];
      tapBpm = null;
      nextQuestion();
      renderEar();
      question.play();
    });
  });

  root.querySelectorAll('[data-ear-tier]').forEach(btn => {
    btn.addEventListener('click', () => {
      tier = Number(btn.getAttribute('data-ear-tier'));
      nextQuestion();
      renderEar();
      question.play();
    });
  });

  root.querySelector('#btn-ear-keys')?.addEventListener('click', () => {
    allKeys = !allKeys;
    nextQuestion();
    renderEar();
    question.play();
  });

  root.querySelector('#btn-ear-dir')?.addEventListener('click', () => {
    const order = ['asc', 'desc', 'harm'];
    intervalDir = order[(order.indexOf(intervalDir) + 1) % order.length];
    if (question?.revealPlay?.kind === 'interval') {
      question.revealPlay.melodic = intervalDir !== 'harm';
      question.revealPlay.descending = intervalDir === 'desc';
    }
    options.forEach(o => {
      if (o.revealPlay?.kind === 'interval') {
        o.revealPlay.melodic = intervalDir !== 'harm';
        o.revealPlay.descending = intervalDir === 'desc';
      }
    });
    renderEar();
    question?.play();
    if (answered && question?.revealPlay) {
      const m = document.getElementById('ear-reveal-mount');
      if (m) renderAndSyncReveal(m, question.revealPlay, { rootMidi: question.rootMidi });
    }
  });

  root.querySelector('#btn-ear-play')?.addEventListener('click', () => {
    stopAllAudio();
    clearAllPianoPlayback();
    question?.play();
    if (answered && question?.revealPlay) {
      const m = document.getElementById('ear-reveal-mount');
      if (m) renderAndSyncReveal(m, question.revealPlay, { rootMidi: question.rootMidi });
    }
  });
  root.querySelector('#btn-ear-root')?.addEventListener('click', () => {
    if (question?.rootMidi !== null && question?.rootMidi !== undefined) {
      stopAllAudio();
      clearAllPianoPlayback();
      playNote(question.rootMidi, { duration: 0.9, velocity: 0.8 });
    }
  });
  root.querySelector('#btn-ear-compare')?.addEventListener('click', () => {
    stopAllAudio();
    clearAllPianoPlayback();
    wrongOpt?.play();
    if (wrongOpt?.revealPlay) {
      const m = document.getElementById('ear-reveal-mount');
      if (m) renderAndSyncReveal(m, wrongOpt.revealPlay, { rootMidi: question.rootMidi });
    }
  });
  root.querySelector('#btn-ear-next')?.addEventListener('click', () => {
    nextQuestion();
    renderEar();
    question.play();
  });

  if (answered && question?.revealPlay) {
    const mount = root.querySelector('#ear-reveal-mount');
    if (mount) {
      const allMidis = getPlayMidis(question.revealPlay);
      const frame = computeWhiteKeyFrame(allMidis);
      const octaves = Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12));
      renderPiano(mount, {
        startMidi: frame.startMidi,
        endMidi: frame.endMidi,
        octaves,
        highlights: question.revealPlay.kind === 'progression' || question.revealPlay.kind === 'degree' ? [] : allMidis,
        rootMidi: question.revealPlay.kind === 'progression' ? null : question.rootMidi
      });
    }
  }

  root.querySelector('#btn-tap-pad')?.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    playClick({ accent: tapTimes.length % 4 === 0 ? 3 : 1, volume: 0.55 });
    const now = performance.now();
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2200) tapTimes = [];
    tapTimes.push(now);
    if (tapTimes.length > 8) tapTimes.shift();
    if (tapTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < tapTimes.length; i++) sum += tapTimes[i] - tapTimes[i - 1];
      tapBpm = Math.round(60000 / Math.max(150, sum / (tapTimes.length - 1)));
      const lbl = root.querySelector('#tap-bpm-label');
      if (lbl) lbl.textContent = `${tapBpm} BPM`;
    }
    const pad = root.querySelector('#btn-tap-pad');
    pad?.classList.add('is-hit');
    setTimeout(() => pad?.classList.remove('is-hit'), 110);
  });

  root.querySelectorAll('[data-ear-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const choice = btn.getAttribute('data-ear-opt');
      answered = choice;
      const st = getState();
      st.earStats = st.earStats || { correct: 0, total: 0, streak: 0, bestStreak: 0, byMode: {} };
      st.earStats.byMode = st.earStats.byMode || {};
      st.earStats.byMode[category] = st.earStats.byMode[category] || { correct: 0, total: 0 };

      st.earStats.total++;
      st.earStats.byMode[category].total++;
      if (choice === question.id) {
        st.earStats.correct++;
        st.earStats.byMode[category].correct++;
        st.earStats.streak++;
        st.earStats.bestStreak = Math.max(st.earStats.bestStreak || 0, st.earStats.streak);
        showToast(`+${XP_REWARDS.EAR_CORRECT} XP · Nice ear!`, 'success');
      } else {
        st.earStats.streak = 0;
      }
      saveState({ silent: true });
      renderEar();
      if (question?.revealPlay) {
        const m = document.getElementById('ear-reveal-mount');
        if (m) {
          question.play();
          syncPianoPlayback(m, question.revealPlay);
        }
      }
    });
  });
}

export function handleEarKeydown(e) {
  if (!question) return;
  if (e.code === 'Space') {
    e.preventDefault();
    stopAllAudio();
    clearAllPianoPlayback();
    question.play();
    if (answered && question.revealPlay) {
      const m = document.getElementById('ear-reveal-mount');
      if (m) renderAndSyncReveal(m, question.revealPlay, { rootMidi: question.rootMidi });
    }
    return;
  }
  if ((e.key === 'r' || e.key === 'R') && question.rootMidi !== null && question.rootMidi !== undefined) {
    e.preventDefault();
    stopAllAudio();
    playNote(question.rootMidi, { duration: 0.9, velocity: 0.8 });
    return;
  }
  if (!answered && /^[1-9]$/.test(e.key)) {
    const idx = Number(e.key) - 1;
    const opt = options[idx];
    if (opt) {
      e.preventDefault();
      document.querySelector(`[data-ear-opt="${opt.id}"]`)?.click();
    }
    return;
  }
  if (answered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
    e.preventDefault();
    nextQuestion();
    renderEar();
    question.play();
  }
}
