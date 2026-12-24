import {
  PLATFORM_ID,
  TransferState,
  afterNextRender,
  inject,
  makeStateKey,
} from '@angular/core';
import { isPlatformServer } from '@angular/common';

/**
 * A number that is another one at every visit, such as for an order by chance.
 * The browser starts with the one the server drew the page with, so nothing
 * jumps when it takes over.
 *
 * @param name two things with the same name on one page get the same number
 */
export function injectVisitSeed(name: string): number {
  const state = inject(TransferState);
  const key = makeStateKey<number>(`seed:${name}`);
  const known = state.get(key, undefined);
  const seed = known ?? Math.floor(Math.random() * 2 ** 31);
  if (isPlatformServer(inject(PLATFORM_ID))) state.set(key, seed);
  // Only for the page the server drew. The next visit has a number of its own.
  else if (known !== undefined) afterNextRender(() => state.remove(key));
  return seed;
}
