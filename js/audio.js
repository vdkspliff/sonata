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

export const DRUM_KITS = [
  { id: 'rock',   label: 'Rock Kit' },
  { id: 'studio', label: 'Dry Studio' },
  { id: 'click',  label: 'Click' }
];

let currentTimbre = 'piano';
let currentDrumKit = 'rock';
let ctx = null;
let masterBus = null;
let outputLimiter = null;
let drumBus = null;
let drumRoomSend = null;
let drumNoiseBuffer = null;
let reverbSend = null;
let hammerBuffer = null;
let driveCurve = null;
let guitarDriveBus = null;
let guitarShaper = null;
let guitarCabLp = null;
let guitarReverbSend = null;
let unlockBound = false;
let needsUnlock = true;
let wasBackgrounded = false;
let resumeAttemptedWhileStuck = false;
let lastResumeAttemptAt = 0;
let resumeInFlight = false;
let recreateRequested = false;
const activeVoices = new Set(); // Set<{ gain: GainNode, startTime: number, stop: () => void, disconnect: () => void }>

function reverbGainForTimbre(id) {
  return id === 'pad' ? 0.30 : (id === 'epiano' ? 0.22 : (id === 'guitar' ? 0.14 : 0.18));
}

/**
 * Pure register-scaling curve so low octaves never pump/mud the compressor
 * and high octaves stay silky without harsh aliasing harmonics.
 */
export function computeNoteRegisterProfile(midi, timbre = 'piano') {
  const lowAmount = clamp((52 - midi) / 24, 0, 1);   // ramps in below E3 (MIDI 52)
  const highAmount = clamp((midi - 72) / 24, 0, 1);  // ramps in above C5 (MIDI 72)
  const gainScale = clamp(1 - lowAmount * 0.20 - highAmount * 0.16, 0.72, 1.0);
  const detuneScale = 1 - lowAmount * 0.45;
  const h2Scale = timbre === 'epiano'
    ? clamp(1 - clamp((midi - 66) / 16, 0, 1), 0, 1)
    : clamp(1 - clamp((midi - 76) / 18, 0, 1), 0.08, 1);
  const h3Scale = clamp(1 - clamp((midi - 70) / 16, 0, 1), 0, 1);
  const hammerScale = clamp(1 - lowAmount * 0.25 - highAmount * 0.42, 0.35, 1.0);
  return { gainScale, detuneScale, h2Scale, h3Scale, hammerScale };
}

export function getTimbre() {
  return currentTimbre;
}

export function setTimbre(id) {
  if (TIMBRES.some(t => t.id === id)) {
    currentTimbre = id;
  }
}

export function getDrumKit() {
  return currentDrumKit;
}

export function setDrumKit(id) {
  if (DRUM_KITS.some(k => k.id === id)) {
    currentDrumKit = id;
  }
}

