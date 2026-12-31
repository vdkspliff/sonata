/**
 * Sonata — Interactive Playable Piano (Sustain, Scroll Guard & QWERTY Support)
 */

import { isBlackKey, midiToNoteName, pitchClass } from './theory.js';
import { playNote, needsAudioUnlock, onAudioRunning } from './audio.js';
import { esc } from './utils.js';

// Desktop physical-key mapping (layout-independent across Cyrillic, Japanese IME, etc.) starting from C
const QWERTY_OFFSETS = {
  KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6,
  KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11, KeyK: 12
};

const WHITE_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);

/**
 * White-key boundary auto-framing: keeps black-key 2/3 clusters unbroken,
 * guarantees >= 12-semitone span, and never clips leading/trailing black keys.
 */
export function computeWhiteKeyFrame(midis = []) {
  if (!midis.length) return { startMidi: 60, endMidi: 72 };
  let lo = Math.min(...midis);
  let hi = Math.max(...midis);

  // Snap lo down to a white key; pull D/G/A left onto C/F to keep black-key groups intact
  while (!WHITE_PCS.has(((lo % 12) + 12) % 12)) lo--;
  const loPc = ((lo % 12) + 12) % 12;
  if (loPc === 2 || loPc === 7) lo -= 2;
  else if (loPc === 9) lo -= 4; // pull A left onto F to keep the F#-G#-A# group intact

  // Snap hi up to a white key with at least 12-semitone span
  if (hi - lo < 12) hi = lo + 12;
  while (!WHITE_PCS.has(((hi % 12) + 12) % 12)) hi++;
  const hiPc = ((hi % 12) + 12) % 12;
  if (hiPc === 2) hi += 2;
  else if (hiPc === 7) hi += 4;
  else if (hiPc === 9) hi += 2;

  return { startMidi: lo, endMidi: hi };
}

