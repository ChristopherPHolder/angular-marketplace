import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;

export interface SideMenuOptions {
  readonly side: (typeof SIDES)[number];
  readonly card: boolean;
}

export const DEFAULTS: SideMenuOptions = { side: 'start', card: true };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ side, card }: Options): SideMenuOptions {
  return {
    side: SIDES.find((known) => known === side) ?? DEFAULTS.side,
    card: typeof card === 'boolean' ? card : DEFAULTS.card,
  };
}
