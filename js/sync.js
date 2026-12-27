/**
 * Sonata — Koto-Compatible GitHub Gist Sync
 * - Secret Gist data store (`sonata-progress.json`)
 * - Automatic Gist discovery across devices (just paste your token!)
 * - Bidirectional merge so laptop & phone progress combine without data loss
 * - Supports session-only (sessionStorage) or remembered (localStorage) tokens
 */

import { getState, importStateJSON } from './store.js';

const CREDENTIALS_KEY = 'sonata_sync_credentials';
const LAST_SYNC_KEY = 'sonata_last_sync_time';
const GIST_FILENAME = 'sonata-progress.json';

export function sanitizeGistId(raw) {
  if (!raw) return '';
  let trimmed = String(raw).trim().split('#')[0].split('?')[0].replace(/\/+$/, '');
  if (trimmed.includes('/')) {
    try {
      const url = new URL(trimmed);
      if (url.protocol !== 'https:' || url.hostname !== 'gist.github.com') return '';
      trimmed = url.pathname.split('/').filter(Boolean).at(-1) || '';
    } catch {
      return '';
    }
  }
  return /^[a-f0-9]{20,32}$/i.test(trimmed) ? trimmed : '';
}

export function getSyncCredentials() {
  try {
    const raw = (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(CREDENTIALS_KEY))
      || (typeof localStorage !== 'undefined' && localStorage.getItem(CREDENTIALS_KEY));
    if (!raw) return { pat: '', gistId: '', remember: false };
    const parsed = JSON.parse(raw);
    const remember = typeof localStorage !== 'undefined' && Boolean(localStorage.getItem(CREDENTIALS_KEY));
    return {
      pat: typeof parsed.pat === 'string' ? parsed.pat.trim() : '',
      gistId: sanitizeGistId(parsed.gistId),
      remember
    };
  } catch {
    return { pat: '', gistId: '', remember: false };
  }
}

export function saveSyncCredentials(pat, gistId, { remember = true } = {}) {
  const cleanPat = String(pat || '').trim();
  const cleanGistId = sanitizeGistId(gistId);
  if (!cleanPat) throw new Error('Enter a GitHub Personal Access Token (gist scope).');
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(CREDENTIALS_KEY, JSON.stringify({ pat: cleanPat, gistId: cleanGistId }));
  if (remember) sessionStorage.removeItem(CREDENTIALS_KEY);
  else localStorage.removeItem(CREDENTIALS_KEY);
}

export function clearSyncCredentials() {
  try { sessionStorage.removeItem(CREDENTIALS_KEY); } catch {}
  try {
    localStorage.removeItem(CREDENTIALS_KEY);
    localStorage.removeItem(LAST_SYNC_KEY);
  } catch {}
}

export function getLastSyncTime() {
  try {
    const t = localStorage.getItem(LAST_SYNC_KEY);
    return t ? parseInt(t, 10) : 0;
  } catch {
    return 0;
  }
}

function saveLastSyncTime(ts) {
  try { localStorage.setItem(LAST_SYNC_KEY, String(ts)); } catch {}
}

function getHeaders(pat) {
  const cleanPat = String(pat || '').trim();
  const auth = (cleanPat.startsWith('ghp_') || cleanPat.startsWith('github_pat_'))
    ? `Bearer ${cleanPat}`
    : (cleanPat.startsWith('Bearer ') || cleanPat.startsWith('token '))
      ? cleanPat
      : `token ${cleanPat}`;
  return {
    Authorization: auth,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json'
  };
}

export async function findExistingSonataGist(pat) {
  const res = await fetch('https://api.github.com/gists?per_page=100', {
    headers: getHeaders(pat),
    cache: 'no-store'
  });
  if (!res.ok) throw new Error(`GitHub token check failed (${res.status}). Check "gist" scope.`);
  const gists = await res.json();
  if (!Array.isArray(gists)) return null;
  for (const g of gists) {
    if (g.files?.[GIST_FILENAME]) return g.id;
    if (g.description && g.description.toLowerCase().includes('sonata')) return g.id;
  }
  return null;
}

/**
 * Pure bidirectional merge of two Sonata state objects so devices combine progress evenly.
 */
