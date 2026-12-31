/**
 * Sonata — Unified XP Constants, Leveling & 3 Skill Tracks
 */

import { getState } from './store.js';
import { LAB_CURRICULUM, ALL_ROADMAP_ITEMS, ROADMAP_LEVEL_XP } from './data.js';

export const XP_REWARDS = Object.freeze({
  EAR_CORRECT: 12,
  EAR_STREAK_UNIT: 5,
  EAR_STREAK_CAP: 25,
  LAB_UNLOCK: 25,
  LAB_STAGE_BONUS: 15,
  CARD_REP: 6,
  CARD_REP_CAP: 5,
  ROADMAP: ROADMAP_LEVEL_XP
});

const RANKS = [
  [1,  'Listener'],
  [3,  'Student'],
  [5,  'Performer'],
  [8,  'Arranger'],
  [12, 'Composer'],
  [17, 'Virtuoso'],
  [24, 'Maestro']
];

export function computeLevel(xp = 0, step = 45) {
  const clean = Math.max(0, Math.floor(xp));
  const level = Math.floor(Math.sqrt(clean / step)) + 1;
  const floorXp = (level - 1) * (level - 1) * step;
  const nextXp = level * level * step;
  const current = clean - floorXp;
  const needed = Math.max(1, nextXp - floorXp);
  const pct = Math.min(100, Math.round((current / needed) * 100));
  return { xp: clean, level, current, needed, pct };
}

export function getRank(level = 1) {
  let name = 'Listener';
  for (const [min, title] of RANKS) if (level >= min) name = title;
  return name;
}

export function calculateXP(state = getState()) {
  const ear = state.earStats || { correct: 0, total: 0, streak: 0, bestStreak: 0 };
  const earXp = ear.correct * XP_REWARDS.EAR_CORRECT
    + Math.min(ear.bestStreak || 0, XP_REWARDS.EAR_STREAK_CAP) * XP_REWARDS.EAR_STREAK_UNIT;

  let labLearned = 0;
  let theoryXp = 0;
  for (const item of LAB_CURRICULUM) {
    const stage = state.labProgress?.[item.id]?.stage || 0;
    if (stage >= 2) {
      labLearned++;
      theoryXp += XP_REWARDS.LAB_UNLOCK + (stage - 2) * XP_REWARDS.LAB_STAGE_BONUS;
    }
  }

  let reviewedCards = 0;
  for (const c of state.cards || []) {
    const reps = c.stats?.reps || 0;
    if (reps > 0) {
      reviewedCards++;
      theoryXp += Math.min(reps, XP_REWARDS.CARD_REP_CAP) * XP_REWARDS.CARD_REP;
    }
  }

  let harmonyXp = 0;
  const counts = { total: ALL_ROADMAP_ITEMS.length, done: 0, L1: { done: 0, total: 0 }, L2: { done: 0, total: 0 }, L3: { done: 0, total: 0 }, L4: { done: 0, total: 0 }, LR: { done: 0, total: 0 }, LS: { done: 0, total: 0 }, LP: { done: 0, total: 0 } };
  for (const item of ALL_ROADMAP_ITEMS) {
    if (!counts[item.level]) counts[item.level] = { done: 0, total: 0 };
    counts[item.level].total++;
    if (state.roadmapDone?.[item.id]) {
      counts[item.level].done++;
      counts.done++;
      harmonyXp += XP_REWARDS.ROADMAP[item.level] || 25;
    }
  }

  const totalXp = earXp + theoryXp + harmonyXp;
  const overall = computeLevel(totalXp, 50);

  return {
    overall: { ...overall, rank: getRank(overall.level) },
    tracks: {
      ear: { ...computeLevel(earXp, 35), correct: ear.correct, total: ear.total, bestStreak: ear.bestStreak || 0 },
      theory: { ...computeLevel(theoryXp, 40), labLearned, reviewedCards },
      harmony: { ...computeLevel(harmonyXp, 35), ...counts }
    }
  };
}
