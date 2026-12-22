export type Level = 'plain' | 'good' | 'fair' | 'poor';

export interface Limits {
  readonly min: number;
  readonly max: number;
  readonly low?: number;
  readonly high?: number;
  readonly optimum?: number;
}

/** Judges a value the way browsers do for `<meter>`: by the parts between it and the best one. */
export function levelOf(value: number, limits: Limits): Level {
  const { min, max, optimum } = limits;
  if (optimum === undefined) return 'plain';
  const low = limits.low ?? min;
  const high = limits.high ?? max;
  const part = (of: number) => (of < low ? 0 : of > high ? 2 : 1);
  const distance = Math.abs(part(value) - part(optimum));
  return (['good', 'fair', 'poor'] as const)[distance];
}
