/**
 * Sonata — Shared Pure Utilities
 */

const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ESC_MAP[m]);
}

export function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

/**
 * Picks a random element from `arr`, avoiding `lastValue` when possible.
 */
export function pickNoRepeat(arr, lastValue = undefined, getKey = x => x) {
  if (!arr.length) return undefined;
  if (arr.length === 1) return arr[0];
  const lastKey = (lastValue !== undefined && lastValue !== null)
    ? (typeof lastValue === 'object' ? getKey(lastValue) : lastValue)
    : undefined;
  let candidate;
  for (let i = 0; i < 6; i++) {
    candidate = arr[Math.floor(Math.random() * arr.length)];
    if (getKey(candidate) !== lastKey) return candidate;
  }
  return candidate;
}

export function debounce(fn, ms = 120) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
