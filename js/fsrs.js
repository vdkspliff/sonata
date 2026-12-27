/**
 * Sonata — Difficulty-Aware Spaced Repetition Scheduler (FSRS-inspired)
 */

import { clamp } from './utils.js';

const DAY_MS = 86400000;
const RELEARN_MS = 10 * 60000;

export function createDefaultStats() {
  return { state: 0, stability: 0, difficulty: 5, reps: 0, lapses: 0, interval: 0, lastReview: 0, nextReview: 0 };
}

export function isCardNew(card) {
  return !card?.stats || card.stats.state === 0;
}

export function isCardDue(card, now = Date.now()) {
  if (isCardNew(card)) return true;
  return (card.stats.nextReview || 0) <= now;
}

/**
 * Schedules a card given rating: 1=Again, 2=Hard, 3=Good, 4=Easy.
 * Difficulty (1..10) scales stability growth; overdue recalls earn a retrievability bonus.
 */
export function scheduleCard(card, rating = 3, now = Date.now(), { fuzz = false } = {}) {
  const prev = card?.stats ? { ...card.stats } : createDefaultStats();
  let { state, stability, difficulty, reps, lapses, lastReview } = prev;

  if (rating === 1) {
    lapses += 1;
    state = 3; // Relearning
    stability = Math.max(0.4, stability ? +(stability * 0.42).toFixed(2) : 0.4);
    difficulty = clamp(+(difficulty + 0.85).toFixed(2), 1, 10);
    return { state, stability, difficulty, reps, lapses, interval: 0, lastReview: now, nextReview: now + RELEARN_MS };
  }

  reps += 1;
  const diffDelta = rating === 2 ? 0.35 : (rating === 4 ? -0.45 : -0.06);
  difficulty = clamp(+(difficulty + diffDelta).toFixed(2), 1, 10);

  if (state === 0 || state === 3) {
    stability = rating === 2 ? 1.0 : (rating === 3 ? 2.5 : 5.0);
    state = 2;
  } else {
    // Difficulty factor: easy cards (d=1) grow ~1.35x faster than hard cards (d=10)
    const diffFactor = 1.38 - (difficulty / 10) * 0.58;
    const ratingMult = rating === 2 ? 1.15 : (rating === 3 ? 2.0 : 2.85);
    // Reward recalling an overdue card
    const elapsedDays = lastReview ? Math.max(0, (now - lastReview) / DAY_MS) : stability;
    const overdueBonus = elapsedDays > stability ? Math.min(1.35, 1 + (elapsedDays - stability) / (stability * 4)) : 1;

    stability = Math.max(1, +(stability * ratingMult * diffFactor * overdueBonus).toFixed(1));
  }

  let intervalDays = Math.max(1, Math.round(stability));
  if (fuzz && intervalDays >= 4) {
    const jitter = Math.round((Math.random() * 0.1 - 0.05) * intervalDays);
    intervalDays = Math.max(1, intervalDays + jitter);
  }

  return {
    state,
    stability,
    difficulty,
    reps,
    lapses,
    interval: intervalDays,
    lastReview: now,
    nextReview: now + intervalDays * DAY_MS
  };
}

export function formatIntervalLabel(card, rating, now = Date.now()) {
  const next = scheduleCard(card, rating, now, { fuzz: false });
  if (next.interval === 0) return '<10m';
  if (next.interval < 30) return `${next.interval}d`;
  if (next.interval < 365) return `${Math.round(next.interval / 30)}mo`;
  return `${(next.interval / 365).toFixed(1)}y`;
}
