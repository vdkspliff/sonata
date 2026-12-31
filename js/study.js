/**
 * Sonata — Today Hub & FSRS Flashcard Study Session
 * - True non-mutating Practice Mode
 * - Prevents answer-leaking staff on chord-spelling card fronts
 * - Desktop keyboard shortcuts: Space/Enter (flip), 1-4 (grade), R (replay)
 */

import { getState, saveState, getTodayKey, recordReviewCount, calculateStreak, showToast, isCardUnlocked } from './store.js';
import { isCardDue, isCardNew, scheduleCard, formatIntervalLabel } from './fsrs.js';
import { playItemAudio, stopAllAudio } from './audio.js';
import { renderStaffSVG } from './staff.js';
import { renderPiano, computeWhiteKeyFrame, syncPianoPlayback, clearAllPianoPlayback } from './piano.js';
import { ROADMAP_LEVEL_XP } from './data.js';
import { getNextUnfinishedTopic } from './roadmap.js';
import { esc } from './utils.js';

let studying = false;
let practiceMode = false;
let practiceCommitToReview = false;
let sessionCards = [];
let idx = 0;
let flipped = false;
let selectedDeck = 'all';

function lastSeenTimestamp(card, lastPracticed = {}) {
  return Math.max(lastPracticed[card.id] || 0, card.stats?.lastReview || 0);
}

/**
 * Builds an ordered study queue:
 * - Due/review sessions: most overdue cards first, then least-recently-seen new cards.
 * - Practice sessions: least-recently-practiced/reviewed cards first so sessions rotate cleanly.
 * - `limit <= 0` runs the full set with no cap.
 */
export function buildStudyQueue(pool = [], { practice = false, limit = 0, lastPracticed = {} } = {}) {
  const ordered = [...pool].sort((a, b) => {
    if (practice) {
      return lastSeenTimestamp(a, lastPracticed) - lastSeenTimestamp(b, lastPracticed);
    }
    const aNew = isCardNew(a);
    const bNew = isCardNew(b);
    if (aNew !== bNew) return aNew ? 1 : -1;
    if (!aNew && !bNew) {
      const diff = (a.stats?.nextReview || 0) - (b.stats?.nextReview || 0);
      if (diff !== 0) return diff;
    }
    return lastSeenTimestamp(a, lastPracticed) - lastSeenTimestamp(b, lastPracticed);
  });
  const cap = Number(limit) > 0 ? Math.floor(Number(limit)) : 0;
  return cap > 0 ? ordered.slice(0, cap) : ordered;
}

function getScopedCards() {
  const st = getState();
  const unlocked = (st.cards || []).filter(c => isCardUnlocked(c, st));
  return selectedDeck === 'all' ? unlocked : unlocked.filter(c => c.deck === selectedDeck);
}

export function startStudy(practice = false) {
  const st = getState();
  const scoped = getScopedCards();
  const due = scoped.filter(c => isCardDue(c));
  const pool = practice ? scoped : due;
  if (!pool.length) {
    showToast('No cards due right now!', 'info');
    return;
  }
  practiceMode = practice;
  practiceCommitToReview = false;
  sessionCards = buildStudyQueue(pool, {
    practice,
    limit: st.sessionLimit || 0,
    lastPracticed: st.lastPracticed || {}
  });
  idx = 0;
  flipped = false;
  studying = true;
  renderToday();
}

function getPlayMidis(play) {
  if (!play) return [];
  if (play.kind === 'progression' && Array.isArray(play.chords)) return [...new Set(play.chords.flat())];
  if (Array.isArray(play.midis)) return play.midis;
  return [];
}

function isPianoPlayable(play) {
  if (!play) return false;
  return ['chord', 'interval', 'scale', 'progression'].includes(play.kind) && getPlayMidis(play).length > 0;
}

function replayCardVisual(card) {
  if (!flipped || !card?.play || !isPianoPlayable(card.play)) return;
  const mount = document.getElementById('study-piano-mount');
  if (mount) syncPianoPlayback(mount, card.play);
}

