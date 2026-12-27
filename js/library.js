/**
 * Sonata — Library Deck Browser, Free-Play Piano, Backup I/O & Add Card Dialog
 */

import { getState, saveState, exportStateJSON, importStateJSON, showToast, isCardUnlocked } from './store.js';
import { getSyncCredentials, clearSyncCredentials, getLastSyncTime, syncSonataWithGist } from './sync.js';
import { isCardDue, createDefaultStats } from './fsrs.js';
import { renderPiano } from './piano.js';
import { playItemAudio } from './audio.js';
import { esc } from './utils.js';

let searchQ = '';
let activeDeck = 'all';

function renderCardsList(root) {
  const listEl = root.querySelector('#lib-cards-list');
  if (!listEl) return;
  const st = getState();
  const cards = (st.cards || []).filter(c => isCardUnlocked(c, st));
  const lockedCount = (st.cards || []).length - cards.length;
  const q = searchQ.trim().toLowerCase();
  const filtered = cards.filter(c => {
    if (activeDeck !== 'all' && c.deck !== activeDeck) return false;
    return !q || `${c.deck} ${c.front} ${c.back} ${c.desc || ''}`.toLowerCase().includes(q);
  });

  const emptyText = cards.length === 0 && lockedCount > 0
    ? `Complete lessons in Roadmap or Lab to unlock ${lockedCount} starter flashcards.`
    : 'No flashcards match your filter.';

  listEl.innerHTML = filtered.length ? filtered.map(c => `
    <div class="card-row">
      <div class="card-row-main">
        <strong>${esc(c.front)}</strong>
        <span>${esc(c.back)}</span>
      </div>
      <div class="card-row-actions">
        ${c.play ? `<button type="button" class="icon-btn" data-lib-play="${esc(c.id)}" aria-label="Play audio">♪</button>` : ''}
        <button type="button" class="icon-btn" data-lib-del="${esc(c.id)}" aria-label="Delete card">×</button>
      </div>
    </div>
  `).join('') : `<div class="empty-msg">${emptyText}</div>`;

  listEl.querySelectorAll('[data-lib-play]').forEach(b => b.addEventListener('click', () => {
    const card = cards.find(c => c.id === b.getAttribute('data-lib-play'));
    if (card?.play) playItemAudio(card.play);
  }));
  listEl.querySelectorAll('[data-lib-del]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-lib-del');
    const st = getState();
    st.cards = st.cards.filter(c => c.id !== id);
    if (id.startsWith('fc-')) {
      st.deletedStarterIds = [...new Set([...(st.deletedStarterIds || []), id])];
    }
    saveState();
    showToast('Card deleted', 'info');
    renderLibrary();
  }));
}

