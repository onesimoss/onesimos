'use client';

/**
 * Onesimos Client-Side Educational Skills Engine
 * Decompiled and adapted from teacher.dev open-source repositories (Apache-2.0)
 * STRICT LOCAL STORAGE ONLY: Zero database or backend interactions.
 */

// Isolated LocalStorage Keys
export const ONESIMOS_STORAGE_KEYS = {
  FLASHCARDS: 'onesimos_flashcards_deck_v1',
  MORPHOLOGY: 'onesimos_morphology_progress_v1',
  SOUND_LAB: 'onesimos_sound_lab_v1',
  VOCAB_SLEUTH: 'onesimos_vocab_sleuth_v1',
  MATH_FACTS: 'onesimos_math_facts_v1',
  CLOCK_PENDING: 'onesimos_clock_pending_v1',
  CLOCK_ROUNDS: 'onesimos_clock_rounds_v1',
  FRACTION_FUN: 'onesimos_fraction_fun_v1',
  READING_CIRCLES: 'onesimos_reading_circles_v1',
} as const;

// 1. Growing Reader Alignment Thresholds
export const ALIGNMENT_CONFIG = {
  RESTART_PENALTY: 1.5,
  SKIP_TRANSCRIPT: 0.4,
  FORWARD_GAP: 0.3,
  BACK_PER_WORD: 0.05,
  MIN_WORD_LEN_FOR_FUZZY: 4,
  FRAME_MS: 20,
  FLOOR_PERCENTILE: 0.02,
  LOUD_PERCENTILE: 0.90,
  ONSET_THRESHOLD: 0.25,
  RELEASE_THRESHOLD: 0.12,
  CLICK_HOLD_FRAMES: 3,
  SNAPBACK_MIN_MS: 500,
  SNAPBACK_MAX_MS: 800,
};

export function editDistanceAtMostOne(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let edits = 0;
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] !== b[j]) {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else { i++; j++; }
    } else {
      i++;
      j++;
    }
  }
  return true;
}

// 2. Sliding-Gap Deck Shuffle (MIN_GAP = 3)
export function pickNextFlashcardIndex(deckLen: number, history: number[], minGap = 3): number {
  if (deckLen <= minGap + 1) return Math.floor(Math.random() * deckLen);
  const blocked = new Set(history.slice(-minGap));
  const validIndices: number[] = [];
  for (let i = 0; i < deckLen; i++) {
    if (!blocked.has(i)) validIndices.push(i);
  }
  return validIndices[Math.floor(Math.random() * validIndices.length)];
}

// 3. Morphology Feedback Timers
export const MORPHOLOGY_TIMERS = {
  CORRECT_MS: 1600,
  BOUNCE_MS: 700,
};

// 4. Vocab Sleuth 64-bit cyrb53 Hash
export function cyrb53(str: string, seed = 0x76637331): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch: number; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

// 5. Proportional Continuous Hour Hand Angles
export function calculateClockAngles(hour: number, minute: number): { hourAngle: number; minuteAngle: number } {
  const normalizedHour = hour % 12;
  const hourAngle = (normalizedHour + minute / 60) * 30;
  const minuteAngle = minute * 6;
  return { hourAngle, minuteAngle };
}

// 6. Fraction Clearance
export function clearOfCuts(angleDeg: number, cutsCount: number, marginDeg = 4): boolean {
  const slice = 360 / cutsCount;
  const norm = ((angleDeg % 360) + 360) % 360;
  const rem = norm % slice;
  return rem > marginDeg && rem < slice - marginDeg;
}

// Safe Browser LocalStorage Helpers
export function loadLocalState<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function saveLocalState<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
