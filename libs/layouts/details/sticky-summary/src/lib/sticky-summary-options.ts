import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;
const CARDS = ['raised', 'plain'] as const;

export interface StickySummaryOptions {
  readonly side: (typeof SIDES)[number];
  readonly card: (typeof CARDS)[number];
}

export const DEFAULTS: StickySummaryOptions = { side: 'end', card: 'raised' };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ side, card }: Options): StickySummaryOptions {
  return {
    side: SIDES.find((known) => known === side) ?? DEFAULTS.side,
    card: CARDS.find((known) => known === card) ?? DEFAULTS.card,
  };
}