export function renderLibrary() {
  const root = document.getElementById('view-library');
  if (!root) return;
  const state = getState();
  const allCards = state.cards || [];
  const cards = allCards.filter(c => isCardUnlocked(c, state));
  const lockedCount = allCards.length - cards.length;

  const byDeck = new Map();
  for (const c of cards) {
    if (!byDeck.has(c.deck)) byDeck.set(c.deck, []);
    byDeck.get(c.deck).push(c);
  }
  if (activeDeck !== 'all' && !byDeck.has(activeDeck)) activeDeck = 'all';

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Library</h2>
        <p>${lockedCount > 0 ? `${cards.length} unlocked · ${lockedCount} unlock as you finish lessons.` : 'Browse your decks, test ideas on the piano, or back up your progress.'}</p>
      </div>
      <div class="lib-head-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-lib-sync">Sync</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-lib-export">Export</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-lib-import">Import</button>
        <input type="file" id="lib-import-file" accept="application/json" class="hidden">
        <button type="button" class="btn btn-primary btn-sm" id="btn-lib-add">+ Add card</button>
      </div>
    </div>

    <div class="deck-grid">
      ${[...byDeck.entries()].map(([deck, list]) => {
        const due = list.filter(c => isCardDue(c)).length;
        const isSel = activeDeck === deck;
        return `
          <button type="button" class="deck-card ${isSel ? 'is-selected' : ''}" data-deck-filter="${esc(deck)}">
            <div class="deck-card-head">
              <strong>${esc(deck)}</strong>
              <span class="pill-tag ${due ? 'is-warm' : 'is-sage'}">${due ? `${due} due` : 'Caught up'}</span>
            </div>
            <p class="deck-card-meta">${list.length} ${list.length === 1 ? 'card' : 'cards'}</p>
          </button>
        `;
      }).join('')}
    </div>

    <section class="piano-sandbox-card">
      <div class="deck-card-head">
        <strong>Free-Play Piano</strong>
        <span class="deck-card-meta"><span class="piano-hint-desktop">Click or focus &amp; use A–K keys (C4–B5)</span><span class="piano-hint-mobile">Swipe C4–B5 →</span></span>
      </div>
      <div id="library-piano-mount"></div>
    </section>

    <div class="lib-search-row">
      <input type="search" id="lib-search" value="${esc(searchQ)}" placeholder="Search flashcards…" aria-label="Search flashcards">
    </div>

    <div class="cards-list" id="lib-cards-list"></div>
  `;

  renderPiano(root.querySelector('#library-piano-mount'), { startMidi: 60, octaves: 2 });
  renderCardsList(root);

  root.querySelector('#btn-lib-sync')?.addEventListener('click', openSyncModal);
  root.querySelector('#btn-lib-add')?.addEventListener('click', openAddModal);

  // Search updates ONLY the cards list — preserves piano DOM & focus
  root.querySelector('#lib-search')?.addEventListener('input', e => {
    searchQ = e.target.value;
    renderCardsList(root);
  });

  root.querySelectorAll('[data-deck-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const deck = btn.getAttribute('data-deck-filter');
      activeDeck = activeDeck === deck ? 'all' : deck;
      renderLibrary();
    });
  });

  root.querySelector('#btn-lib-export')?.addEventListener('click', () => {
    const blob = new Blob([exportStateJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sonata-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup exported', 'success');
  });

  const fileInput = root.querySelector('#lib-import-file');
  root.querySelector('#btn-lib-import')?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      importStateJSON(await file.text());
      showToast('Backup restored!', 'success');
      renderLibrary();
    } catch {
      showToast('Invalid backup file', 'info');
    }
    fileInput.value = '';
  });
}

export function openAddModal() {
  document.getElementById('add-modal')?.classList.remove('hidden');
  document.getElementById('add-front')?.focus();
}

export function openSyncModal() {
  const modal = document.getElementById('sync-modal');
  if (!modal) return;
  const creds = getSyncCredentials();
  const last = getLastSyncTime();
  const patInp = document.getElementById('sync-pat');
  const gistInp = document.getElementById('sync-gist-id');
  const remChk = document.getElementById('sync-remember');
  const statusEl = document.getElementById('sync-status');
  if (patInp) patInp.value = creds.pat || '';
  if (gistInp) gistInp.value = creds.gistId || '';
  if (remChk) remChk.checked = Boolean(creds.remember);
  if (statusEl) statusEl.textContent = last ? `Last synced: ${new Date(last).toLocaleString()}` : 'Not synced yet.';
  modal.classList.remove('hidden');
  patInp?.focus();
}

export function initAddModal(onSaved = null) {
  const modal = document.getElementById('add-modal');
  const syncModal = document.getElementById('sync-modal');
  const close = () => modal?.classList.add('hidden');
  const closeSync = () => syncModal?.classList.add('hidden');
  document.getElementById('btn-close-add')?.addEventListener('click', close);
  document.getElementById('btn-close-sync')?.addEventListener('click', closeSync);
  modal?.addEventListener('click', e => { if (e.target === modal) close(); });
  syncModal?.addEventListener('click', e => { if (e.target === syncModal) closeSync(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (modal && !modal.classList.contains('hidden')) close();
      if (syncModal && !syncModal.classList.contains('hidden')) closeSync();
    }
  });
  document.getElementById('btn-sync-clear')?.addEventListener('click', () => {
    clearSyncCredentials();
    const patInp = document.getElementById('sync-pat');
    const gistInp = document.getElementById('sync-gist-id');
    const statusEl = document.getElementById('sync-status');
    if (patInp) patInp.value = '';
    if (gistInp) gistInp.value = '';
    if (statusEl) statusEl.textContent = 'Credentials cleared.';
    showToast('Sync credentials cleared', 'info');
  });
  document.getElementById('sync-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = document.getElementById('btn-sync-now');
    const statusEl = document.getElementById('sync-status');
    const pat = document.getElementById('sync-pat').value.trim();
    const gistId = document.getElementById('sync-gist-id').value.trim();
    const remember = Boolean(document.getElementById('sync-remember').checked);
    if (btn) btn.disabled = true;
    if (statusEl) statusEl.textContent = 'Syncing with GitHub…';
    try {
      const res = await syncSonataWithGist({ pat, gistId, remember });
      const gistInp = document.getElementById('sync-gist-id');
      if (gistInp) gistInp.value = res.gistId;
      if (statusEl) statusEl.textContent = `Synced at ${new Date(res.syncedAt).toLocaleTimeString()} · Gist ${res.gistId.slice(0, 8)}…`;
      showToast(res.mergedFromRemote ? 'Merged & synced with GitHub!' : 'Created private Gist & synced!', 'success');
      if (typeof onSaved === 'function') onSaved();
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message || 'Sync failed.';
      showToast(err.message || 'Sync failed', 'info');
    } finally {
      if (btn) btn.disabled = false;
    }
  });
  document.getElementById('add-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const front = document.getElementById('add-front').value.trim();
    const back = document.getElementById('add-back').value.trim();
    const deck = document.getElementById('add-deck').value.trim() || 'Harmony';
    const desc = document.getElementById('add-desc').value.trim();
    if (!front || !back) return;
    const state = getState();
    state.cards.unshift({ id: `card-${Date.now()}`, deck, front, back, desc, stats: createDefaultStats() });
    saveState();
    e.target.reset();
    close();
    showToast(`Added to ${deck}`, 'success');
    if (typeof onSaved === 'function') onSaved();
  });
}