function createNoiseBuffer(audio, duration = 0.45) {
  const length = Math.floor(audio.sampleRate * duration);
  const buf = audio.createBuffer(1, length, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

function makeDriveCurve(amount = 16) {
  const n = 1025; // Odd length so center index 512 hits exact x = 0.0
  const curve = new Float32Array(n);
  const peak = ((3 + amount) * 20 * (Math.PI / 180)) / (Math.PI + amount);
  const makeup = 0.58 / Math.max(0.0001, peak); // ~1.67x so Driven Guitar matches Felt Piano level
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    const y = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
    curve[i] = clamp(y * makeup, -1, 1);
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
      // ConvolverNode.normalize defaults to true, so peak scaling is applied automatically
      data[i] = (Math.random() * 2 - 1) * env;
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

function isWebKitOrIOS() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const safari = /Safari/.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg|OPR/.test(ua);
  return iOS || safari;
}

function resetAudioContext() {
  const old = ctx;
  const oldLimiter = outputLimiter;
  const oldGuitarNodes = [guitarDriveBus, guitarShaper, guitarCabLp, guitarReverbSend];
  ctx = null;
  masterBus = null;
  outputLimiter = null;
  drumBus = null;
  drumRoomSend = null;
  drumNoiseBuffer = null;
  reverbSend = null;
  hammerBuffer = null;
  driveCurve = null;
  guitarDriveBus = null;
  guitarShaper = null;
  guitarCabLp = null;
  guitarReverbSend = null;
  activeVoices.clear();
  needsUnlock = true;
  wasBackgrounded = false;
  resumeAttemptedWhileStuck = false;
  lastResumeAttemptAt = 0;
  resumeInFlight = false;
  recreateRequested = false;
  for (const node of oldGuitarNodes) {
    if (node) { try { node.disconnect(); } catch {} }
  }
  if (oldLimiter) {
    try { oldLimiter.disconnect(); } catch {}
  }
  if (old && old.state !== 'closed') {
    try { old.close().catch(() => {}); } catch {}
  }
}

function requestResume(audio) {
  if (!audio || audio.state === 'running' || audio.state === 'closed') return;
  if (resumeInFlight && !recreateRequested && (Date.now() - lastResumeAttemptAt <= 400)) return;
  const wasInterrupted = audio.state === 'interrupted';
  lastResumeAttemptAt = Date.now();
  resumeInFlight = true;
  if (wasInterrupted) resumeAttemptedWhileStuck = true;
  audio.resume().then(() => {
    if (ctx !== audio) return;
    resumeInFlight = false;
    if (audio.state === 'running') {
      needsUnlock = false;
      resumeAttemptedWhileStuck = false;
      recreateRequested = false;
    } else if (wasInterrupted || audio.state === 'suspended') {
      resumeAttemptedWhileStuck = true;
    }
  }).catch(() => {
    if (ctx === audio) {
      resumeInFlight = false;
      recreateRequested = true;
    }
  });
}

function playSilentUnlockBuffer(audio) {
  try {
    const buffer = audio.createBuffer(1, 1, audio.sampleRate || 22050);
    const src = audio.createBufferSource();
    src.buffer = buffer;
    src.connect(audio.destination);
    src.start(0);
  } catch {
    // Ignore unlock errors
  }
}

function ensureContext({ autoResume = true } = {}) {
  if (typeof window === 'undefined') return null;
  configureAudioSession();
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (ctx && ctx.state === 'closed') {
    resetAudioContext();
  }

  if (!ctx) {
    ctx = new AudioCtx();
    const created = ctx;
    created.addEventListener?.('statechange', () => {
      if (ctx !== created) return;
      if (created.state === 'running') {
        needsUnlock = false;
        resumeAttemptedWhileStuck = false;
        resumeInFlight = false;
        recreateRequested = false;
      } else {
        needsUnlock = true;
        if (created.state === 'interrupted') {
          wasBackgrounded = true;
        }
      }
    });

    // Final gentle brickwall safety limiter prevents 0 dBFS clipping when melody + drums overlap
    outputLimiter = ctx.createDynamicsCompressor();
    outputLimiter.threshold.value = -2;
    outputLimiter.knee.value = 0;
    outputLimiter.ratio.value = 18;
    outputLimiter.attack.value = 0.001;
    outputLimiter.release.value = 0.06;
    outputLimiter.connect(ctx.destination);

    // Melodic bus compressor: slower attack preserves low-octave fundamentals without cycle-by-cycle distortion
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -12;
    compressor.knee.value = 20;
    compressor.ratio.value = 2.5;
    compressor.attack.value = 0.018;
    compressor.release.value = 0.18;

    // Sub-rumble high-pass prevents low-octave DC/sub build-up on laptop/phone speakers
    const masterHp = ctx.createBiquadFilter();
    masterHp.type = 'highpass';
    masterHp.frequency.value = 42;
    masterHp.Q.value = 0.707;

    masterBus = ctx.createGain();
    masterBus.gain.value = 0.30;
    masterBus.connect(masterHp);
    masterHp.connect(compressor);

    // Subtle stereo room reverb bus (high-passed so low chords stay clean & mud-free)
    const convolver = ctx.createConvolver();
    convolver.buffer = createRoomImpulse(ctx);
    const reverbHp = ctx.createBiquadFilter();
    reverbHp.type = 'highpass';
    reverbHp.frequency.value = 150;
    const reverbFilter = ctx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.value = 2400;
    reverbSend = ctx.createGain();
    reverbSend.gain.value = 1.0; // Unity bus; each note applies its own timbre-matched send gain
    reverbSend.connect(reverbHp);
    reverbHp.connect(convolver);
    convolver.connect(reverbFilter);
    reverbFilter.connect(outputLimiter); // Post-compressor so chord attacks don't duck the room tail

    hammerBuffer = createHammerBuffer(ctx);
    driveCurve = makeDriveCurve(16);

    // Shared guitar amp bus so overlapping voices intermodulate (power-chord roar vs. m2 clash)
    guitarDriveBus = ctx.createGain();
    guitarDriveBus.gain.value = 1.0;
    guitarShaper = ctx.createWaveShaper();
    guitarShaper.curve = driveCurve;
    guitarShaper.oversample = '2x';
    guitarCabLp = ctx.createBiquadFilter();
    guitarCabLp.type = 'lowpass';
    guitarCabLp.frequency.value = 2900;
    guitarCabLp.Q.value = 0.707;
    guitarReverbSend = ctx.createGain();
    guitarReverbSend.gain.value = reverbGainForTimbre('guitar');
    guitarDriveBus.connect(guitarShaper);
    guitarShaper.connect(guitarCabLp);
    guitarCabLp.connect(masterBus);
    guitarCabLp.connect(guitarReverbSend);
    guitarReverbSend.connect(reverbSend);

    compressor.connect(outputLimiter);

    // Dedicated drum bus (tight compressor + subtle short room, balanced against melodic bus)
    const drumComp = ctx.createDynamicsCompressor();
    drumComp.threshold.value = -10;
    drumComp.knee.value = 12;
    drumComp.ratio.value = 3.2;
    drumComp.attack.value = 0.005;
    drumComp.release.value = 0.11;

    drumBus = ctx.createGain();
    drumBus.gain.value = 0.42;
    drumBus.connect(drumComp);

    const drumRoom = ctx.createConvolver();
    drumRoom.buffer = createRoomImpulse(ctx, 0.38, 4.0);
    const drumRoomHp = ctx.createBiquadFilter();
    drumRoomHp.type = 'highpass';
    drumRoomHp.frequency.value = 220;
    const drumRoomLp = ctx.createBiquadFilter();
    drumRoomLp.type = 'lowpass';
    drumRoomLp.frequency.value = 4200;
    drumRoomSend = ctx.createGain();
    drumRoomSend.gain.value = 1.0; // Unity bus; each drum hit applies its own kit-matched room send
    drumRoomSend.connect(drumRoom);
    drumRoom.connect(drumRoomHp);
    drumRoomHp.connect(drumRoomLp);
    drumRoomLp.connect(drumComp);

    drumNoiseBuffer = createNoiseBuffer(ctx, 0.45);
    drumComp.connect(outputLimiter);
  }
  if (autoResume && ctx.state !== 'running') {
    requestResume(ctx);
  }
  return ctx;
}

export function needsAudioUnlock() {
  return typeof window !== 'undefined' && (!ctx || ctx.state !== 'running' || needsUnlock || wasBackgrounded || recreateRequested);
}

/**
 * Runs `cb` immediately if AudioContext is running (or absent), or once it transitions
 * to 'running' (with a short safety timeout so visual sync never stalls).
 */
export function onAudioRunning(cb) {
  if (!ctx || ctx.state === 'running') {
    cb();
    return () => {};
  }
  const target = ctx;
  let done = false;
  let timer = null;
  const finish = () => {
    if (done) return;
    done = true;
    if (timer) clearTimeout(timer);
    target.removeEventListener?.('statechange', onState);
    cb();
  };
  const onState = () => {
    if (target.state === 'running' || ctx !== target) finish();
  };
  target.addEventListener?.('statechange', onState);
  timer = setTimeout(finish, 250);
  return () => {
    done = true;
    if (timer) clearTimeout(timer);
    target.removeEventListener?.('statechange', onState);
  };
}

export function unlockAudio() {
  const stuckLongEnough = resumeAttemptedWhileStuck && (Date.now() - lastResumeAttemptAt > 400);
  // After backgrounding on WebKit/iOS or interruption/stall, recreating inside a user gesture is the only
  // reliable way to reattach CoreAudio (desktop Chrome/Firefox just resume cleanly without IR stutter).
  if (ctx && (wasBackgrounded || ctx.state === 'closed' || ctx.state === 'interrupted' || recreateRequested || (stuckLongEnough && ctx.state !== 'running'))) {
    resetAudioContext();
  }
  const audio = ensureContext({ autoResume: false });
  if (!audio) return;
  if (audio.state !== 'running') {
    requestResume(audio);
  } else {
    needsUnlock = false;
    resumeAttemptedWhileStuck = false;
    resumeInFlight = false;
    recreateRequested = false;
  }
  playSilentUnlockBuffer(audio);
}

function markBackgrounded(forceRecreate = false) {
  if (!ctx) return;
  stopAllAudio();
  if (forceRecreate) wasBackgrounded = true;
  needsUnlock = true;
}

function tryResumeOnReturn() {
  if (!ctx) return;
  configureAudioSession();
  if (wasBackgrounded || ctx.state === 'interrupted') {
    needsUnlock = true;
    return; // Wait for next trusted user gesture to recreate a clean AudioContext
  }
  if (ctx.state === 'running') {
    needsUnlock = false;
    return;
  }
  needsUnlock = true;
  requestResume(ctx);
}

if (typeof window !== 'undefined' && !unlockBound) {
  unlockBound = true;
  // Keep gesture recovery permanently bound so Safari tab switches/interruptions always re-unlock.
  // On touch devices, wait for touchend/click/keydown rather than pointerdown/touchstart because
  // WebKit treats those as guaranteed audio-unlock gestures; keep mouse pointerdown for instant piano play.
  const onGesture = (e) => {
    if (e?.type === 'keydown' && (e.metaKey || e.ctrlKey || e.altKey)) return;
    if (e?.type === 'pointerdown' && e.pointerType !== 'mouse') return;
    if (resumeInFlight && (Date.now() - lastResumeAttemptAt <= 400)) return;
    if (ctx && ctx.state === 'running' && !needsUnlock && !wasBackgrounded) return;
    unlockAudio();
  };
  window.addEventListener('pointerdown', onGesture, { capture: true, passive: true });
  window.addEventListener('touchend', onGesture, { capture: true, passive: true });
  window.addEventListener('mouseup', onGesture, { capture: true, passive: true });
  window.addEventListener('click', onGesture, { capture: true, passive: true });
  window.addEventListener('keydown', onGesture, { capture: true, passive: true });

  document.addEventListener?.('visibilitychange', () => {
    if (document.hidden) markBackgrounded(isWebKitOrIOS() || ctx?.state === 'interrupted');
    else tryResumeOnReturn();
  });
  window.addEventListener('pagehide', () => markBackgrounded(true));
  window.addEventListener('pageshow', (e) => {
    if (e?.persisted) markBackgrounded(true);
    else tryResumeOnReturn();
  });
  window.addEventListener('focus', () => tryResumeOnReturn());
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
        const g = voice.gain.gain;
        if (typeof g.cancelAndHoldAtTime === 'function') {
          g.cancelAndHoldAtTime(now);
        } else {
          g.cancelScheduledValues(now);
          g.setValueAtTime(Math.max(0.0001, g.value), now);
        }
        g.linearRampToValueAtTime(0.0001, now + 0.02);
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
export function playNote(midi, { duration = 0.95, delay = 0, velocity = 0.82, sustain = false, allowPadTail = true, timbre: timbreOverride = null } = {}) {
  const audio = ensureContext();
  if (!audio || !masterBus) return () => {};

  const now = audio.currentTime + Math.max(0, delay);
  const freq = midiToFreq(midi);
  const timbre = timbreOverride || currentTimbre;
  const isBass = timbre === 'bass';
  const reg = computeNoteRegisterProfile(midi, isBass ? 'piano' : timbre);
  const vel = clamp(velocity * reg.gainScale, 0.06, 0.95);
  const maxSafeFreq = Math.min(7200, (audio.sampleRate || 48000) * 0.40);
  const endDur = (timbre === 'pad' && allowPadTail) ? Math.max(duration, 1.35) : duration;

  const useSharedGuitarBus = timbre === 'guitar' && Boolean(guitarDriveBus);

  // Per-note dynamic low-pass filter shaped by timbre & safe Nyquist ceiling
  // (Driven Guitar skips per-voice filtering and uses the shared post-shaper cabinet LP.)
  let filter = null;
  if (!useSharedGuitarBus) {
    filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    const brightCutoff = isBass
      ? clamp(freq * 4.2, 420, 1800)
      : timbre === 'pad'
        ? clamp(freq * 3.0, 750, Math.min(4400, maxSafeFreq))
        : timbre === 'guitar'
          ? clamp(freq * 3.8, 680, Math.min(3200, maxSafeFreq))
          : clamp(freq * (4.4 + vel * 2.8), 950, maxSafeFreq);
    const warmCutoff = isBass
      ? clamp(freq * 1.9, 260, 750)
      : timbre === 'pad'
        ? clamp(freq * 1.9, 520, Math.min(2600, maxSafeFreq))
        : clamp(freq * 2.9, 880, Math.min(3800, maxSafeFreq));
    filter.frequency.setValueAtTime(brightCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(warmCutoff, now + (isBass ? Math.min(0.28, endDur * 0.6) : Math.min(0.65, endDur * 0.65)));
    filter.Q.value = isBass ? 0.9 : (timbre === 'pad' ? 1.1 : (timbre === 'guitar' ? 0.85 : 0.6));
  }

  // Normalize summed oscillator partials below 1.0 before envelope/waveshaper
  const oscMix = audio.createGain();
  oscMix.gain.value = 0.64;

  const noteGain = audio.createGain();
  noteGain.gain.setValueAtTime(0.0001, now);
  if (isBass) {
    const atk = sustain ? 0.008 : Math.min(0.008, endDur * 0.2);
    const decayEnd = sustain ? 0.16 : Math.min(0.16, endDur * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.72, now + atk);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.42, now + decayEnd);
  } else if (timbre === 'pad') {
    const atk = sustain ? 0.05 : Math.min(0.075, endDur * 0.2);
    const decayEnd = sustain ? atk + 0.14 : Math.min(atk + 0.14, endDur * 0.65);
    noteGain.gain.linearRampToValueAtTime(vel * 0.50, now + atk);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.34, now + decayEnd);
  } else if (timbre === 'guitar') {
    const atk = sustain ? 0.012 : Math.min(0.012, endDur * 0.2);
    const decayEnd = sustain ? 0.14 : Math.min(0.14, endDur * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.40, now + atk);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.26, now + decayEnd);
  } else if (timbre === 'epiano') {
    const atk = sustain ? 0.009 : Math.min(0.009, endDur * 0.2);
    const decayEnd = sustain ? 0.22 : Math.min(0.22, endDur * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.58, now + atk);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.30, now + decayEnd);
  } else {
    const atk = sustain ? 0.012 : Math.min(0.012, endDur * 0.2);
    const decayEnd = sustain ? 0.16 : Math.min(0.16, endDur * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.66, now + atk);
    noteGain.gain.exponentialRampToValueAtTime(vel * 0.34, now + decayEnd);
  }

  if (!sustain) {
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + endDur);
  }

  let noteReverbSend = null;
  oscMix.connect(noteGain);
  if (useSharedGuitarBus) {
    noteGain.connect(guitarDriveBus);
  } else {
    noteGain.connect(filter);
    filter.connect(masterBus);
    if (reverbSend && !isBass) {
      noteReverbSend = audio.createGain();
      noteReverbSend.gain.value = reverbGainForTimbre(timbre);
      filter.connect(noteReverbSend);
      noteReverbSend.connect(reverbSend);
    }
  }

  // Amplitude-weighted unison detuning keeps perceived pitch center exact at 0.0¢ (A4=440 Hz 12-TET)
  const detuneSpan = isBass ? 0 : (timbre === 'pad' ? 9.0 : (timbre === 'guitar' ? 4.0 : (timbre === 'epiano' ? 1.6 : 2.2))) * reg.detuneScale;
  const g1bVal = isBass ? 0.65 : (timbre === 'pad' ? 0.36 : (timbre === 'epiano' ? 0.16 : 0.18));
  const d1 = detuneSpan ? (-detuneSpan * g1bVal) / (1 + g1bVal) : 0;
  const d2 = detuneSpan ? detuneSpan / (1 + g1bVal) : 0;

  const osc1 = audio.createOscillator();
  osc1.type = isBass ? 'sawtooth' : (timbre === 'pad' ? 'sawtooth' : (timbre === 'guitar' ? 'sawtooth' : (timbre === 'epiano' ? 'sine' : 'triangle')));
  osc1.frequency.setValueAtTime(freq, now);
  osc1.detune.setValueAtTime(d1, now);

  const osc1b = audio.createOscillator();
  osc1b.type = timbre === 'pad' ? 'triangle' : 'sine';
  osc1b.frequency.setValueAtTime(freq, now);
  osc1b.detune.setValueAtTime(d2, now);
  const g1b = audio.createGain();
  g1b.gain.value = g1bVal;

  osc1.connect(oscMix);
  osc1b.connect(g1b); g1b.connect(oscMix);

  // Skip upper harmonics above Nyquist safety ceiling instead of clamping to an inharmonic pitch
  const harmonicCeil = maxSafeFreq * 1.25;
  const g2Val = (isBass ? 0.12 : (timbre === 'epiano' ? 0.18 : (timbre === 'pad' ? 0.14 : 0.24))) * reg.h2Scale;
  let osc2 = null;
  if (freq * 2 < harmonicCeil && g2Val > 0.0001) {
    osc2 = audio.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const g2 = audio.createGain();
    g2.gain.value = g2Val;
    osc2.connect(g2); g2.connect(oscMix);
  }

  const g3Val = (isBass ? 0 : (timbre === 'epiano' ? 0.08 : (timbre === 'guitar' ? 0.10 : 0.11))) * reg.h3Scale;
  let osc3 = null;
  if (freq * 3 < harmonicCeil && g3Val > 0.0001) {
    osc3 = audio.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, now);
    const g3 = audio.createGain();
    g3.gain.value = g3Val;
    osc3.connect(g3); g3.connect(oscMix);
  }

  // Soft felt-hammer transient on attack (scaled gently down on extreme octaves)
  let hammer = null;
  if (hammerBuffer && timbre !== 'pad' && !isBass) {
    hammer = audio.createBufferSource();
    hammer.buffer = hammerBuffer;
    const hFilter = audio.createBiquadFilter();
    hFilter.type = 'bandpass';
    hFilter.frequency.setValueAtTime(clamp(freq * 2.8, 420, 3600), now);
    hFilter.Q.value = 1.2;
    const hGain = audio.createGain();
    hGain.gain.setValueAtTime(vel * (timbre === 'guitar' ? 0.10 : 0.085) * reg.hammerScale, now);
    hammer.connect(hFilter);
    hFilter.connect(hGain);
    hGain.connect(useSharedGuitarBus ? guitarDriveBus : filter);
    hammer.start(now);
  }

  const stopNodes = (atTime) => {
    try { osc1.stop(atTime); } catch {}
    try { osc1b.stop(atTime); } catch {}
    if (osc2) { try { osc2.stop(atTime); } catch {} }
    if (osc3) { try { osc3.stop(atTime); } catch {} }
    if (hammer) { try { hammer.stop(atTime); } catch {} }
  };

  const voice = {
    gain: noteGain,
    startTime: now,
    stop: stopNodes,
    disconnect: () => { try { oscMix.disconnect(); noteGain.disconnect(); if (filter) filter.disconnect(); if (noteReverbSend) noteReverbSend.disconnect(); } catch {} }
  };
  activeVoices.add(voice);

  osc1.onended = () => {
    activeVoices.delete(voice);
    voice.disconnect();
  };

  osc1.start(now);
  osc1b.start(now);
  if (osc2) osc2.start(now);
  if (osc3) osc3.start(now);

  if (!sustain) {
    stopNodes(now + endDur + 0.05);
  } else {
    // Safety cap so a lost pointerup never leaks an infinite oscillator
    stopNodes(now + 6.0);
  }

  return function release() {
    if (!ctx) return;
    const t = ctx.currentTime;
    try {
      const fadeTau = timbre === 'pad' ? 0.14 : 0.055;
      const stopDelay = timbre === 'pad' ? 0.55 : 0.25;
      const g = noteGain.gain;
      if (typeof g.cancelAndHoldAtTime === 'function') {
        g.cancelAndHoldAtTime(t);
      } else {
        g.cancelScheduledValues(t);
        g.setValueAtTime(Math.max(0.0001, g.value), t);
      }
      g.setTargetAtTime(0.0001, t, fadeTau);
      stopNodes(t + stopDelay);
      setTimeout(() => voice.disconnect(), Math.round((stopDelay + 0.05) * 1000));
    } catch {
      voice.disconnect();
    }
  };
}