export function renderPiano(container, {
  startMidi = 60,
  endMidi = null,
  octaves = 2,
  highlights = [],
  accentMidis = [],
  heldMidis = [],
  hintMidi = null,
  rootMidi = null,
  interactive = false,
  selected = new Set(),
  showLabels = true,
  preferFlats = false,
  noteLabels = null,
  includeTop = false,
  timbre = null,
  onKeyPress = null
} = {}) {
  if (!container) return;
  const computedEnd = endMidi !== null ? endMidi : startMidi + octaves * 12;
  const highlightSet = new Set(highlights);
  const accentSet = new Set(accentMidis);
  const heldSet = new Set(heldMidis);
  const needTop = endMidi !== null
    || includeTop
    || highlightSet.has(computedEnd)
    || accentSet.has(computedEnd)
    || heldSet.has(computedEnd)
    || selected.has(computedEnd)
    || rootMidi === computedEnd;
  const loopEnd = needTop ? computedEnd + 1 : computedEnd;
  const whites = [];
  const blacks = [];

  for (let m = startMidi; m < loopEnd; m++) {
    if (isBlackKey(m)) blacks.push(m);
    else whites.push(m);
  }
  // Never render a leading/trailing black key outside the visible white-key boundary
  const firstWhiteMidi = whites.length ? whites[0] : startMidi;
  const lastWhiteMidi = whites.length ? whites[whites.length - 1] : -1;
  const safeBlacks = blacks.filter(m => m > firstWhiteMidi && m < lastWhiteMidi);

  const whiteWidthPct = 100 / Math.max(1, whites.length);
  const blackWidthPct = whiteWidthPct * 0.62;
  const whiteIndexByMidi = new Map(whites.map((m, i) => [m, i]));

  const keyLabel = (m, opts) => {
    if (noteLabels && noteLabels[m] !== undefined) return noteLabels[m];
    return midiToNoteName(m, opts);
  };

  const isScrollable = whites.length >= 14;

  const renderKeyLabel = (m, isRoot, isHi, isAcc, isHeld, isSel, isWhite) => {
    if (!showLabels) return '';
    const show = isWhite ? (pitchClass(m) === 0 || isHi || isAcc || isHeld || isRoot || isSel) : (isHi || isAcc || isHeld || isRoot || isSel);
    return show ? `<span class="piano-key-label">${esc(keyLabel(m, { preferFlats }))}</span>` : '';
  };

  const whiteHtml = whites.map(m => {
    const isRoot = rootMidi !== null && m === rootMidi;
    const isHi = highlightSet.has(m);
    const isAcc = accentSet.has(m);
    const isHeld = heldSet.has(m);
    const isHint = hintMidi !== null && m === hintMidi;
    const isSel = selected.has(m);
    const cls = ['piano-key', 'is-white', isRoot && 'is-root', isHi && 'is-highlight', isAcc && 'is-accent', isHeld && 'is-held', isHint && 'is-hint-pulse', isSel && 'is-selected'].filter(Boolean).join(' ');
    const pressedAttr = interactive ? ` aria-pressed="${isSel ? 'true' : 'false'}"` : '';
    return `<button type="button" class="${cls}" data-midi="${m}" aria-label="${midiToNoteName(m, { preferFlats, withOctave: true })}"${pressedAttr}>${renderKeyLabel(m, isRoot, isHi, isAcc, isHeld, isSel, true)}</button>`;
  }).join('');

  const blackHtml = safeBlacks.map(m => {
    const prevWhiteIdx = whiteIndexByMidi.get(m - 1);
    const leftPct = (prevWhiteIdx + 1) * whiteWidthPct - blackWidthPct / 2;
    const isRoot = rootMidi !== null && m === rootMidi;
    const isHi = highlightSet.has(m);
    const isAcc = accentSet.has(m);
    const isHeld = heldSet.has(m);
    const isHint = hintMidi !== null && m === hintMidi;
    const isSel = selected.has(m);
    const cls = ['piano-key', 'is-black', isRoot && 'is-root', isHi && 'is-highlight', isAcc && 'is-accent', isHeld && 'is-held', isHint && 'is-hint-pulse', isSel && 'is-selected'].filter(Boolean).join(' ');
    const pressedAttr = interactive ? ` aria-pressed="${isSel ? 'true' : 'false'}"` : '';
    return `<button type="button" class="${cls}" data-midi="${m}" style="left:${leftPct.toFixed(3)}%;width:${blackWidthPct.toFixed(3)}%;" aria-label="${midiToNoteName(m, { preferFlats, withOctave: true })}"${pressedAttr}>${renderKeyLabel(m, isRoot, isHi, isAcc, isHeld, isSel, false)}</button>`;
  }).join('');

  container.innerHTML = `
    <div class="piano-scroll ${isScrollable ? 'is-scrollable' : ''}">
      <div class="piano-shell" data-octaves="${octaves}" tabindex="0" role="group" aria-label="Interactive piano keyboard">
        <div class="piano-whites">${whiteHtml}</div>
        <div class="piano-blacks">${blackHtml}</div>
      </div>
    </div>
  `;

  const activeReleases = new Map();
  let pendingTouchNote = null;

  const updateKeyVisual = (btn, midi) => {
    const isSel = selected.has(midi);
    btn.classList.toggle('is-selected', isSel);
    if (interactive) btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    const isRoot = rootMidi !== null && midi === rootMidi;
    const isHi = highlightSet.has(midi);
    const isAcc = accentSet.has(midi);
    const isHeld = heldSet.has(midi);
    const isWhite = btn.classList.contains('is-white');
    btn.innerHTML = renderKeyLabel(midi, isRoot, isHi, isAcc, isHeld, isSel, isWhite);
  };

  const pressKey = (btn, sustain = false, { deferAudioToTouchend = false } = {}) => {
    const midi = Number(btn.getAttribute('data-midi'));
    if (activeReleases.has(midi)) {
      activeReleases.get(midi)();
      activeReleases.delete(midi);
    }
    if (deferAudioToTouchend) {
      pendingTouchNote = { btn, midi };
    } else {
      pendingTouchNote = null;
      const release = playNote(midi, { duration: 0.9, velocity: 0.85, sustain, timbre });
      if (sustain) activeReleases.set(midi, release);
    }

    btn.classList.add('is-pressed');
    if (!sustain) setTimeout(() => btn.classList.remove('is-pressed'), 150);

    if (interactive) {
      if (selected.has(midi)) selected.delete(midi);
      else selected.add(midi);
      updateKeyVisual(btn, midi);
    }
    if (typeof onKeyPress === 'function') onKeyPress(midi, selected);
  };

  const flushPendingTouchNote = (btn) => {
    if (!pendingTouchNote || pendingTouchNote.btn !== btn) return;
    const { midi } = pendingTouchNote;
    pendingTouchNote = null;
    playNote(midi, { duration: 0.9, velocity: 0.85, sustain: false, timbre });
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

      const deferToTouchend = e.pointerType === 'touch' && needsAudioUnlock();
      if (e.pointerType === 'touch' && isScrollable) {
        // Brief 40ms guard: swipes scroll cleanly, while holding sustains immediately
        holdTimer = setTimeout(() => {
          holdTimer = null;
          if (!moved) {
            touchStarted = true;
            pressKey(btn, !interactive && !deferToTouchend, { deferAudioToTouchend: deferToTouchend });
          }
        }, 40);
        return;
      }
      touchStarted = true;
      pressKey(btn, !interactive && !deferToTouchend, { deferAudioToTouchend: deferToTouchend });
    });

    btn.addEventListener('pointermove', e => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
        moved = true;
        clearHoldTimer();
        if (pendingTouchNote?.btn === btn) pendingTouchNote = null;
        if (touchStarted) releaseKey(btn);
      }
    });

    // Bubble-phase touchend runs AFTER window capture onGesture unlocks/recreates AudioContext on iOS
    btn.addEventListener('touchend', () => {
      flushPendingTouchNote(btn);
    });

    btn.addEventListener('pointerup', e => {
      clearHoldTimer();
      flushPendingTouchNote(btn);
      if (e.pointerType === 'touch' && isScrollable && !touchStarted && !moved) {
        pressKey(btn, false);
      } else {
        releaseKey(btn);
      }
      touchStarted = false;
    });

    btn.addEventListener('pointercancel', () => {
      clearHoldTimer();
      if (pendingTouchNote?.btn === btn) pendingTouchNote = null;
      touchStarted = false;
      releaseKey(btn);
    });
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
    const offset = QWERTY_OFFSETS[e.code];
    if (offset === undefined) return;
    const btn = shell.querySelector(`.piano-key[data-midi="${firstC + offset}"]`);
    if (btn) pressKey(btn, false);
  });
}

