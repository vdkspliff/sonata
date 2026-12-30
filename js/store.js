/**
 * Sonata — Versioned Local State, Non-Destructive Sync & Backup I/O
 */

import { STARTER_CARDS } from './data.js';
import { createDefaultStats } from './fsrs.js';

const KEY = 'sonata_state_v1';
const SCHEMA_VERSION = 2;

function defaultEarStats() {
  return { correct: 0, total: 0, streak: 0, bestStreak: 0, byMode: {} };
}

function defaultState() {
  return {
    version: SCHEMA_VERSION,
    theme: 'light',
    sessionLimit: 0, // 0 = no cap (full set)
    lastPracticed: {},
    cards: STARTER_CARDS.map(c => ({ ...c, stats: createDefaultStats() })),
    deletedStarterIds: [],
    history: {},
    labProgress: {},
    roadmapDone: {},
    earStats: defaultEarStats()
  };
}

function migrateState(parsed) {
  const base = defaultState();
  const merged = {
    ...base,
    ...parsed,
    version: SCHEMA_VERSION,
    sessionLimit: Number.isFinite(Number(parsed.sessionLimit)) && Number(parsed.sessionLimit) >= 0 ? Number(parsed.sessionLimit) : 0,
    lastPracticed: { ...(parsed.lastPracticed || {}) },
    earStats: { ...defaultEarStats(), ...(parsed.earStats || {}), byMode: { ...(parsed.earStats?.byMode || {}) } }
  };

  // 4-ID legacy progress migration shim (v1.2 bundled IDs -> v2.0 single-topic IDs)
  const LEGACY_MAP = {
    'rm-groove-feels': ['rm-triple-compound', 'rm-half-time'],
    'rm-maj7-min7':    ['rm-maj7', 'rm-min7'],
    'rm-dim-pass':     ['rm-dim-chords', 'rm-passing-dim'],
    'rm-dorian-mixo':  ['rm-dorian', 'rm-mixolydian']
  };
  merged.roadmapDone = { ...(merged.roadmapDone || {}) };
  for (const [oldId, newIds] of Object.entries(LEGACY_MAP)) {
    if (merged.roadmapDone[oldId]) {
      const ts = merged.roadmapDone[oldId];
      for (const nid of newIds) {
        if (!merged.roadmapDone[nid]) merged.roadmapDone[nid] = ts;
      }
      delete merged.roadmapDone[oldId];
    }
  }

  // Merge any newly added starter cards without reviving explicitly deleted ones
  const deleted = new Set(merged.deletedStarterIds || []);
  const byId = new Map((merged.cards || []).map(c => [c.id, c]));
  for (const starter of STARTER_CARDS) {
    if (deleted.has(starter.id)) continue;
    const existing = byId.get(starter.id);
    if (existing) {
      // Refresh curriculum metadata (e.g. hideFrontStaff, preferFlats) while preserving FSRS stats
      Object.assign(existing, { ...starter, stats: existing.stats || createDefaultStats() });
    } else {
      merged.cards.push({ ...starter, stats: createDefaultStats() });
    }
  }
  return merged;
}

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    return migrateState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

let state = loadState();
const listeners = new Set();

export function getState() {
  return state;
}

/**
 * Returns true when a card is unlocked for review:
 * - Custom cards (no `unlockedBy`) are always unlocked.
 * - Already-reviewed cards stay unlocked so progress is never hidden.
 * - Starter cards unlock as soon as any mapped Roadmap topic or Lab item is learned.
 */
export function isCardUnlocked(card, st = state) {
  if (!card?.unlockedBy) return true;
  if ((card.stats?.reps || 0) > 0 || (card.stats?.lapses || 0) > 0) return true;
  const doneRoadmap = st?.roadmapDone || {};
  const labProg = st?.labProgress || {};
  const rmOk = (card.unlockedBy.roadmap || []).some(id => Boolean(doneRoadmap[id]));
  const labOk = (card.unlockedBy.lab || []).some(id => (labProg[id]?.stage || 0) >= 2);
  return rmOk || labOk;
}

export function saveState({ silent = false } = {}) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
  if (!silent) {
    for (const cb of listeners) cb(state);
  }
}

export function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function exportStateJSON() {
  return JSON.stringify(state, null, 2);
}

export function importStateJSON(raw) {
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.cards)) {
    throw new Error('Invalid Sonata backup file');
  }
  state = migrateState(parsed);
  saveState();
  return state;
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Ignore storage errors
  }
  state = defaultState();
  saveState();
}

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordReviewCount() {
  const key = getTodayKey();
  state.history[key] = (state.history[key] || 0) + 1;
}

export function calculateStreak(history = state.history) {
  let streak = 0;
  const d = new Date();
  if (!history[getTodayKey(d)]) d.setDate(d.getDate() - 1);
  while (history[getTodayKey(d)] > 0) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 220);
  }, 2400);
}
