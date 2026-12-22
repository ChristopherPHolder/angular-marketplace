import { Options } from '@marketplace/core/configuration/util';

const BARS = ['floating', 'attached'] as const;
const RAILS = ['start', 'end'] as const;

export interface BottomTabsOptions {
  readonly bar: (typeof BARS)[number];
  readonly rail: (typeof RAILS)[number];
  readonly hideOnScroll: boolean;
}

export const DEFAULTS: BottomTabsOptions = {
  bar: 'floating',
  rail: 'start',
  hideOnScroll: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  bar,
  rail,
  hideOnScroll,
}: Options): BottomTabsOptions {
  return {
    bar: BARS.find((known) => known === bar) ?? DEFAULTS.bar,
    rail: RAILS.find((known) => known === rail) ?? DEFAULTS.rail,
    hideOnScroll:
      typeof hideOnScroll === 'boolean' ? hideOnScroll : DEFAULTS.hideOnScroll,
  };
}
