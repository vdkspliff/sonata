/**
 * Sonata — Polyphonic Web Audio Felt-Piano Synth & Precision Scheduler
 * - Accurate ctx.currentTime scheduling for progressions, scales, and rhythms
 * - Active voice tracking with click-free 18ms fade-out on stopAllAudio()
 * - Master DynamicsCompressorNode to prevent polyphonic clipping
 * - iOS 17+ audioSession.type = 'playback' + 'interrupted' state recovery
 */

import { midiToFreq } from './theory.js';
import { clamp } from './utils.js';

export const TIMBRES = [
  { id: 'piano',  label: 'Felt Piano' },
  { id: 'epiano', label: 'Electric Piano' },
  { id: 'pad',    label: 'Shoegaze Pad' },
  { id: 'guitar', label: 'Driven Guitar' }
];

let currentTimbre = 'piano';
let ctx = null;
let masterBus = null;
let reverbSend = null;
let hammerBuffer = null;
let driveCurve = null;
let unlockBound = false;
const activeVoices = new Set(); // Set<{ gain: GainNode, startTime: number, stop: () => void, disconnect: () => void }>

export function getTimbre() {
  return currentTimbre;
}

export function setTimbre(id) {
  if (TIMBRES.some(t => t.id === id)) {
    currentTimbre = id;
    if (reverbSend && ctx) {
      const target = id === 'pad' ? 0.44 : (id === 'epiano' ? 0.28 : (id === 'guitar' ? 0.20 : 0.22));
      reverbSend.gain.setTargetAtTime(target, ctx.currentTime, 0.04);
    }
  }
}

function makeDriveCurve(amount = 18) {
  const n = 256;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

function createRoomImpulse(audio, duration = 1.35, decay = 2.8) {
  const rate = audio.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = audio.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      // Warm gentle decay tail (skip extreme early spikes)
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
  }
  return impulse;
}

function createHammerBuffer(audio) {
  const length = Math.floor(audio.sampleRate * 0.035);
  const buf = audio.createBuffer(1, length, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.2);
  }
  return buf;
}

function configureAudioSession() {
  try {
    if (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type !== 'playback') {
      navigator.audioSession.type = 'playback';
    }
  } catch {
    // Unsupported browser
  }
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  configureAudioSession();
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!ctx) {
    ctx = new AudioCtx();
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;

    masterBus = ctx.createGain();
    masterBus.gain.value = 0.34;
    masterBus.connect(compressor);

    // Subtle stereo room reverb bus (piano notes send here; metronome clicks stay dry)
    const convolver = ctx.createConvolver();
    convolver.buffer = createRoomImpulse(ctx);
    const reverbFilter = ctx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.value = 2600;
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.22;
    reverbSend.connect(convolver);
    convolver.connect(reverbFilter);
    reverbFilter.connect(compressor);

    hammerBuffer = createHammerBuffer(ctx);
    driveCurve = makeDriveCurve(22);
    compressor.connect(ctx.destination);
  }
  if (ctx.state !== 'running') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function unlockAudio() {
  const audio = ensureContext();
  if (!audio) return;
  try {
    if (audio.state !== 'running') audio.resume().catch(() => {});
    const buffer = audio.createBuffer(1, 1, audio.sampleRate || 22050);
    const src = audio.createBufferSource();
    src.buffer = buffer;
    src.connect(audio.destination);
    src.start(0);
  } catch {
    // Ignore unlock errors
  }
}

if (typeof window !== 'undefined' && !unlockBound) {
  unlockBound = true;
  const onFirstGesture = () => {
    unlockAudio();
    if (ctx && ctx.state === 'running') {
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('touchstart', onFirstGesture, true);
      window.removeEventListener('click', onFirstGesture, true);
    }
  };
  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('click', onFirstGesture, { capture: true, passive: true });
}

/**
 * Immediately fades out and cancels all currently playing & scheduled voices.
 */
export function stopAllAudio() {
  if (!ctx) {
    activeVoices.clear();
    return;
  }
  const now = ctx.currentTime;
  for (const voice of activeVoices) {
    try {
      if (voice.startTime > now) {
        voice.disconnect();
        voice.stop(voice.startTime);
      } else {
        voice.gain.gain.cancelScheduledValues(now);
        voice.gain.gain.setValueAtTime(Math.max(0.0001, voice.gain.gain.value), now);
        voice.gain.gain.linearRampToValueAtTime(0.0001, now + 0.02);
        voice.stop(now + 0.025);
        // Disconnect after fade even if WebKit ignores a second stop() call
        setTimeout(() => voice.disconnect(), 35);
      }
    } catch {
      voice.disconnect();
    }
  }
  activeVoices.clear();
}