export function exitStudy() {
  stopAllAudio();
  clearAllPianoPlayback();
  studying = false;
  practiceMode = false;
  practiceCommitToReview = false;
  sessionCards = [];
  idx = 0;
  flipped = false;
  renderToday();
}

function gradeCurrentCard(rating) {
  clearAllPianoPlayback();
  const card = sessionCards[idx];
  if (!card) return;
  const st = getState();
  const now = Date.now();
  if (!st.lastPracticed) st.lastPracticed = {};
  st.lastPracticed[card.id] = now;

  const shouldSchedule = !practiceMode || practiceCommitToReview;
  if (shouldSchedule) {
    card.stats = scheduleCard(card, rating, now, { fuzz: true });
    recordReviewCount();
    saveState();
  } else {
    saveState({ silent: true });
  }

  if (rating === 1) sessionCards.push(card);
  idx++;
  flipped = false;

  if (idx >= sessionCards.length) {
    showToast(shouldSchedule ? 'Session complete! +XP earned' : 'Practice complete! Next session rotates to other cards', 'success');
    exitStudy();
  } else {
    renderToday();
  }
}

export function handleStudyKeydown(e) {
  const card = sessionCards[idx];
  if (!card) return;
  if (e.key === 'r' || e.key === 'R') {
    playItemAudio(card.play);
    replayCardVisual(card);
  } else if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
    e.preventDefault();
    flipped = true;
    renderToday();
    playItemAudio(card.play);
    replayCardVisual(card);
  } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
    gradeCurrentCard(Number(e.key));
  }
}

