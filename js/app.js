/**
 * Sonata — Main Application Orchestrator, Settings Popover & Global Piano Dock
 */

import { getState, saveState, resetState, subscribe, showToast, isCardUnlocked, exportStateJSON, importStateJSON } from './store.js';
import { renderToday, isStudying, exitStudy, handleStudyKeydown } from './study.js';
import { renderLab, resetLabView } from './lab.js';
import { renderEar, handleEarKeydown } from './ear.js';
import { renderRoadmap, openTopicLesson, resetRoadmapView, handleLessonKeydown, isInLesson } from './roadmap.js';
import { renderLibrary, initAddModal, openSyncModal } from './library.js';
import { stopAllAudio, setTimbre, getTimbre } from './audio.js';
import { renderPiano } from './piano.js';
import { isCardDue } from './fsrs.js';

const VIEWS = ['view-today', 'view-roadmap', 'view-lab', 'view-ear', 'view-library'];
let currentView = 'view-today';
let dockOpen = false;
let dockMounted = false;
let dockOctave = 4; // C4–B5 by default; shifts C2–B6 with Z/X

function renderDockPiano() {
  const startMidi = (dockOctave + 1) * 12;
  const endOct = dockOctave + 1;
  renderPiano(document.getElementById('dock-piano-mount'), { startMidi, octaves: 2 });
  const lbl = document.getElementById('dock-range-label');
  if (lbl) lbl.textContent = `C${dockOctave}–B${endOct} · A–K keys · Z/X octave`;
  const val = document.getElementById('dock-oct-val');
  if (val) val.textContent = `C${dockOctave}`;
  const down = document.getElementById('btn-dock-oct-down');
  const up = document.getElementById('btn-dock-oct-up');
  if (down) down.disabled = dockOctave <= 2;
  if (up) up.disabled = dockOctave >= 5;
  dockMounted = true;
}

function shiftDockOctave(delta) {
  const next = Math.min(5, Math.max(2, dockOctave + delta));
  if (next === dockOctave) return;
  dockOctave = next;
  if (dockOpen) renderDockPiano();
}

function applyTheme(theme) {
  const resolved = theme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;
  document.documentElement.setAttribute('data-theme', resolved);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', resolved === 'dark' ? '#111214' : '#F7F6F2');
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) btn.textContent = resolved === 'dark' ? 'Light mode' : 'Dark mode';
  const mobBtn = document.getElementById('btn-mobile-theme');
  if (mobBtn) mobBtn.textContent = resolved === 'dark' ? '☀' : '☾';
}

function toggleTheme() {
  const state = getState();
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  state.theme = cur === 'dark' ? 'light' : 'dark';
  saveState({ silent: true });
  applyTheme(state.theme);
}

function syncTimbreSelectors(val) {
  setTimbre(val);
  const state = getState();
  state.timbre = val;
  saveState({ silent: true });
  const s1 = document.getElementById('sel-timbre-global');
  const s2 = document.getElementById('sel-timbre-dock');
  if (s1 && s1.value !== val) s1.value = val;
  if (s2 && s2.value !== val) s2.value = val;
}

function syncPianoDockButtons() {
  const dockBtn = document.getElementById('btn-dock-toggle');
  const mobBtn = document.getElementById('btn-mobile-piano');
  const lpBtn = document.getElementById('btn-lp-piano');
  for (const b of [dockBtn, mobBtn, lpBtn]) {
    if (!b) continue;
    b.classList.toggle('is-active', dockOpen);
    b.setAttribute('aria-pressed', String(dockOpen));
  }
}

function togglePianoDock(force = null) {
  dockOpen = force !== null ? Boolean(force) : !dockOpen;
  const dock = document.getElementById('piano-dock');
  if (!dock) return;
  dock.classList.toggle('hidden', !dockOpen);
  document.body.classList.toggle('has-piano-dock', dockOpen);
  syncPianoDockButtons();
  if (dockOpen && !dockMounted) {
    renderDockPiano();
  }
}

function closeSettingsPopover() {
  const pop = document.getElementById('settings-popover');
  pop?.classList.add('hidden');
  document.getElementById('btn-settings-toggle')?.setAttribute('aria-expanded', 'false');
  document.getElementById('btn-mobile-settings')?.setAttribute('aria-expanded', 'false');
}

function toggleSettingsPopover(e) {
  e.stopPropagation();
  const pop = document.getElementById('settings-popover');
  const willOpen = pop?.classList.contains('hidden');
  pop?.classList.toggle('hidden', !willOpen);
  document.getElementById('btn-settings-toggle')?.setAttribute('aria-expanded', String(willOpen));
  document.getElementById('btn-mobile-settings')?.setAttribute('aria-expanded', String(willOpen));
}

function updateDueBadge() {
  const badge = document.getElementById('nav-due-badge');
  if (!badge) return;
  const st = getState();
  const allDue = (st.cards || []).filter(c => isCardUnlocked(c, st) && isCardDue(c)).length;
  badge.textContent = String(allDue);
  badge.classList.toggle('hidden', allDue === 0);
}