/**
 * Pulses currently sounding MIDI notes in real time without rebuilding the DOM.
 */
export function highlightPianoPlaying(container, activeMidis = []) {
  if (!container) return;
  container.querySelectorAll('.piano-key.is-playing').forEach(el => el.classList.remove('is-playing'));
  for (const m of activeMidis) {
    container.querySelector(`.piano-key[data-midi="${m}"]`)?.classList.add('is-playing');
  }
}

const playbackTimersByEl = new WeakMap();
const activePlaybackEntries = new Set();

/**
 * Converts a playback payload into timed note groups matching js/audio.js defaults.
 */
export function derivePlayEvents(play) {
  if (!play) return [];
  if (play.kind === 'chord' && Array.isArray(play.midis)) return [play.midis];
  if (play.kind === 'interval' && Array.isArray(play.midis)) {
    if (play.melodic === false) return [play.midis];
    const seq = play.descending && play.midis.length === 2 ? [play.midis[1], play.midis[0]] : play.midis;
    return seq.map(m => [m]);
  }
  if (play.kind === 'scale' && Array.isArray(play.midis)) return play.midis.map(m => [m]);
  if (play.kind === 'progression' && Array.isArray(play.chords)) return play.chords;
  if (play.kind === 'degree') {
    const rootMidi = play.rootMidi ?? 60;
    const semitones = play.semitones ?? 0;
    return [[rootMidi - 12, rootMidi, rootMidi + 7], [rootMidi + semitones]];
  }
  return [];
}

