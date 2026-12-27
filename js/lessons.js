/**
 * Sonata — Merged Interactive Music Theory Lessons (48/48 handcrafted!)
 */

import { LESSONS_L1 } from './lessons-l1.js';
import { LESSONS_L2 } from './lessons-l2.js';
import { LESSONS_L3 } from './lessons-l3.js';
import { esc } from './utils.js';

export const LESSON_CONTENT = {
  ...LESSONS_L1,
  ...LESSONS_L2,
  ...LESSONS_L3
};

/**
 * Returns the handcrafted multi-slide lesson for any roadmap topic.
 * Falls back gracefully only if an unknown custom topic is passed.
 */
export function getLessonForTopic(item) {
  if (LESSON_CONTENT[item.id]) return LESSON_CONTENT[item.id];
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
