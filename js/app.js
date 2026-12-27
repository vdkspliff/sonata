/**
 * Sonata — Main Application Orchestrator & Router (DAG root)
 */

import { getState, saveState, resetState, subscribe, showToast, isCardUnlocked } from './store.js';
import { renderToday, isStudying, exitStudy, handleStudyKeydown } from './study.js';
import { renderLab, resetLabView } from './lab.js';
import { renderEar, handleEarKeydown } from './ear.js';
import { renderRoadmap, openTopicLesson, resetRoadmapView } from './roadmap.js';
import { renderLibrary, initAddModal, openAddModal, openSyncModal } from './library.js';
import { stopAllAudio } from './audio.js';
import { isCardDue } from './fsrs.js';

const VIEWS = ['view-today', 'view-lab', 'view-ear', 'view-roadmap', 'view-library'];
let currentView = 'view-today';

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
  currentView = viewId;

  for (const id of VIEWS) {
    document.getElementById(id)?.classList.toggle('active', id === viewId);
  }
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
  });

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
  applyTheme(getState().theme || 'light');
  subscribe(updateDueBadge);

  initAddModal(() => {
    if (currentView === 'view-library') renderLibrary();
    else if (currentView === 'view-today') renderToday();
  });

  window.addEventListener('sonata:navigate', e => {
    if (e.detail?.viewId) navigate(e.detail.viewId, e.detail);
  });

  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-view]');
    if (nav) navigate(nav.getAttribute('data-view'));
  });

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (currentView === 'view-today' && isStudying()) handleStudyKeydown(e);
    else if (currentView === 'view-ear') handleEarKeydown(e);
  });

  document.getElementById('btn-sidebar-add')?.addEventListener('click', openAddModal);
  document.getElementById('btn-mobile-add')?.addEventListener('click', openAddModal);
  document.getElementById('btn-nav-sync')?.addEventListener('click', openSyncModal);
  document.getElementById('btn-mobile-sync')?.addEventListener('click', openSyncModal);
  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-mobile-theme')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-logo-home')?.addEventListener('click', () => navigate('view-today'));
  document.getElementById('btn-mobile-home')?.addEventListener('click', () => navigate('view-today'));

  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    if (!window.confirm('Reset all Sonata progress, flashcards, and XP? This cannot be undone.')) return;
    stopAllAudio();
    resetLabView();
    resetRoadmapView();
    resetState();
    applyTheme(getState().theme || 'light');
    showToast('Progress reset', 'info');
    navigate('view-today');
  });

  navigate('view-today');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