/**
 * Plays a single felt-piano note. Returns a release() handle for interactive sustain.
 */
export function playNote(midi, { duration = 0.95, delay = 0, velocity = 0.82, sustain = false } = {}) {
  const audio = ensureContext();
  if (!audio || !masterBus) return () => {};

  const now = audio.currentTime + Math.max(0, delay);
  const freq = midiToFreq(midi);
  const vel = clamp(velocity, 0.08, 1);
  const timbre = currentTimbre;

  // Per-note dynamic low-pass filter shaped by timbre
  const filter = audio.createBiquadFilter();
  filter.type = 'lowpass';
  const brightCutoff = timbre === 'pad'
    ? Math.min(4800, Math.max(900, freq * 3.2))
    : timbre === 'guitar'
      ? Math.min(3400, Math.max(700, freq * 4.2))
      : Math.min(9500, freq * (3.8 + vel * 3.5));
  const warmCutoff = timbre === 'pad'
    ? Math.min(2800, Math.max(600, freq * 2.0))
    : Math.min(3400, Math.max(700, freq * 2.2));
  filter.frequency.setValueAtTime(brightCutoff, now);
  filter.frequency.exponentialRampToValueAtTime(warmCutoff, now + Math.min(0.65, duration * 0.65));
  filter.Q.value = timbre === 'pad' ? 1.4 : (timbre === 'guitar' ? 1.0 : 0.6);

  const noteGain = audio.createGain();
  noteGain.gain.setValueAtTime(0.0001, now);
  if (timbre === 'pad') {
    const atk = Math.min(0.18, duration * 0.25);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.52, now + atk);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.36, now + atk + 0.14);
  } else if (timbre === 'guitar') {
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.42, now + 0.01);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.28, now + 0.14);
  } else if (timbre === 'epiano') {
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.64, now + 0.008);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.32, now + 0.22);
  } else {
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.72, now + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.36, now + 0.16);
  }

  if (!sustain) {
    const endDur = timbre === 'pad' ? Math.max(duration, 1.35) : duration;
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + endDur);
  }

  let shaper = null;
  if (timbre === 'guitar' && driveCurve) {
    shaper = audio.createWaveShaper();
    shaper.curve = driveCurve;
    shaper.oversample = '2x';
    noteGain.connect(shaper);
    shaper.connect(filter);
  } else {
    noteGain.connect(filter);
  }
  filter.connect(masterBus);
  if (reverbSend) filter.connect(reverbSend);

  const osc1 = audio.createOscillator();
  osc1.type = timbre === 'pad' ? 'sawtooth' : (timbre === 'guitar' ? 'sawtooth' : (timbre === 'epiano' ? 'sine' : 'triangle'));
  osc1.frequency.setValueAtTime(freq, now);

  // Subtle detuned unison string for warmth (wider on Shoegaze Pad)
  const osc1b = audio.createOscillator();
  osc1b.type = timbre === 'pad' ? 'triangle' : 'sine';
  osc1b.frequency.setValueAtTime(freq, now);
  osc1b.detune.setValueAtTime(timbre === 'pad' ? 11 : (timbre === 'guitar' ? 5 : 3.5), now);
  const g1b = audio.createGain();
  g1b.gain.value = timbre === 'pad' ? 0.45 : (timbre === 'epiano' ? 0.22 : 0.28);

  const osc2 = audio.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * (timbre === 'epiano' ? 4 : 2), now);
  const g2 = audio.createGain();
  g2.gain.value = timbre === 'epiano' ? 0.11 : (timbre === 'pad' ? 0.16 : 0.18);

  const osc3 = audio.createOscillator();
  osc3.type = 'sine';
  osc3.frequency.setValueAtTime(freq * 3, now);
  const g3 = audio.createGain();
  g3.gain.value = timbre === 'epiano' ? 0.08 : (timbre === 'guitar' ? 0.12 : 0.045);

  osc1.connect(noteGain);
  osc1b.connect(g1b); g1b.connect(noteGain);
  osc2.connect(g2); g2.connect(noteGain);
  osc3.connect(g3); g3.connect(noteGain);

  // Soft felt-hammer transient on attack (skip for slow-attack pad)
  let hammer = null;
  if (hammerBuffer && timbre !== 'pad') {
    hammer = audio.createBufferSource();
    hammer.buffer = hammerBuffer;
    const hFilter = audio.createBiquadFilter();
    hFilter.type = 'bandpass';
    hFilter.frequency.setValueAtTime(Math.min(4200, Math.max(450, freq * 3.0)), now);
    hFilter.Q.value = 1.2;
    const hGain = audio.createGain();
    hGain.gain.setValueAtTime(vel * (timbre === 'guitar' ? 0.14 : 0.11), now);
    hammer.connect(hFilter);
    hFilter.connect(hGain);
    hGain.connect(filter);
    hammer.start(now);
  }

  const stopNodes = (atTime) => {
    try { osc1.stop(atTime); } catch {}
    try { osc1b.stop(atTime); } catch {}
    try { osc2.stop(atTime); } catch {}
    try { osc3.stop(atTime); } catch {}
    if (hammer) { try { hammer.stop(atTime); } catch {} }
  };

  const voice = {
    gain: noteGain,
    startTime: now,
    stop: stopNodes,
    disconnect: () => { try { noteGain.disconnect(); filter.disconnect(); if (shaper) shaper.disconnect(); } catch {} }
  };
  activeVoices.add(voice);

  osc1.onended = () => {
    activeVoices.delete(voice);
    voice.disconnect();
  };

  osc1.start(now);
  osc1b.start(now);
  osc2.start(now);
  osc3.start(now);

  if (!sustain) {
    stopNodes(now + duration + 0.05);
  } else {
    // Safety cap so a lost pointerup never leaks an infinite oscillator
    stopNodes(now + 6.0);
  }

  return function release() {
    if (!ctx) return;
    const t = ctx.currentTime;
    try {
      noteGain.gain.cancelScheduledValues(t);
      noteGain.gain.setValueAtTime(Math.max(0.0001, noteGain.gain.value), t);
      noteGain.gain.setTargetAtTime(0.0001, t, 0.055);
      stopNodes(t + 0.25);
      setTimeout(() => voice.disconnect(), 280);
    } catch {
      voice.disconnect();
    }
  };
}