/**
 * Returns timed { offsetMs, group } frames synchronized to js/audio.js scheduling.
 */
export function buildPlaySchedule(play) {
  const events = derivePlayEvents(play);
  if (!events.length) return { frames: [], endMs: 0 };

  if (play.kind === 'degree') {
    return {
      frames: [
        { offsetMs: 80, group: events[0] },
        { offsetMs: 950, group: events[1] }
      ],
      endMs: 2050
    };
  }

  const stepMs = play.kind === 'progression'
    ? (play.beat ?? 0.88) * 1000
    : (play.kind === 'scale'
      ? (play.step ?? 0.23) * 1000
      : (play.kind === 'interval' && play.melodic !== false
        ? (play.gap ?? 0.55) * 1000
        : 0));
  const tailMs = play.kind === 'progression'
    ? (play.beat ?? 0.88) * 940
    : (play.kind === 'scale'
      ? Math.max(200, (play.step ?? 0.23) * 1150)
      : (play.kind === 'interval' && play.melodic !== false
        ? Math.max(280, (play.gap ?? 0.55) * 1000 - 30)
        : 1200));

  const frames = events.map((group, i) => ({
    offsetMs: Math.round(i * stepMs),
    group
  }));
  const endMs = Math.round((events.length - 1) * stepMs + tailMs);
  return { frames, endMs };
}

export function clearPianoPlayback(container) {
  if (!container) return;
  const entry = playbackTimersByEl.get(container);
  if (entry) {
    entry.cancelWait?.();
    for (const t of entry.timers) clearTimeout(t);
    activePlaybackEntries.delete(entry);
    playbackTimersByEl.delete(container);
  }
  highlightPianoPlaying(container, []);
}

export function clearAllPianoPlayback() {
  for (const entry of activePlaybackEntries) {
    entry.cancelWait?.();
    for (const t of entry.timers) clearTimeout(t);
    if (entry.onClear) entry.onClear();
    else highlightPianoPlaying(entry.container, []);
    playbackTimersByEl.delete(entry.container);
  }
  activePlaybackEntries.clear();
}

/**
 * Animates piano keys (or custom `onStep`) in sync with `play`.
 */
export function syncPianoPlayback(container, play, { onStep = null, onClear = null } = {}) {
  if (!container || !play) return;
  clearPianoPlayback(container);
  const { frames, endMs } = buildPlaySchedule(play);
  if (!frames.length) return;

  const entry = { container, timers: [], onClear, cancelWait: null };
  playbackTimersByEl.set(container, entry);
  activePlaybackEntries.add(entry);

  const isDetached = () => container.isConnected === false;

  const startSchedule = () => {
    if (playbackTimersByEl.get(container) !== entry) return;
    if (isDetached()) { clearPianoPlayback(container); return; }
    entry.cancelWait = null;

    frames.forEach(({ offsetMs, group }, i) => {
      const run = () => {
        if (playbackTimersByEl.get(container) !== entry) return;
        if (isDetached()) { clearPianoPlayback(container); return; }
        if (onStep) onStep(i, group);
        else highlightPianoPlaying(container, group);
      };
      if (offsetMs === 0) run();
      else entry.timers.push(setTimeout(run, offsetMs));
    });

    entry.timers.push(setTimeout(() => {
      if (playbackTimersByEl.get(container) !== entry) return;
      if (!isDetached()) {
        if (onClear) onClear();
        else highlightPianoPlaying(container, []);
      }
      activePlaybackEntries.delete(entry);
      playbackTimersByEl.delete(container);
    }, endMs));
  };

  entry.cancelWait = onAudioRunning(startSchedule);
}
