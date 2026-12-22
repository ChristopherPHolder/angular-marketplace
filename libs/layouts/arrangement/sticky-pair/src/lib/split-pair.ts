import { LayoutItem } from '@marketplace/core/layout/util';
import { StickyPairOptions } from './sticky-pair-options';

export interface Pair {
  readonly sticky: LayoutItem | undefined;
  readonly moving: readonly LayoutItem[];
}

/** One widget stays, all the others scroll past it. */
export function splitPair(
  items: readonly LayoutItem[],
  which: StickyPairOptions['sticky'],
): Pair {
  return which === 'first'
    ? { sticky: items[0], moving: items.slice(1) }
    : { sticky: items.at(-1), moving: items.slice(0, -1) };
}