export function playChord(midis = [], { duration = 1.25, delay = 0, strum = 0.022, velocity = 0.72 } = {}) {
  const unique = [...new Set(midis)];
  if (!unique.length) return;
  const scaledVel = velocity / Math.max(1, Math.sqrt(unique.length / 2.2));
  unique.forEach((m, i) => playNote(m, { duration, delay: delay + i * strum, velocity: scaledVel }));
}

export function playInterval(midis = [], { melodic = true, descending = false, gap = 0.55, velocity = 0.85 } = {}) {
  if (!midis.length) return;
  const seq = descending && midis.length === 2 ? [midis[1], midis[0]] : midis;
  if (melodic) {
    seq.forEach((m, i) => playNote(m, { duration: 0.78, delay: i * gap, velocity }));
  } else {
    playChord(seq, { duration: 1.25, strum: 0.012, velocity });
  }
}

export function playScale(midis = [], { step = 0.23, velocity = 0.78, crescendo = false } = {}) {
  midis.forEach((m, i) => {
    const vel = crescendo
      ? clamp(0.28 + (i / Math.max(1, midis.length - 1)) * 0.65, 0.2, 0.95)
      : velocity;
    playNote(m, { duration: 0.46, delay: i * step, velocity: vel });
  });
}

/**
 * Sample-accurate chord progression scheduled directly on ctx.currentTime.
 */
export function playProgression(chords = [], { beat = 0.88, velocity = 0.72 } = {}) {
  chords.forEach((midis, idx) => {
    playChord(midis, { duration: beat * 0.94, delay: idx * beat, strum: 0.024, velocity });
  });
}

export function playClick({ accent = 1, delay = 0, volume = 0.55 } = {}) {
  const audio = ensureContext();
  if (!audio || !masterBus) return;
  const now = audio.currentTime + Math.max(0, delay);

  // accent: 3 = strong downbeat, 2 = secondary accent, 1 = regular subdivision
  const level = typeof accent === 'boolean' ? (accent ? 3 : 1) : accent;
  const startFreq = level >= 3 ? 1380 : (level === 2 ? 1040 : 820);
  const endFreq   = level >= 3 ? 540  : (level === 2 ? 440  : 360);
  const peakGain  = level >= 3 ? volume : (level === 2 ? volume * 0.78 : volume * 0.52);

  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.032);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);

  osc.connect(gain);
  gain.connect(masterBus);

  const voice = {
    gain,
    startTime: now,
    stop: (t) => { try { osc.stop(t); } catch {} },
    disconnect: () => { try { gain.disconnect(); } catch {} }
  };
  activeVoices.add(voice);
  osc.onended = () => { activeVoices.delete(voice); voice.disconnect(); };

  osc.start(now);
  osc.stop(now + 0.065);
}

/**
 * Plays a beat pattern: 3 = downbeat, 2 = secondary accent, 1 = normal, 0 = rest.
 * Optional `layers: { low: number[], high: number[] }` plays a dual-voice polyrhythm.
 */