export function playChord(midis = [], { duration = 1.25, delay = 0, strum = 0.022, velocity = 0.72, timbre = null, splitBass = false, allowPadTail = true } = {}) {
  const unique = [...new Set(midis)].sort((a, b) => a - b);
  if (!unique.length) return;
  // Require at least a P4 (5 semitones) gap so close bass-clef triads (e.g. G2–B2–D3) stay cohesive
  const hasIsolatedBass = unique.length > 1 && unique[0] <= 43 && (unique[1] - unique[0] >= 5);
  const scaledVel = velocity / Math.max(1, Math.sqrt(unique.length / 2.2));
  unique.forEach((m, i) => {
    const noteTimbre = (splitBass && hasIsolatedBass && i === 0) ? 'bass' : timbre;
    playNote(m, { duration, delay: delay + i * strum, velocity: scaledVel, allowPadTail, timbre: noteTimbre });
  });
}

export function playInterval(midis = [], { melodic = true, descending = false, gap = 0.55, velocity = 0.85, timbre = null } = {}) {
  if (!midis.length) return;
  const seq = descending && midis.length === 2 ? [midis[1], midis[0]] : midis;
  if (melodic) {
    // End note 1 cleanly as note 2 enters so melodic intervals don't smear (even on Shoegaze Pad)
    const noteDur = Math.max(0.28, gap - 0.03);
    seq.forEach((m, i) => playNote(m, { duration: noteDur, delay: i * gap, velocity, allowPadTail: false, timbre }));
  } else {
    playChord(seq, { duration: 1.25, strum: 0.012, velocity, timbre });
  }
}

