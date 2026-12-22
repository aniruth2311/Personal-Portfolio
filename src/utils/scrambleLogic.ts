export const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·#-';
export const SCRAMBLE_MIN_DURATION_MS = 250;
export const SCRAMBLE_MAX_DURATION_MS = 400;
export const SCRAMBLE_DEFAULT_DURATION_MS = 320;
export const SCRAMBLE_FRAME_INTERVAL_MS = 20;

const PRESERVED_CHAR_PATTERN = /[\s.,:;!?()[\]{}'"&·\-–—•+|]/;

export function clampScrambleDurationMs(durationSeconds: number): number {
  const rawMs = Math.round(durationSeconds * 1000);
  if (!Number.isFinite(rawMs)) {
    return SCRAMBLE_DEFAULT_DURATION_MS;
  }
  return Math.max(SCRAMBLE_MIN_DURATION_MS, Math.min(SCRAMBLE_MAX_DURATION_MS, rawMs));
}

export interface ScrambleFrameParts {
  resolved: string;
  iceEdge: string;
  cobaltTail: string;
  isComplete: boolean;
}

export function computeScrambleFrame(
  original: string,
  progress: number,
  randomFn: () => number = Math.random,
  edgeLength = 4,
): ScrambleFrameParts {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1 || original.length === 0) {
    return {
      resolved: original,
      iceEdge: '',
      cobaltTail: '',
      isComplete: true,
    };
  }

  const length = original.length;
  const resolvedCount = Math.floor(clamped * length);
  const resolved = original.slice(0, resolvedCount);

  let iceEdge = '';
  let cobaltTail = '';

  const maxScrambleChars = SCRAMBLE_CHARS.length;
  for (let i = resolvedCount; i < length; i++) {
    const ch = original[i];
    const nextChar = PRESERVED_CHAR_PATTERN.test(ch)
      ? ch
      : SCRAMBLE_CHARS[Math.floor(randomFn() * maxScrambleChars) % maxScrambleChars];

    if (i - resolvedCount < edgeLength) {
      iceEdge += nextChar;
    } else {
      cobaltTail += nextChar;
    }
  }

  return {
    resolved,
    iceEdge,
    cobaltTail,
    isComplete: false,
  };
}