function playDrumVoice(level, delay, isLow = false, volume = 0.68) {
  const audio = ensureContext();
  if (!audio || !masterBus) return;
  const now = audio.currentTime + Math.max(0, delay);
  const startFreq = isLow ? (level >= 3 ? 175 : 145) : (level >= 3 ? 1520 : (level === 2 ? 1280 : 980));
  const endFreq   = isLow ? 58 : 620;
  const peakGain  = isLow
    ? (level >= 3 ? volume : volume * 0.78)
    : (level >= 3 ? volume * 0.62 : (level === 2 ? volume * 0.5 : volume * 0.36));

  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = isLow ? 'sine' : 'triangle';
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(endFreq, now + (isLow ? 0.085 : 0.028));

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (isLow ? 0.13 : 0.042));

  osc.connect(gain);
  gain.connect(masterBus);

  const voice = {
    gain,
    startTime: now,
    stop: (t) => { try { osc.stop(t); } catch {} },
    disconnect: () => { try { gain.disconnect(); } catch {} }
  };
  activeVoices.add(voice);
  osc.onended = () => { activeVoices.delete(voice); voice.disconnect(); };
  osc.start(now);
  osc.stop(now + (isLow ? 0.145 : 0.055));
}

export function playRhythm(pattern = [], { bpm = 108, subdivision = 1, layers = null } = {}) {
  const stepSec = (60 / Math.max(40, bpm)) / Math.max(1, subdivision);
  if (layers && (Array.isArray(layers.low) || Array.isArray(layers.high))) {
    (layers.low || []).forEach((hit, i) => {
      if (hit > 0) playDrumVoice(hit, i * stepSec, true, 0.76);
    });
    (layers.high || []).forEach((hit, i) => {
      if (hit > 0) playDrumVoice(hit, i * stepSec, false, 0.62);
    });
    return;
  }
  pattern.forEach((hit, i) => {
    if (hit > 0) {
      playClick({ accent: hit, delay: i * stepSec, volume: 0.68 });
    }
  });
}

export function playDrone(midi = 48, { duration = 2.6, volume = 0.18 } = {}) {
  const audio = ensureContext();
  if (!audio || !masterBus) return;
  const now = audio.currentTime;
  const freq = midiToFreq(midi);

  const g = audio.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(volume, now + 0.18);
  g.gain.setValueAtTime(volume, Math.max(now + 0.2, now + duration - 0.35));
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  const osc1 = audio.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);

  const osc2 = audio.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);
  const g2 = audio.createGain();
  g2.gain.value = 0.08;

  osc1.connect(g);
  osc2.connect(g2); g2.connect(g);
  g.connect(masterBus);

  const stopNodes = (t) => { try { osc1.stop(t); } catch {} try { osc2.stop(t); } catch {} };
  const voice = {
    gain: g,
    startTime: now,
    stop: stopNodes,
    disconnect: () => { try { g.disconnect(); } catch {} }
  };
  activeVoices.add(voice);
  osc1.onended = () => { activeVoices.delete(voice); voice.disconnect(); };

  osc1.start(now);
  osc2.start(now);
  stopNodes(now + duration + 0.05);
}

/**
 * Establishes tonality with a low drone + tonic triad pulse, then plays the target degree.
 */
export function playScaleDegree(rootMidi = 60, semitones = 0) {
  playDrone(rootMidi - 12, { duration: 2.5, volume: 0.18 });
  // Open 5th over tonic drone anchors tonal center without biasing major vs. minor 3rd
  playChord([rootMidi, rootMidi + 7], { duration: 0.55, delay: 0.08, strum: 0.015, velocity: 0.44 });
  playNote(rootMidi + semitones, { duration: 1.05, delay: 0.95, velocity: 0.88 });
}

/**
 * Unified dispatcher for lesson/card/lab audio payloads (eliminates circular imports).
 */
export function playItemAudio(play) {
  if (!play) return;
  stopAllAudio();
  if (play.kind === 'interval') playInterval(play.midis, { melodic: play.melodic ?? true, descending: Boolean(play.descending), velocity: play.velocity ?? 0.85 });
  else if (play.kind === 'chord') playChord(play.midis, { velocity: play.velocity ?? 0.72 });
  else if (play.kind === 'scale') playScale(play.midis, { velocity: play.velocity ?? 0.78, crescendo: Boolean(play.crescendo) });
  else if (play.kind === 'progression') playProgression(play.chords, { beat: play.beat ?? 0.88 });
  else if (play.kind === 'rhythm') playRhythm(play.pattern, { bpm: play.bpm || 108, subdivision: play.subdivision || 1, layers: play.layers || null });
  else if (play.kind === 'degree') playScaleDegree(play.rootMidi || 60, play.semitones || 0);
}
