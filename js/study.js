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
import { renderPiano } from './piano.js';
import { getNextUnfinishedTopic } from './roadmap.js';
import { esc } from './utils.js';

let studying = false;
let practiceMode = false;
let sessionCards = [];
let idx = 0;
let flipped = false;
let selectedDeck = 'all';

function getScopedCards() {
  const st = getState();
  const unlocked = (st.cards || []).filter(c => isCardUnlocked(c, st));
  return selectedDeck === 'all' ? unlocked : unlocked.filter(c => c.deck === selectedDeck);
}

export function startStudy(practice = false) {
  const scoped = getScopedCards();
  const due = scoped.filter(c => isCardDue(c));
  const pool = practice ? scoped : due;
  if (!pool.length) {
    showToast('No cards due right now!', 'info');
    return;
  }
  practiceMode = practice;
  sessionCards = pool.slice(0, practice ? pool.length : 10);
  idx = 0;
  flipped = false;
  studying = true;
  renderToday();
}

export function exitStudy() {
  stopAllAudio();
  studying = false;
  practiceMode = false;
  sessionCards = [];
  idx = 0;
  flipped = false;
  renderToday();
}

function gradeCurrentCard(rating) {
  const card = sessionCards[idx];
  if (!card) return;

  if (!practiceMode) {
    card.stats = scheduleCard(card, rating, Date.now(), { fuzz: true });
    recordReviewCount();
    saveState();
  }

  if (rating === 1) sessionCards.push(card);
  idx++;
  flipped = false;

  if (idx >= sessionCards.length) {
    showToast(practiceMode ? 'Practice session complete!' : 'Session complete! +XP earned', 'success');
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
  } else if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
    e.preventDefault();
    flipped = true;
    renderToday();
    playItemAudio(card.play);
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
    const isChordOrInterval = card.play?.kind === 'chord' || card.play?.kind === 'interval';
    const showFrontStaff = hasNotes && card.play.kind !== 'scale' && !card.hideFrontStaff;

    root.innerHTML = `
      <div class="study-wrap">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-exit-study">← Today</button>
          <div class="study-progress-wrap">
            <span>${idx + 1} of ${sessionCards.length}${practiceMode ? ' · Practice' : ''}</span>
            <div class="mini-progress"><div style="width:${pct}%"></div></div>
          </div>
          ${card.play ? `<button type="button" class="icon-btn" id="btn-study-play" title="Play audio (R)" aria-label="Play audio">♪</button>` : '<span></span>'}
        </div>

        <article class="study-card ${flipped ? 'is-flipped' : ''}" id="study-card-face">
          <div class="study-card-meta">
            <span class="pill-tag">${esc(card.deck)}</span>
            <span class="pill-tag is-soft">${flipped ? 'Answer' : 'Question'}</span>
          </div>

          <div class="study-card-body">
            ${!flipped ? `
              <div class="study-front-text">${esc(card.front)}</div>
              ${showFrontStaff ? `<div class="study-visual-staff">${renderStaffSVG(card.play.midis, { stacked: card.play.kind === 'chord', width: 240, height: 106, preferFlats: Boolean(card.preferFlats) })}</div>` : ''}
            ` : `
              <div class="study-back-text">${esc(card.back)}</div>
              ${card.desc ? `<p class="study-desc">${esc(card.desc)}</p>` : ''}
              ${hasNotes && isChordOrInterval ? `<div class="study-piano-mini" id="study-piano-mount"></div>` : ''}
            `}
          </div>
        </article>

        <div class="study-controls">
          ${!flipped ? `
            <button type="button" class="btn btn-primary btn-cta-full" id="btn-reveal">Show answer</button>
          ` : `
            <div class="grade-grid">
              <button type="button" class="grade-btn is-again" data-rate="1"><span>Again</span><small>${practiceMode ? 'Repeat' : formatIntervalLabel(card, 1)}</small></button>
              <button type="button" class="grade-btn is-hard"  data-rate="2"><span>Hard</span><small>${practiceMode ? 'Next' : formatIntervalLabel(card, 2)}</small></button>
              <button type="button" class="grade-btn is-good"  data-rate="3"><span>Good</span><small>${practiceMode ? 'Next' : formatIntervalLabel(card, 3)}</small></button>
              <button type="button" class="grade-btn is-easy"  data-rate="4"><span>Easy</span><small>${practiceMode ? 'Next' : formatIntervalLabel(card, 4)}</small></button>
            </div>
          `}
        </div>
      </div>
    `;

    root.querySelector('#btn-exit-study')?.addEventListener('click', exitStudy);
    root.querySelector('#btn-study-play')?.addEventListener('click', () => playItemAudio(card.play));
    root.querySelector('#btn-reveal')?.addEventListener('click', () => {
      flipped = true;
      renderToday();
      playItemAudio(card.play);
    });
    root.querySelector('#study-card-face')?.addEventListener('click', e => {
      if (e.target.closest('.piano-key')) return;
      if (!flipped) {
        flipped = true;
        renderToday();
        playItemAudio(card.play);
      }
    });
    root.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => gradeCurrentCard(Number(btn.getAttribute('data-rate'))));
    });

    if (flipped && hasNotes && isChordOrInterval) {
      const mount = root.querySelector('#study-piano-mount');
      if (mount) {
        const minM = Math.min(...card.play.midis);
        const maxM = Math.max(...card.play.midis);
        const startMidi = minM < 60 ? 48 : 60;
        const octaves = maxM < startMidi + 12 ? 1 : 2;
        renderPiano(mount, {
          startMidi,
          octaves,
          highlights: card.play.midis,
          rootMidi: card.play.midis[0],
          preferFlats: Boolean(card.preferFlats)
        });
      }
    }
    return;
  }

  const reviewedToday = state.history?.[getTodayKey()] || 0;
  const streak = calculateStreak(state.history);
  const estMin = Math.max(1, Math.round(due.length * 0.25));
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
          <p class="hero-sub">${allUnlocked.length === 0 ? 'Cards unlock automatically as you complete lessons &amp; drills' : (due.length === 0 ? 'All scheduled reviews completed for today' : `${Math.min(newCount, due.length)} new · ${Math.max(0, due.length - newCount)} review · ~${estMin} min`)}</p>

          <button type="button" class="btn btn-primary btn-cta-hero" id="btn-start-today">
            ${allUnlocked.length === 0 ? 'Start first lesson →' : (due.length ? 'Start reviewing' : 'Practice unlocked cards')}
          </button>
          ${due.length ? `<button type="button" class="btn-quiet" id="btn-practice-today">Practice without affecting schedule</button>` : ''}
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
            <span class="today-next-kicker">Up next · +${nextTopic.level === 'L3' ? 50 : (nextTopic.level === 'L2' ? 35 : 25)} XP</span>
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
