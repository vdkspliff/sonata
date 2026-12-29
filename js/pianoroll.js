/**
 * Sonata — Lightweight DAW Piano Roll Visual Renderer (zero dependencies)
 * Displays notes/chords/scales horizontally like a MIDI clip (semitone rows x step columns).
 */

import { isBlackKey, midiToNoteName } from './theory.js';
import { esc } from './utils.js';

/**
 * Renders a compact DAW-style horizontal piano roll inside `container`.
 */
export function renderPianoRoll(container, {
  highlights = [],
  selected = new Set(),
  rootMidi = null,
  startMidi = 60,
  octaves = 1,
  preferFlats = false,
  stacked = false
} = {}) {
  if (!container) return;
  const activeSet = new Set([...highlights, ...selected]);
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

  const ordered = stacked ? [noteList] : noteList.map(m => [m]);
  const cols = Math.max(4, ordered.length || 4);

  // Map each midi note to which column(s) it occupies
  const hitsByMidi = new Map();
  ordered.forEach((group, colIdx) => {
    for (const m of group) {
      if (!hitsByMidi.has(m)) hitsByMidi.set(m, new Set());
      hitsByMidi.get(m).add(colIdx);
    }
  });

  const rowsHtml = rows.map(m => {
    const black = isBlackKey(m);
    const label = midiToNoteName(m, { preferFlats, withOctave: m % 12 === 0 });
    const hits = hitsByMidi.get(m);
    const cells = Array.from({ length: cols }, (_, c) => {
      const isHit = hits?.has(c);
      const isRoot = isHit && rootMidi !== null && m === rootMidi;
      return `<div class="pr-cell ${isHit ? 'is-note' : ''} ${isRoot ? 'is-root' : ''}">${isHit ? `<span>${esc(midiToNoteName(m, { preferFlats }))}</span>` : ''}</div>`;
    }).join('');

    return `
      <div class="pr-row ${black ? 'is-black-row' : ''}">
        <div class="pr-label ${black ? 'is-black-label' : ''}">${esc(label)}</div>
        <div class="pr-track" style="grid-template-columns:repeat(${cols}, minmax(0, 1fr));">${cells}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `<div class="pr-grid" role="img" aria-label="DAW piano roll view">${rowsHtml}</div>`;
}