export function renderToday() {
  const root = document.getElementById('view-today');
  if (!root) return;
  const state = getState();
  const allUnlocked = (state.cards || []).filter(c => isCardUnlocked(c, state));
  const scoped = getScopedCards();
  const due = scoped.filter(c => isCardDue(c));
  const newCount = scoped.filter(c => isCardNew(c)).length;
  const decks = ['all', ...new Set(allUnlocked.map(c => c.deck))];

  if (studying && sessionCards[idx]) {
    const card = sessionCards[idx];
    const pct = Math.round((idx / Math.max(1, sessionCards.length)) * 100);
    const hasNotes = card.play?.midis?.length > 0;
    const showBackPiano = isPianoPlayable(card.play);
    const showFrontStaff = hasNotes && card.play.kind !== 'scale' && !card.hideFrontStaff;

    root.innerHTML = `
      <div class="study-wrap">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-exit-study">← Today</button>
          <div class="study-progress-wrap">
            <span>${idx + 1} of ${sessionCards.length}${practiceMode ? (practiceCommitToReview ? ' · Practice → Review' : ' · Practice (dry run)') : ''}</span>
            <div class="mini-progress"><div style="width:${pct}%"></div></div>
          </div>
          ${card.play ? `<button type="button" class="icon-btn" id="btn-study-play" title="Play audio (R)" aria-label="Play audio">♪</button>` : '<span></span>'}
        </div>

        <article class="study-card ${flipped ? 'is-flipped' : ''}" id="study-card-face">
          <div class="study-card-meta">
            <span class="pill-tag">${esc(card.deck)}</span>
            ${practiceMode
              ? `<button type="button" class="pill-tag ${practiceCommitToReview ? 'is-sage' : 'is-soft'}" id="btn-practice-commit" title="Toggle whether grading moves this card into FSRS review">${practiceCommitToReview ? 'Move to review: ON' : 'Dry run · Move to review'}</button>`
              : `<span class="pill-tag is-soft">${flipped ? 'Answer' : 'Question'}</span>`}
          </div>

          <div class="study-card-body">
            ${!flipped ? `
              <div class="study-front-text">${esc(card.front)}</div>
              ${showFrontStaff ? `<div class="study-visual-staff">${renderStaffSVG(card.play.midis, { stacked: card.play.kind === 'chord', width: 240, height: 106, preferFlats: Boolean(card.preferFlats) })}</div>` : ''}
            ` : `
              <div class="study-back-text">${esc(card.back)}</div>
              ${card.desc ? `<p class="study-desc">${esc(card.desc)}</p>` : ''}
              ${showBackPiano ? `<div class="study-piano-mini" id="study-piano-mount"></div>` : ''}
            `}
          </div>
        </article>

        <div class="study-controls">
          ${!flipped ? `
            <button type="button" class="btn btn-primary btn-cta-full" id="btn-reveal">Show answer</button>
          ` : `
            <div class="grade-grid">
              <button type="button" class="grade-btn is-again" data-rate="1"><span>Again</span><small>${(practiceMode && !practiceCommitToReview) ? 'Repeat' : formatIntervalLabel(card, 1)}</small></button>
              <button type="button" class="grade-btn is-hard"  data-rate="2"><span>Hard</span><small>${(practiceMode && !practiceCommitToReview) ? 'Next' : formatIntervalLabel(card, 2)}</small></button>
              <button type="button" class="grade-btn is-good"  data-rate="3"><span>Good</span><small>${(practiceMode && !practiceCommitToReview) ? 'Next' : formatIntervalLabel(card, 3)}</small></button>
              <button type="button" class="grade-btn is-easy"  data-rate="4"><span>Easy</span><small>${(practiceMode && !practiceCommitToReview) ? 'Next' : formatIntervalLabel(card, 4)}</small></button>
            </div>
          `}
        </div>
      </div>
    `;

    root.querySelector('#btn-exit-study')?.addEventListener('click', exitStudy);
    root.querySelector('#btn-practice-commit')?.addEventListener('click', e => {
      e.stopPropagation();
      practiceCommitToReview = !practiceCommitToReview;
      showToast(practiceCommitToReview ? 'Grades now move cards into FSRS review' : 'Dry run mode — schedule unchanged', 'info');
      renderToday();
    });
    root.querySelector('#btn-study-play')?.addEventListener('click', () => {
      playItemAudio(card.play);
      replayCardVisual(card);
    });
    root.querySelector('#btn-reveal')?.addEventListener('click', () => {
      flipped = true;
      renderToday();
      playItemAudio(card.play);
      replayCardVisual(card);
    });
    root.querySelector('#study-card-face')?.addEventListener('click', e => {
      if (e.target.closest('.piano-key') || e.target.closest('#btn-practice-commit')) return;
      if (!flipped) {
        flipped = true;
        renderToday();
        playItemAudio(card.play);
        replayCardVisual(card);
      }
    });
    root.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => gradeCurrentCard(Number(btn.getAttribute('data-rate'))));
    });

    if (flipped && showBackPiano) {
      const mount = root.querySelector('#study-piano-mount');
      if (mount) {
        const allMidis = getPlayMidis(card.play);
        const frame = computeWhiteKeyFrame(allMidis);
        const octaves = Math.max(1, Math.round((frame.endMidi - frame.startMidi) / 12));
        renderPiano(mount, {
          startMidi: frame.startMidi,
          endMidi: frame.endMidi,
          octaves,
          highlights: card.play.kind === 'progression' ? [] : allMidis,
          rootMidi: card.play.kind === 'progression' ? null : allMidis[0],
          preferFlats: Boolean(card.preferFlats)
        });
      }
    }
    return;
  }

  const reviewedToday = state.history?.[getTodayKey()] || 0;
  const streak = calculateStreak(state.history);
  const cap = Number(state.sessionLimit) || 0;
  const sessionSize = cap > 0 ? Math.min(due.length, cap) : due.length;
  const estMin = Math.max(1, Math.round(sessionSize * 0.25));
  const nextTopic = getNextUnfinishedTopic();

  root.innerHTML = `
    <div class="today-wrap">
      <div class="today-intro">
        <h2>Today</h2>
        <p>A little ear &amp; theory practice, every day.</p>
      </div>

      <div class="hero-stack">
        <div class="stack-edge edge-2" aria-hidden="true"></div>
        <div class="stack-edge edge-1" aria-hidden="true"></div>
        <article class="hero-card">
          ${allUnlocked.length > 0 ? `
            <div class="deck-pill-row">
              <select id="today-deck-select" class="deck-select-pill" aria-label="Deck to study">
                ${decks.map(d => `<option value="${esc(d)}" ${d === selectedDeck ? 'selected' : ''}>${d === 'all' ? 'All decks' : esc(d)}</option>`).join('')}
              </select>
            </div>
          ` : ''}

          <div class="hero-metric ${allUnlocked.length === 0 ? 'is-learn-metric' : ''}">
            <span class="hero-num ${allUnlocked.length === 0 ? 'is-learn' : (due.length === 0 ? 'is-done' : '')}">${allUnlocked.length === 0 ? '♪' : (due.length === 0 ? '✓' : due.length)}</span>
            <span class="hero-label">${allUnlocked.length === 0 ? 'Learn first' : (due.length === 0 ? 'All caught up' : (due.length === 1 ? 'card ready' : 'cards ready'))}</span>
          </div>
          <p class="hero-sub">${allUnlocked.length === 0 ? 'Cards unlock automatically as you complete lessons &amp; drills' : (due.length === 0 ? 'All scheduled reviews completed for today' : `${Math.min(newCount, due.length)} new · ${Math.max(0, due.length - newCount)} review · ${cap > 0 && due.length > cap ? `session ${cap} · ` : ''}~${estMin} min`)}</p>

          <button type="button" class="btn btn-primary btn-cta-hero" id="btn-start-today">
            ${allUnlocked.length === 0 ? 'Start first lesson →' : (due.length ? 'Start reviewing' : 'Practice unlocked cards')}
          </button>
          ${due.length ? `<button type="button" class="btn-quiet" id="btn-practice-today">Practice (dry run)</button>` : ''}
        </article>
      </div>

      <div class="calm-footer">
        <span>Reviewed: <strong>${reviewedToday}</strong></span>
        <span class="sep">·</span>
        <span>Streak: <strong>${streak} ${streak === 1 ? 'day' : 'days'}</strong></span>
        <span class="sep">·</span>
        <span>Unlocked: <strong>${allUnlocked.length}/${(state.cards || []).length}</strong></span>
      </div>

      ${allUnlocked.length > 0 && nextTopic ? `
        <button type="button" class="today-next-lesson" id="btn-today-next-lesson">
          <span>
            <span class="today-next-kicker">Up next · +${ROADMAP_LEVEL_XP[nextTopic.level] ?? 25} XP</span>
            <span class="today-next-title">${esc(nextTopic.title)}</span>
          </span>
          <span class="today-next-arrow">→</span>
        </button>
      ` : ''}
    </div>
  `;

  root.querySelector('#today-deck-select')?.addEventListener('change', e => {
    selectedDeck = e.target.value;
    renderToday();
  });
  root.querySelector('#btn-start-today')?.addEventListener('click', () => {
    if (allUnlocked.length === 0) {
      if (nextTopic) {
        window.dispatchEvent(new CustomEvent('sonata:navigate', { detail: { viewId: 'view-roadmap', topicId: nextTopic.id } }));
      } else {
        window.dispatchEvent(new CustomEvent('sonata:navigate', { detail: { viewId: 'view-roadmap' } }));
      }
      return;
    }
    startStudy(due.length === 0);
  });
  root.querySelector('#btn-practice-today')?.addEventListener('click', () => startStudy(true));
  root.querySelector('#btn-today-next-lesson')?.addEventListener('click', () => {
    if (nextTopic) {
      window.dispatchEvent(new CustomEvent('sonata:navigate', { detail: { viewId: 'view-roadmap', topicId: nextTopic.id } }));
    }
  });
}

export function isStudying() {
  return studying;
}
