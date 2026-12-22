import { Options } from '@marketplace/core/configuration/util';

const BARS = ['floating', 'attached'] as const;
const FOOTERS = ['open', 'folded'] as const;
const RAILS = ['start', 'end'] as const;

export interface BottomTabsOptions {
  readonly bar: (typeof BARS)[number];
  /** Apps rarely show a footer, but the law may still ask for what is in it. */
  readonly footer: (typeof FOOTERS)[number];
  readonly rail: (typeof RAILS)[number];
  readonly hideOnScroll: boolean;
}

export const BOTTOM_TABS_DEFAULTS: BottomTabsOptions = {
  bar: 'floating',
  footer: 'folded',
  rail: 'start',
  hideOnScroll: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readBottomTabsOptions({
  bar,
  footer,
  rail,
  hideOnScroll,
}: Options): BottomTabsOptions {
  return {
    bar: BARS.find((known) => known === bar) ?? BOTTOM_TABS_DEFAULTS.bar,
    footer:
      FOOTERS.find((known) => known === footer) ?? BOTTOM_TABS_DEFAULTS.footer,
    rail: RAILS.find((known) => known === rail) ?? BOTTOM_TABS_DEFAULTS.rail,
    hideOnScroll:
      typeof hideOnScroll === 'boolean'
        ? hideOnScroll
        : BOTTOM_TABS_DEFAULTS.hideOnScroll,
  };
}
