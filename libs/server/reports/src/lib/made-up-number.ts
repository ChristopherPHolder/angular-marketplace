import { bucketOf } from '@marketplace/toolkit/ids';

/** Looks random, but the same text always gives the same number. */
export function madeUpNumber(about: string, min: number, max: number): number {
  return min + (bucketOf(about, 10_000) / 10_000) * (max - min);
}