export function playScale(midis = [], { step = 0.23, velocity = 0.78, crescendo = false, timbre = null } = {}) {
  const noteDur = Math.max(0.2, step * 1.15);
  midis.forEach((m, i) => {
    const vel = crescendo
      ? clamp(0.28 + (i / Math.max(1, midis.length - 1)) * 0.65, 0.2, 0.95)
      : velocity;
    playNote(m, { duration: noteDur, delay: i * step, velocity: vel, allowPadTail: false, timbre });
  });
}

/**
 * Sample-accurate chord progression scheduled directly on ctx.currentTime.
 */
export function playProgression(chords = [], { beat = 0.88, velocity = 0.72, timbre = null, splitBass = false } = {}) {
  chords.forEach((midis, idx) => {
    // Disable the 1.35s pad tail in progressions so chromatic changes don't smear across beats
    playChord(midis, { duration: beat * 0.94, delay: idx * beat, strum: 0.024, velocity, timbre, splitBass, allowPadTail: false });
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

function trackVoice(gain, startTime, stopFn, disconnectFn, endNode) {
  const voice = { gain, startTime, stop: stopFn, disconnect: disconnectFn };
  activeVoices.add(voice);
  if (endNode) {
    endNode.onended = () => {
      activeVoices.delete(voice);
      disconnectFn();
    };
  }
  return voice;
}

/**
 * Deterministic mapping from rhythm step levels (0–3) to drum voice IDs
 * so audio playback and step visualizers stay 100% synchronized.
 */
export function resolveRhythmStepVoice(hit = 0, { isLayerLow = false, isLayerHigh = false, isGroupStart = false, hasGroups = false } = {}) {
  if (!hit || hit <= 0) return 'rest';
  if (isLayerLow) return hit >= 3 ? 'kick' : 'tom';
  if (isLayerHigh) return 'clave';
  if (hit >= 4) return 'kick-snare';
  if (hit >= 3) return (!hasGroups || isGroupStart) ? 'kick' : 'kick-snare';
  if (hit === 2) return 'snare';
  return 'hat';
}

function drumRoomGainForKit(kit) {
  return kit === 'rock' ? 0.16 : (kit === 'studio' ? 0.04 : 0);
}

function connectDrumOut(node, audio, kit) {
  node.connect(drumBus);
  const roomAmt = drumRoomGainForKit(kit);
  if (drumRoomSend && roomAmt > 0) {
    const tap = audio.createGain();
    tap.gain.value = roomAmt;
    node.connect(tap);
    tap.connect(drumRoomSend);
    return tap;
  }
  return null;
}

/**
 * Synthesizes a punchy drum hit directly onto the isolated `drumBus` with per-kit room send.
 */
export function playDrumHit(voice = 'kick', delay = 0, { velocity = 0.85, kit = currentDrumKit } = {}) {
  const audio = ensureContext();
  if (!audio || !drumBus) return;
  const now = audio.currentTime + Math.max(0, delay);
  const dry = kit === 'studio';
  const vel = clamp(velocity, 0.1, 1.0);

  if (voice === 'kick-snare') {
    playDrumHit('kick', delay, { velocity: vel * 0.92, kit });
    playDrumHit('snare', delay, { velocity: vel * 0.62, kit });
    return;
  }

  if (voice === 'kick') {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(dry ? 132 : 148, now);
    osc.frequency.exponentialRampToValueAtTime(dry ? 50 : 44, now + (dry ? 0.065 : 0.09));
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vel * 0.88, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (dry ? 0.14 : 0.21));
    osc.connect(gain);
    const tap = connectDrumOut(gain, audio, kit);
    trackVoice(gain, now, (t) => { try { osc.stop(t); } catch {} }, () => { try { gain.disconnect(); if (tap) tap.disconnect(); } catch {} }, osc);
    osc.start(now);
    osc.stop(now + (dry ? 0.16 : 0.23));

    if (drumNoiseBuffer) {
      const click = audio.createBufferSource();
      click.buffer = drumNoiseBuffer;
      const bp = audio.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.Q.value = 1.6;
      const cg = audio.createGain();
      cg.gain.setValueAtTime(vel * 0.22, now);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
      click.connect(bp); bp.connect(cg);
      const cTap = connectDrumOut(cg, audio, kit);
      trackVoice(cg, now, (t) => { try { click.stop(t); } catch {} }, () => { try { cg.disconnect(); bp.disconnect(); if (cTap) cTap.disconnect(); } catch {} }, click);
      click.start(now);
      click.stop(now + 0.025);
    }
    return;
  }

  if (voice === 'snare') {
    const dur = dry ? 0.11 : 0.175;
    if (drumNoiseBuffer) {
      const noise = audio.createBufferSource();
      noise.buffer = drumNoiseBuffer;
      const hp = audio.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(dry ? 1850 : 1450, now);
      const bp = audio.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(dry ? 2100 : 1850, now);
      bp.Q.value = 0.8;
      const ng = audio.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.exponentialRampToValueAtTime(vel * 0.62, now + 0.002);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      noise.connect(hp); hp.connect(bp); bp.connect(ng);
      const nTap = connectDrumOut(ng, audio, kit);
      trackVoice(ng, now, (t) => { try { noise.stop(t); } catch {} }, () => { try { ng.disconnect(); hp.disconnect(); bp.disconnect(); if (nTap) nTap.disconnect(); } catch {} }, noise);
      noise.start(now);
      noise.stop(now + dur + 0.02);
    }
    const body = audio.createOscillator();
    const bg = audio.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(dry ? 210 : 192, now);
    body.frequency.exponentialRampToValueAtTime(dry ? 135 : 118, now + 0.06);
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.exponentialRampToValueAtTime(vel * 0.42, now + 0.002);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    body.connect(bg);
    const bTap = connectDrumOut(bg, audio, kit);
    trackVoice(bg, now, (t) => { try { body.stop(t); } catch {} }, () => { try { bg.disconnect(); if (bTap) bTap.disconnect(); } catch {} }, body);
    body.start(now);
    body.stop(now + 0.1);
    return;
  }

  if (voice === 'hat') {
    if (!drumNoiseBuffer) return;
    const dur = dry ? 0.032 : 0.052;
    const noise = audio.createBufferSource();
    noise.buffer = drumNoiseBuffer;
    const hp = audio.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(dry ? 7400 : 6600, now);
    const ng = audio.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(vel * 0.28, now + 0.0015);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    noise.connect(hp); hp.connect(ng);
    const hTap = connectDrumOut(ng, audio, kit);
    trackVoice(ng, now, (t) => { try { noise.stop(t); } catch {} }, () => { try { ng.disconnect(); hp.disconnect(); if (hTap) hTap.disconnect(); } catch {} }, noise);
    noise.start(now);
    noise.stop(now + dur + 0.015);
    return;
  }

  if (voice === 'tom') {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(dry ? 132 : 124, now);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.14);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vel * 0.72, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (dry ? 0.15 : 0.2));
    osc.connect(gain);
    const tTap = connectDrumOut(gain, audio, kit);
    trackVoice(gain, now, (t) => { try { osc.stop(t); } catch {} }, () => { try { gain.disconnect(); if (tTap) tTap.disconnect(); } catch {} }, osc);
    osc.start(now);
    osc.stop(now + 0.22);
    return;
  }

  if (voice === 'clave' || voice === 'rim') {
    const osc1 = audio.createOscillator();
    const osc2 = audio.createOscillator();
    const gain = audio.createGain();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(voice === 'clave' ? 1780 : 820, now);
    osc2.frequency.setValueAtTime(voice === 'clave' ? 2670 : 1240, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vel * 0.44, now + 0.0015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
    osc1.connect(gain); osc2.connect(gain);
    const cTap = connectDrumOut(gain, audio, kit);
    const stopAll = (t) => { try { osc1.stop(t); } catch {} try { osc2.stop(t); } catch {} };
    trackVoice(gain, now, stopAll, () => { try { gain.disconnect(); if (cTap) cTap.disconnect(); } catch {} }, osc1);
    osc1.start(now); osc2.start(now);
    stopAll(now + 0.06);
  }
}

/**
 * Plays a beat pattern: 4 = kick-snare, 3 = kick/downbeat, 2 = snare/accent, 1 = hi-hat, 0 = rest.
 * Also supports object steps like `{ voice: 'snare', vel: 0.32, offsetMs: 10 }` or `{ hit: 2, vel: 0.35 }`,
 * optional `swing` (0.5 = straight, 0.56 = subtle pocket, 0.66 = triplet shuffle),
 * and dual-voice `layers: { low: [], high: [] }`.
 */
export function playRhythm(pattern = [], { bpm = 108, subdivision = 1, layers = null, groups = null, kit = currentDrumKit, swing = 0.5 } = {}) {
  const stepSec = (60 / Math.max(40, bpm)) / Math.max(1, subdivision);
  const useClick = kit === 'click';
  const swingAmt = clamp(swing, 0.5, 0.75);
  const delayForStep = (i, offsetMs = 0) => {
    const swingShift = (i % 2 === 1) ? (swingAmt - 0.5) * 2 * stepSec : 0;
    return Math.max(0, i * stepSec + swingShift + offsetMs / 1000);
  };

  if (layers && (Array.isArray(layers.low) || Array.isArray(layers.high))) {
    (layers.low || []).forEach((step, i) => {
      const isObj = step && typeof step === 'object';
      const hit = isObj ? (step.hit ?? (step.voice ? 2 : 0)) : step;
      if (hit > 0) {
        const d = delayForStep(i, isObj ? (step.offsetMs || 0) : 0);
        const vel = isObj && step.vel !== undefined ? step.vel : (hit >= 3 ? 0.92 : 0.78);
        if (useClick) playClick({ accent: hit >= 3 ? 3 : 2, delay: d, volume: vel * 0.78 });
        else playDrumHit(isObj && step.voice ? step.voice : resolveRhythmStepVoice(hit, { isLayerLow: true }), d, { velocity: vel, kit });
      }
    });
    (layers.high || []).forEach((step, i) => {
      const isObj = step && typeof step === 'object';
      const hit = isObj ? (step.hit ?? (step.voice ? 1 : 0)) : step;
      if (hit > 0) {
        const d = delayForStep(i, isObj ? (step.offsetMs || 0) : 0);
        const vel = isObj && step.vel !== undefined ? step.vel : (hit >= 2 ? 0.80 : 0.65);
        if (useClick) playClick({ accent: 1, delay: d, volume: vel * 0.78 });
        else playDrumHit(isObj && step.voice ? step.voice : resolveRhythmStepVoice(hit, { isLayerHigh: true }), d, { velocity: vel, kit });
      }
    });
    return;
  }

  const groupStarts = new Set([0]);
  let groupCoverage = 0;
  if (Array.isArray(groups) && groups.length) {
    for (const g of groups) {
      groupStarts.add(groupCoverage);
      groupCoverage += g;
    }
  }
  pattern.forEach((step, i) => {
    const isObj = step && typeof step === 'object';
    const hit = isObj ? (step.hit ?? (step.voice ? 2 : 0)) : step;
    if (hit <= 0) return;
    const d = delayForStep(i, isObj ? (step.offsetMs || 0) : 0);
    const defaultVel = hit >= 3 ? 0.92 : (hit === 2 ? 0.82 : 0.72);
    const vel = isObj && step.vel !== undefined ? step.vel : defaultVel;
    if (useClick) {
      playClick({ accent: hit, delay: d, volume: clamp(vel * 0.74, 0.12, 0.9) });
    } else {
      const hasGroups = groupCoverage > 0 && i < groupCoverage;
      const voice = isObj && step.voice
        ? step.voice
        : resolveRhythmStepVoice(hit, { isGroupStart: groupStarts.has(i), hasGroups });
      playDrumHit(voice, d, { velocity: vel, kit });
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
  osc2.type = 'sine'; // Strictly mode-neutral octave harmonic (no 10x major-3rd overtone)
  osc2.frequency.setValueAtTime(freq * 2, now);
  const g2 = audio.createGain();
  g2.gain.value = 0.22; // Keeps low C3 drone clearly audible on small phone speakers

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
export function playScaleDegree(rootMidi = 60, semitones = 0, { timbre = null } = {}) {
  playDrone(rootMidi - 12, { duration: 2.5, volume: 0.18 });
  // Open 5th over tonic drone anchors tonal center without biasing major vs. minor 3rd
  playChord([rootMidi, rootMidi + 7], { duration: 0.55, delay: 0.08, strum: 0.015, velocity: 0.44, timbre, allowPadTail: false });
  playNote(rootMidi + semitones, { duration: 1.05, delay: 0.95, velocity: 0.88, timbre });
}

/**
 * Unified dispatcher for lesson/card/lab audio payloads (eliminates circular imports).
 */
export function playItemAudio(play) {
  if (!play) return;
  stopAllAudio();
  const timbre = play.timbre || null;
  const effectiveTimbre = timbre || currentTimbre;
  const splitBass = Boolean(play.splitBass ?? (effectiveTimbre !== 'guitar'));
  if (play.kind === 'interval') playInterval(play.midis, { melodic: play.melodic ?? true, descending: Boolean(play.descending), gap: play.gap, velocity: play.velocity ?? 0.85, timbre });
  else if (play.kind === 'chord') playChord(play.midis, { velocity: play.velocity ?? 0.72, timbre, splitBass });
  else if (play.kind === 'scale') playScale(play.midis, { step: play.step, velocity: play.velocity ?? 0.78, crescendo: Boolean(play.crescendo), timbre });
  else if (play.kind === 'progression') playProgression(play.chords, { beat: play.beat ?? 0.88, timbre, splitBass });
  else if (play.kind === 'rhythm') playRhythm(play.pattern, { bpm: play.bpm || 108, subdivision: play.subdivision || 1, layers: play.layers || null, groups: play.groups || null, kit: play.kit || currentDrumKit, swing: play.swing ?? 0.5 });
  else if (play.kind === 'degree') playScaleDegree(play.rootMidi ?? 60, play.semitones ?? 0, { timbre });
}
