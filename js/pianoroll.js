/**
 * Sonata — Lightweight DAW Piano Roll Visual Renderer (zero dependencies)
 * Displays notes/chords/scales horizontally like a MIDI clip (semitone rows x step columns).
 */

import { isBlackKey, midiToNoteName, pitchClass } from './theory.js';
import { esc } from './utils.js';

/**
 * Renders a compact DAW-style horizontal piano roll inside `container`.
 */
export function renderPianoRoll(container, {
  highlights = [],
  events = null,
  accentMidis = [],
  selected = new Set(),
  rootMidi = null,
  startMidi = 60,
  octaves = 1,
  preferFlats = false,
  noteLabels = null,
  stacked = false
} = {}) {
  if (!container) return;
  const accentSet = new Set(accentMidis);
  const eventNotes = Array.isArray(events) ? events.flat() : [];
  const activeSet = new Set([...highlights, ...selected, ...eventNotes]);
  const noteList = [...activeSet].sort((a, b) => a - b);

  // Determine vertical pitch range covering either the configured keyboard or all active notes
  let minM = startMidi;
  let maxM = startMidi + octaves * 12;
  if (noteList.length) {
    minM = Math.min(minM, Math.min(...noteList));
    maxM = Math.max(maxM, Math.max(...noteList));
  }
  // Keep vertical height compact & musical (at least 1 octave)
  if (maxM - minM < 12) maxM = minM + 12;

  const rows = [];
  for (let m = maxM; m >= minM; m--) rows.push(m);

  const ordered = Array.isArray(events) && events.length
    ? events
    : (stacked ? [noteList] : noteList.map(m => [m]));
  const cols = Math.max(ordered.length || 1, 1);

  // Map each midi note to which column(s) it occupies
  const hitsByMidi = new Map();
  ordered.forEach((group, colIdx) => {
    for (const m of group) {
      if (!hitsByMidi.has(m)) hitsByMidi.set(m, new Set());
      hitsByMidi.get(m).add(colIdx);
    }
  });

  const nameFor = (m) => (noteLabels && noteLabels[m] !== undefined) ? noteLabels[m] : midiToNoteName(m, { preferFlats });
  const labelFor = (m) => {
    if (noteLabels && noteLabels[m] !== undefined) {
      const custom = String(noteLabels[m]);
      // Keep octave suffix on literal 'C' rows while preserving enharmonic labels like B♯ / D𝄫
      if (pitchClass(m) === 0 && custom === 'C') return `${custom}${Math.floor(m / 12) - 1}`;
      return custom;
    }
    return pitchClass(m) === 0 ? midiToNoteName(m, { preferFlats, withOctave: true }) : nameFor(m);
  };

  const rowsHtml = rows.map(m => {
    const black = isBlackKey(m);
    const label = labelFor(m);
    const hits = hitsByMidi.get(m);
    const cells = Array.from({ length: cols }, (_, c) => {
      const isHit = hits?.has(c);
      const isRoot = isHit && rootMidi !== null && m === rootMidi;
      const isAcc = isHit && accentSet.has(m);
      return `<div class="pr-cell ${isHit ? 'is-note' : ''} ${isRoot ? 'is-root' : ''} ${isAcc ? 'is-accent' : ''}" data-pr-col="${c}">${isHit ? `<span>${esc(nameFor(m))}</span>` : ''}</div>`;
    }).join('');

    return `
      <div class="pr-row ${black ? 'is-black-row' : ''}">
        <div class="pr-label ${black ? 'is-black-label' : ''}">${esc(label)}</div>
        <div class="pr-track" style="grid-template-columns:repeat(${cols}, minmax(0, 1fr));">${cells}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `<div class="pr-grid" role="img" aria-label="DAW piano roll view">${rowsHtml}</div>`;

  // Center tall scrollable rolls (e.g. C2–D5 three-lane voicings) around active notes
  const grid = container.querySelector?.('.pr-grid');
  if (grid && noteList.length && grid.scrollHeight > grid.clientHeight) {
    const midMidi = Math.round((noteList[0] + noteList[noteList.length - 1]) / 2);
    const centerIdx = Math.max(0, rows.indexOf(midMidi));
    const rowHeight = grid.scrollHeight / Math.max(1, rows.length);
    grid.scrollTop = Math.max(0, Math.round(centerIdx * rowHeight - grid.clientHeight / 2 + rowHeight / 2));
  }
}

/**
 * Highlights the active time column during live audio playback.
 */
export function highlightPianoRollStep(container, stepIdx = -1) {
  if (!container) return;
  container.querySelectorAll('.pr-cell.is-playing-col').forEach(el => el.classList.remove('is-playing-col'));
  if (stepIdx < 0) return;
  container.querySelectorAll(`.pr-cell[data-pr-col="${stepIdx}"]`).forEach(el => el.classList.add('is-playing-col'));
}
