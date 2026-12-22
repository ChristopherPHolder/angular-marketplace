import { WearPart } from './wear-meter-options';

export interface WhatIsLeft {
  /** From 0 for worn out to 1 for new. */
  readonly share: number;
  /** With the use that was asked for. Unknown when nobody said what a year takes. */
  readonly years?: number;
}

/**
 * How much of a part is left. Some things get less, such as a tread, and some
 * more, such as hours, so what counts is which end is the worn one.
 *
 * @param use 1 for normal use, 2 for twice as much
 */
export function whatIsLeft(
  measured: number,
  { fresh, worn, perYear }: Pick<WearPart, 'fresh' | 'worn' | 'perYear'>,
  use = 1,
): WhatIsLeft | undefined {
  if (fresh === worn) return undefined;
  const share = Math.min(1, Math.max(0, (measured - worn) / (fresh - worn)));
  if (!perYear || !use) return { share };
  return { share, years: (share * Math.abs(fresh - worn)) / (perYear * use) };
}
