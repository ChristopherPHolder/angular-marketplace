import { bucketOf } from '@marketplace/toolkit/ids';

/**
 * A number below `groups`, always the same for the same text. `bucketOf()` alone
 * gives ids with the same ending related numbers, so somebody's group in one
 * experiment would say something about their group in the next.
 */
export function groupOf(text: string, groups: number): number {
  let hash = bucketOf(text, 2 ** 32);
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) % groups;
}
