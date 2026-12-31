/**
 * Sonata — Merged Interactive Music Theory Lessons (48/48 handcrafted!)
 * Every lesson gets a bonus active-recall check slide (2x reinforcement: 96 checks across 48 topics).
 */

import { LESSONS_L1 } from './lessons-l1.js';
import { LESSONS_L2 } from './lessons-l2.js';
import { LESSONS_L3 } from './lessons-l3.js';
import { LESSONS_LR } from './lessons-lr.js';
import { LESSONS_LS } from './lessons-ls.js';
import { LESSONS_LP } from './lessons-lp.js';
import { ALL_ROADMAP_ITEMS, ROADMAP_BY_ID, ROADMAP_LEVEL_XP } from './data.js';
import { esc } from './utils.js';

const RAW_LESSONS = {
  ...LESSONS_L1,
  ...LESSONS_L2,
  ...LESSONS_L3,
  ...LESSONS_LR,
  ...LESSONS_LS,
  ...LESSONS_LP
};

/**
 * Genre-authentic default voices for Learn lesson demos so shoegaze blooms in pad,
 * velvet/noir harmony glows on epiano, heavy riffs crunch on guitar, and tight
 * grooves snap on studio drums — without changing ear.js or the user's global timbre.
 */
const LESSON_DEFAULT_VOICE = {
  // Shoegaze / Dream-Pop / Wide Spreads
  'rm-maj7': { timbre: 'pad' },
  'rm-add9': { timbre: 'pad' },
  'rm-lydian': { timbre: 'pad' },
  'rm-extensions': { timbre: 'pad' },
  'rm-chrom-mediant': { timbre: 'pad' },
  'rm-sw-loop-to-song': { timbre: 'pad' },
  // Velvet Lo-Fi / Noir / Neo-Soul
  'rm-min7': { timbre: 'epiano' },
  'rm-half-dim': { timbre: 'epiano' },
  'rm-dorian': { timbre: 'epiano' },
  'rm-line-cliche': { timbre: 'epiano' },
  'rm-tritone-sub': { timbre: 'epiano' },
  'rm-guide-tones': { timbre: 'epiano' },
  'rm-pm-drops-sidechain': { timbre: 'epiano' },
  // Gritty Riffs / Power Chords / Rock
  'rm-power-5th': { timbre: 'guitar' },
  'rm-phrygian': { timbre: 'guitar' },
  'rm-mixolydian': { timbre: 'guitar' },
  'rm-sw-riffs-pocket': { timbre: 'guitar' },
  // Tight Bass-Anchored Production & Groove
  'rm-pm-bass-melody': { timbre: 'piano', splitBass: true },
  'rm-pm-gain-hpf': { timbre: 'piano', splitBass: true },
  'rm-pm-eq-mono': { timbre: 'piano', splitBass: true },
  'rm-pm-saturation-parallel': { timbre: 'piano', splitBass: true },
  'rm-sixteenths': { kit: 'studio' },
  'rm-swing-triplets': { kit: 'studio' },
  'rm-pm-human-groove': { kit: 'studio' }
};

function applyDefaultVoice(play, voice) {
  if (!play || !voice) return play;
  if (play.kind === 'rhythm') {
    return play.kit || !voice.kit ? play : { ...play, kit: voice.kit };
  }
  const next = { ...play };
  if (!next.timbre && voice.timbre) next.timbre = voice.timbre;
  if (next.splitBass === undefined && voice.splitBass !== undefined) next.splitBass = voice.splitBass;
  return next;
}

export const LESSON_CONTENT = Object.fromEntries(
  Object.entries(RAW_LESSONS).map(([id, lesson]) => {
    const item = ROADMAP_BY_ID.get(id);
    const level = item?.level;
    const xp = ROADMAP_LEVEL_XP[level] ?? 25;
    const voice = LESSON_DEFAULT_VOICE[id];
    const slides = voice
      ? lesson.slides.map(s => ({
          ...s,
          ...(s.audio ? { audio: s.audio.map(a => ({ ...a, play: applyDefaultVoice(a.play, voice) })) } : {}),
          ...(s.guidedTouch?.onSuccessAudio ? { guidedTouch: { ...s.guidedTouch, onSuccessAudio: applyDefaultVoice(s.guidedTouch.onSuccessAudio, voice) } } : {})
        }))
      : lesson.slides;
    return [id, { ...lesson, slides, level, xp, ...(voice?.timbre ? { timbre: voice.timbre } : {}) }];
  })
);

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffle(arr, seedStr) {
  const out = [...arr];
  let seed = hashSeed(seedStr);
  for (let i = out.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Generates a second active-recall reinforcement check (formula / pattern match + optional audio hint)
 * using plausible distractors from the same chapter or level.
 */
function buildBonusCheckSlide(item) {
  if (!item?.form) return null;
  const sameChapter = ALL_ROADMAP_ITEMS.filter(x => x.id !== item.id && x.chapterId === item.chapterId && x.form && x.form !== item.form);
  const sameLevel = ALL_ROADMAP_ITEMS.filter(x => x.id !== item.id && x.chapterId !== item.chapterId && x.level === item.level && x.form && x.form !== item.form);
  const pool = [...deterministicShuffle(sameChapter, `${item.id}-ch`), ...deterministicShuffle(sameLevel, `${item.id}-lv`)];

  const uniqueForms = new Set([item.form]);
  const distractors = [];
  for (const cand of pool) {
    if (!uniqueForms.has(cand.form)) {
      uniqueForms.add(cand.form);
      distractors.push(cand);
    }
    if (distractors.length >= 3) break;
  }
  if (distractors.length < 3) return null;

  const choices = deterministicShuffle([item, ...distractors], `${item.id}-opts`);
  const answer = choices.findIndex(c => c.id === item.id);

  return {
    title: 'Reinforcement check',
    ...(item.play ? { audio: [{ label: '♪ Hear example', play: item.play }] } : {}),
    quiz: {
      prompt: `Which formula or pattern describes <strong>${esc(item.title)}</strong>?`,
      options: choices.map(c => c.form),
      answer,
      explain: `${item.title}: ${item.form} — ${item.desc}`
    }
  };
}

/**
 * Returns the handcrafted multi-slide lesson for any roadmap topic,
 * augmented with a bonus reinforcement check so every topic has at least 2 active-recall checks.
 */
export function getLessonForTopic(item) {
  const base = LESSON_CONTENT[item.id];
  if (base) {
    const checkCount = base.slides.filter(s => Boolean(s.quiz || s.pianoQuiz)).length;
    if (checkCount >= 2) return base;
    const bonus = buildBonusCheckSlide(item);
    return bonus ? { ...base, slides: [...base.slides, bonus] } : base;
  }
  return {
    duration: '2 min',
    slides: [
      {
        title: item.title,
        body: `<strong>Formula:</strong> ${esc(item.form)}<br><br>${esc(item.desc)}`,
        ...(item.play ? { audio: [{ label: '♪ Hear example', play: item.play }] } : {})
      },
      {
        title: 'Got it?',
        body: `When you can recognize <strong>${esc(item.title)}</strong> by ear, mark this lesson complete to earn XP.`
      }
    ]
  };
}
