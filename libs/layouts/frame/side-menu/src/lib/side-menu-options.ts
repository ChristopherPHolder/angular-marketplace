import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;

export interface SideMenuOptions {
  readonly side: (typeof SIDES)[number];
  readonly folded: boolean;
}

export const SIDE_MENU_DEFAULTS: SideMenuOptions = {
  side: 'start',
  folded: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readSideMenuOptions({
  side,
  folded,
}: Options): SideMenuOptions {
  return {
    side: SIDES.find((known) => known === side) ?? SIDE_MENU_DEFAULTS.side,
    folded: typeof folded === 'boolean' ? folded : SIDE_MENU_DEFAULTS.folded,
  };
}
