import { Options } from '@marketplace/core/configuration/util';

const TABS_ATS = ['top', 'bottom'] as const;
const SIDES = ['beside', 'below'] as const;

export interface TabsOptions {
  readonly tabsAt: (typeof TABS_ATS)[number];
  readonly side: (typeof SIDES)[number];
}

export const DEFAULTS: TabsOptions = { tabsAt: 'top', side: 'beside' };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ tabsAt, side }: Options): TabsOptions {
  return {
    tabsAt: TABS_ATS.find((known) => known === tabsAt) ?? DEFAULTS.tabsAt,
    side: SIDES.find((known) => known === side) ?? DEFAULTS.side,
  };
}