function navigate(viewId, opts = {}) {
  if (!VIEWS.includes(viewId)) return;
  if (isStudying() && viewId !== 'view-today') exitStudy();
  stopAllAudio();
  closeSettingsPopover();
  currentView = viewId;

  for (const id of VIEWS) {
    document.getElementById(id)?.classList.toggle('active', id === viewId);
  }
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
  });

  if (viewId !== 'view-roadmap') {
    document.body.classList.remove('is-in-lesson');
  }

  updateDueBadge();

  if (viewId === 'view-today') renderToday();
  else if (viewId === 'view-lab') renderLab();
  else if (viewId === 'view-ear') renderEar();
  else if (viewId === 'view-roadmap') {
    if (opts.topicId) openTopicLesson(opts.topicId);
    else renderRoadmap();
  } else if (viewId === 'view-library') renderLibrary(opts);

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function boot() {
  const st = getState();
  applyTheme(st.theme || 'light');
  const initialTimbre = st.timbre || getTimbre();
  syncTimbreSelectors(initialTimbre);
  const selLimit = document.getElementById('sel-session-limit');
  if (selLimit) selLimit.value = String(st.sessionLimit || 0);

  subscribe(updateDueBadge);

  initAddModal(() => {
    if (currentView === 'view-library') renderLibrary();
    else if (currentView === 'view-today') renderToday();
  });

  window.addEventListener('sonata:navigate', e => {
    if (e.detail?.viewId) navigate(e.detail.viewId, e.detail);
  });
  window.addEventListener('sonata:toggle-piano', () => togglePianoDock());

  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-view]');
    if (nav) navigate(nav.getAttribute('data-view'));
    if (!e.target.closest('#settings-popover') && !e.target.closest('#btn-settings-toggle') && !e.target.closest('#btn-mobile-settings')) {
      closeSettingsPopover();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'Escape') {
      closeSettingsPopover();
      if (dockOpen) togglePianoDock(false);
      return;
    }
    if ((e.key === 'p' || e.key === 'P') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      togglePianoDock();
      return;
    }
    if (dockOpen && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === 'z' || e.key === 'Z') { e.preventDefault(); shiftDockOctave(-1); return; }
      if (e.key === 'x' || e.key === 'X') { e.preventDefault(); shiftDockOctave(1); return; }
    }
    if (currentView === 'view-today' && isStudying()) handleStudyKeydown(e);
    else if (currentView === 'view-ear') handleEarKeydown(e);
    else if (currentView === 'view-roadmap' && isInLesson()) handleLessonKeydown(e);
  });

  // Settings popover toggles (desktop sidebar + mobile header)
  document.getElementById('btn-settings-toggle')?.addEventListener('click', toggleSettingsPopover);
  document.getElementById('btn-mobile-settings')?.addEventListener('click', toggleSettingsPopover);

  document.getElementById('sel-timbre-global')?.addEventListener('change', e => syncTimbreSelectors(e.target.value));
  document.getElementById('sel-timbre-dock')?.addEventListener('change', e => syncTimbreSelectors(e.target.value));
  document.getElementById('sel-session-limit')?.addEventListener('change', e => {
    const val = Math.max(0, Number(e.target.value) || 0);
    getState().sessionLimit = val;
    saveState({ silent: true });
    showToast(val === 0 ? 'Session limit: All cards' : `Session limit: ${val} cards`, 'info');
    if (currentView === 'view-today' && !isStudying()) renderToday();
  });

  document.getElementById('btn-dock-toggle')?.addEventListener('click', () => togglePianoDock());
  document.getElementById('btn-mobile-piano')?.addEventListener('click', () => togglePianoDock());
  document.getElementById('btn-dock-close')?.addEventListener('click', () => togglePianoDock(false));
  document.getElementById('btn-dock-oct-down')?.addEventListener('click', () => shiftDockOctave(-1));
  document.getElementById('btn-dock-oct-up')?.addEventListener('click', () => shiftDockOctave(1));

  document.getElementById('btn-nav-sync')?.addEventListener('click', () => { closeSettingsPopover(); openSyncModal(); });
  document.getElementById('btn-theme-toggle')?.addEventListener('click', () => { toggleTheme(); closeSettingsPopover(); });
  document.getElementById('btn-mobile-theme')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-logo-home')?.addEventListener('click', () => navigate('view-today'));
  document.getElementById('btn-mobile-home')?.addEventListener('click', () => navigate('view-today'));

  document.getElementById('btn-settings-export')?.addEventListener('click', () => {
    closeSettingsPopover();
    const blob = new Blob([exportStateJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sonata-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup exported', 'success');
  });

  const globalImport = document.getElementById('global-import-file');
  document.getElementById('btn-settings-import')?.addEventListener('click', () => {
    closeSettingsPopover();
    globalImport?.click();
  });
  globalImport?.addEventListener('change', async () => {
    const file = globalImport.files?.[0];
    if (!file) return;
    try {
      importStateJSON(await file.text());
      showToast('Backup restored!', 'success');
      navigate(currentView);
    } catch {
      showToast('Invalid backup file', 'info');
    }
    globalImport.value = '';
  });

  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    closeSettingsPopover();
    if (!window.confirm('Reset all Sonata progress, flashcards, and XP? This cannot be undone.')) return;
    stopAllAudio();
    resetLabView();
    resetRoadmapView();
    resetState();
    applyTheme(getState().theme || 'light');
    syncTimbreSelectors(getState().timbre || 'piano');
    const sl = document.getElementById('sel-session-limit');
    if (sl) sl.value = String(getState().sessionLimit || 0);
    showToast('Progress reset', 'info');
    navigate('view-today');
  });

  navigate('view-today');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
