/**
 * Sonata — Interactive Playable Piano (Sustain, Scroll Guard & QWERTY Support)
 */

import { isBlackKey, midiToNoteName, pitchClass } from './theory.js';
import { playNote } from './audio.js';

// Desktop QWERTY mapping starting from C (1 octave + C5)
const QWERTY_OFFSETS = {
  a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12
};

export function renderPiano(container, {
  startMidi = 60,
  octaves = 2,
  highlights = [],
  rootMidi = null,
  interactive = false,
  selected = new Set(),
  showLabels = true,
  preferFlats = false,
  noteLabels = null,
  includeTop = false,
  onKeyPress = null
} = {}) {
  if (!container) return;
  const endMidi = startMidi + octaves * 12;
  const highlightSet = new Set(highlights);
  const needTop = includeTop || highlightSet.has(endMidi) || selected.has(endMidi) || rootMidi === endMidi;
  const loopEnd = needTop ? endMidi + 1 : endMidi;
  const whites = [];
  const blacks = [];

  for (let m = startMidi; m < loopEnd; m++) {
    if (isBlackKey(m)) blacks.push(m);
    else whites.push(m);
  }

  const whiteWidthPct = 100 / whites.length;
  const blackWidthPct = whiteWidthPct * 0.62;
  const whiteIndexByMidi = new Map(whites.map((m, i) => [m, i]));

  const keyLabel = (m, opts) => {
    if (noteLabels && noteLabels[m] !== undefined) return noteLabels[m];
    return midiToNoteName(m, opts);
  };

  const renderKeyLabel = (m, isRoot, isHi, isSel, isWhite) => {
    if (!showLabels) return '';
    const show = isWhite ? (pitchClass(m) === 0 || isHi || isRoot || isSel) : (isHi || isRoot || isSel);
    return show ? `<span class="piano-key-label">${keyLabel(m, { preferFlats })}</span>` : '';
  };

  const whiteHtml = whites.map(m => {
    const isRoot = rootMidi !== null && m === rootMidi;
    const isHi = highlightSet.has(m);
    const isSel = selected.has(m);
    const cls = ['piano-key', 'is-white', isRoot && 'is-root', isHi && 'is-highlight', isSel && 'is-selected'].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-midi="${m}" aria-label="${midiToNoteName(m, { preferFlats, withOctave: true })}">${renderKeyLabel(m, isRoot, isHi, isSel, true)}</button>`;
  }).join('');

  const blackHtml = blacks.map(m => {
    const prevWhiteIdx = whiteIndexByMidi.get(m - 1);
    const leftPct = (prevWhiteIdx + 1) * whiteWidthPct - blackWidthPct / 2;
    const isRoot = rootMidi !== null && m === rootMidi;
    const isHi = highlightSet.has(m);
    const isSel = selected.has(m);
    const cls = ['piano-key', 'is-black', isRoot && 'is-root', isHi && 'is-highlight', isSel && 'is-selected'].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-midi="${m}" style="left:${leftPct.toFixed(3)}%;width:${blackWidthPct.toFixed(3)}%;" aria-label="${midiToNoteName(m, { preferFlats, withOctave: true })}">${renderKeyLabel(m, isRoot, isHi, isSel, false)}</button>`;
  }).join('');

  container.innerHTML = `
    <div class="piano-scroll ${octaves >= 2 ? 'is-scrollable' : ''}">
      <div class="piano-shell" data-octaves="${octaves}" tabindex="0" role="group" aria-label="Interactive piano keyboard">
        <div class="piano-whites">${whiteHtml}</div>
        <div class="piano-blacks">${blackHtml}</div>
      </div>
    </div>
  `;

  const activeReleases = new Map();

  const updateKeyVisual = (btn, midi) => {
    const isSel = selected.has(midi);
    btn.classList.toggle('is-selected', isSel);
    const isRoot = rootMidi !== null && midi === rootMidi;
    const isHi = highlightSet.has(midi);
    const isWhite = btn.classList.contains('is-white');
    btn.innerHTML = renderKeyLabel(midi, isRoot, isHi, isSel, isWhite);
  };

  const pressKey = (btn, sustain = false) => {
    const midi = Number(btn.getAttribute('data-midi'));
    if (activeReleases.has(midi)) {
      activeReleases.get(midi)();
      activeReleases.delete(midi);
    }
    const release = playNote(midi, { duration: 0.9, velocity: 0.85, sustain });
    if (sustain) activeReleases.set(midi, release);

    btn.classList.add('is-pressed');
    if (!sustain) setTimeout(() => btn.classList.remove('is-pressed'), 150);

    if (interactive) {
      if (selected.has(midi)) selected.delete(midi);
      else selected.add(midi);
      updateKeyVisual(btn, midi);
    }
    if (typeof onKeyPress === 'function') onKeyPress(midi, selected);
  };

  const releaseKey = (btn) => {
    const midi = Number(btn.getAttribute('data-midi'));
    btn.classList.remove('is-pressed');
    const rel = activeReleases.get(midi);
    if (rel) {
      rel();
      activeReleases.delete(midi);
    }
  };

  container.querySelectorAll('.piano-key').forEach(btn => {
    let startX = 0;
    let startY = 0;
    let moved = false;
    let touchStarted = false;
    let holdTimer = null;

    const clearHoldTimer = () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
    };

    btn.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      startX = e.clientX;
      startY = e.clientY;
      moved = false;
      touchStarted = false;
      clearHoldTimer();

      if (e.pointerType === 'touch' && octaves >= 2) {
        // Brief 40ms guard: swipes scroll cleanly, while holding sustains immediately
        holdTimer = setTimeout(() => {
          holdTimer = null;
          if (!moved) {
            touchStarted = true;
            pressKey(btn, !interactive);
          }
        }, 40);
        return;
      }
      touchStarted = true;
      pressKey(btn, !interactive);
    });

    btn.addEventListener('pointermove', e => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
        moved = true;
        clearHoldTimer();
        if (touchStarted) releaseKey(btn);
      }
    });

    btn.addEventListener('pointerup', e => {
      clearHoldTimer();
      if (e.pointerType === 'touch' && octaves >= 2 && !touchStarted && !moved) {
        pressKey(btn, false);
      } else {
        releaseKey(btn);
      }
      touchStarted = false;
    });

    btn.addEventListener('pointercancel', () => { clearHoldTimer(); touchStarted = false; releaseKey(btn); });
    btn.addEventListener('pointerleave', () => { clearHoldTimer(); touchStarted = false; releaseKey(btn); });
    btn.addEventListener('contextmenu', e => e.preventDefault());

    // Keyboard activation (Enter/Space) only — never double-fires on pointer release
    btn.addEventListener('click', e => {
      if (e.detail !== 0) return;
      pressKey(btn, false);
    });
  });

  // QWERTY playing anchored to the lowest C on the keyboard
  const shell = container.querySelector('.piano-shell');
  const firstC = startMidi + ((12 - pitchClass(startMidi)) % 12);
  shell?.addEventListener('keydown', e => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const offset = QWERTY_OFFSETS[e.key.toLowerCase()];
    if (offset === undefined) return;
    const btn = shell.querySelector(`.piano-key[data-midi="${firstC + offset}"]`);
    if (btn) pressKey(btn, false);
  });
}
