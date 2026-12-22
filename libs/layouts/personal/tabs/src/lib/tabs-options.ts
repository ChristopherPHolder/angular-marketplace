import { Options } from '@marketplace/core/configuration/util';

const TABS_ATS = ['top', 'bottom'] as const;
const SIDES = ['beside', 'below'] as const;

export interface TabsOptions {
  readonly tabsAt: (typeof TABS_ATS)[number];
  readonly side: (typeof SIDES)[number];
}

export const TABS_DEFAULTS: TabsOptions = { tabsAt: 'top', side: 'beside' };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readTabsOptions({ tabsAt, side }: Options): TabsOptions {
  return {
    tabsAt: TABS_ATS.find((known) => known === tabsAt) ?? TABS_DEFAULTS.tabsAt,
    side: SIDES.find((known) => known === side) ?? TABS_DEFAULTS.side,
  };
}
