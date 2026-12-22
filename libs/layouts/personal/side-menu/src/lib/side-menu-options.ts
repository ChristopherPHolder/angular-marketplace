import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;

export interface SideMenuOptions {
  readonly side: (typeof SIDES)[number];
  readonly menuOpen: boolean;
}

export const SIDE_MENU_DEFAULTS: SideMenuOptions = {
  side: 'start',
  menuOpen: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readSideMenuOptions({
  side,
  menuOpen,
}: Options): SideMenuOptions {
  return {
    side: SIDES.find((known) => known === side) ?? SIDE_MENU_DEFAULTS.side,
    menuOpen:
      typeof menuOpen === 'boolean' ? menuOpen : SIDE_MENU_DEFAULTS.menuOpen,
  };
}