export function mergeSonataStates(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  const deleted = new Set([...(local.deletedStarterIds || []), ...(remote.deletedStarterIds || [])]);

  // Cards: pick the copy with the most recent review (or higher reps)
  const cardMap = new Map();
  for (const c of [...(remote.cards || []), ...(local.cards || [])]) {
    if (!c?.id || deleted.has(c.id)) continue;
    const prev = cardMap.get(c.id);
    if (!prev) {
      cardMap.set(c.id, { ...c, stats: { ...(c.stats || {}) } });
    } else {
      const prevRev = prev.stats?.lastReview || 0;
      const curRev = c.stats?.lastReview || 0;
      const prevReps = prev.stats?.reps || 0;
      const curReps = c.stats?.reps || 0;
      if (curRev > prevRev || (curRev === prevRev && curReps > prevReps)) {
        cardMap.set(c.id, { ...c, stats: { ...(c.stats || {}) } });
      }
    }
  }

  // History: max reviews per day
  const history = { ...(remote.history || {}) };
  for (const [day, count] of Object.entries(local.history || {})) {
    history[day] = Math.max(history[day] || 0, Number(count) || 0);
  }

  // Lab progress: highest stage / streak
  const labProgress = { ...(remote.labProgress || {}) };
  for (const [id, rec] of Object.entries(local.labProgress || {})) {
    const r = labProgress[id];
    if (!r || (rec.stage || 0) > (r.stage || 0) || ((rec.stage || 0) === (r.stage || 0) && (rec.streak || 0) > (r.streak || 0))) {
      labProgress[id] = { ...rec };
    }
  }

  // Roadmap: union of completed topics (keep earliest completion timestamp)
  const roadmapDone = { ...(remote.roadmapDone || {}) };
  for (const [id, ts] of Object.entries(local.roadmapDone || {})) {
    if (!roadmapDone[id]) roadmapDone[id] = ts;
    else roadmapDone[id] = Math.min(Number(roadmapDone[id]) || ts, Number(ts) || ts);
  }

  // Ear stats: max totals, max streaks, per-mode max
  const le = local.earStats || {};
  const re = remote.earStats || {};
  const byMode = {};
  const modeKeys = new Set([...Object.keys(le.byMode || {}), ...Object.keys(re.byMode || {})]);
  for (const k of modeKeys) {
    const lm = le.byMode?.[k] || { correct: 0, total: 0 };
    const rm = re.byMode?.[k] || { correct: 0, total: 0 };
    byMode[k] = {
      correct: Math.max(lm.correct || 0, rm.correct || 0),
      total: Math.max(lm.total || 0, rm.total || 0)
    };
  }
  const earStats = {
    correct: Math.max(le.correct || 0, re.correct || 0),
    total: Math.max(le.total || 0, re.total || 0),
    streak: (le.total || 0) >= (re.total || 0) ? (le.streak || 0) : (re.streak || 0),
    bestStreak: Math.max(le.bestStreak || 0, re.bestStreak || 0),
    byMode
  };

  return {
    ...remote,
    ...local,
    version: Math.max(local.version || 2, remote.version || 2),
    cards: [...cardMap.values()],
    deletedStarterIds: [...deleted],
    history,
    labProgress,
    roadmapDone,
    earStats
  };
}

/**
 * Bidirectional sync with GitHub Gist: auto-discovers or creates `sonata-progress.json`,
 * merges remote + local progress, updates local state, and pushes back.
 */
export async function syncSonataWithGist({ pat, gistId = '', remember = true } = {}) {
  const cleanPat = String(pat || '').trim();
  if (!cleanPat) throw new Error('Enter a GitHub Personal Access Token (gist scope).');

  let targetId = sanitizeGistId(gistId);
  if (!targetId) {
    targetId = await findExistingSonataGist(cleanPat);
  }

  let remoteState = null;
  if (targetId) {
    const res = await fetch(`https://api.github.com/gists/${targetId}`, {
      headers: getHeaders(cleanPat),
      cache: 'no-store'
    });
    if (res.status === 404) {
      targetId = '';
    } else if (!res.ok) {
      throw new Error(`Failed to fetch Gist (${res.status}). Check token & Gist ID.`);
    } else {
      const gist = await res.json();
      const file = gist.files?.[GIST_FILENAME] || Object.values(gist.files || {})[0];
      if (file?.content) {
        try { remoteState = JSON.parse(file.content); } catch {}
      }
    }
  }

  const merged = mergeSonataStates(getState(), remoteState);
  const bodyString = JSON.stringify(merged, null, 2);

  const method = targetId ? 'PATCH' : 'POST';
  const url = targetId ? `https://api.github.com/gists/${targetId}` : 'https://api.github.com/gists';
  const saveRes = await fetch(url, {
    method,
    headers: getHeaders(cleanPat),
    body: JSON.stringify({
      description: 'Sonata Music Theory Progress Sync',
      public: false,
      files: { [GIST_FILENAME]: { content: bodyString } }
    })
  });
  if (!saveRes.ok) {
    throw new Error(`GitHub Gist sync failed (${saveRes.status}). Check "gist" scope.`);
  }
  const savedGist = await saveRes.json();
  const finalGistId = savedGist.id;

  importStateJSON(bodyString);
  saveSyncCredentials(cleanPat, finalGistId, { remember });
  const now = Date.now();
  saveLastSyncTime(now);

  return { gistId: finalGistId, syncedAt: now, mergedFromRemote: Boolean(remoteState) };
}
