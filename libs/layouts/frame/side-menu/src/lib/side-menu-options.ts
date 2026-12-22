import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;

export interface SideMenuOptions {
  readonly side: (typeof SIDES)[number];
  /** On large screens. A phone always starts without it. */
  readonly folded: boolean;
}

export const DEFAULTS: SideMenuOptions = { side: 'start', folded: false };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ side, folded }: Options): SideMenuOptions {
  return {
    side: SIDES.find((known) => known === side) ?? DEFAULTS.side,
    folded: typeof folded === 'boolean' ? folded : DEFAULTS.folded,
  };
}
