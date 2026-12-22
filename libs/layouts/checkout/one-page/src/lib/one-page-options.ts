import { Options } from '@marketplace/core/configuration/util';

const SUMMARY_SIDES = ['start', 'end'] as const;

export interface OnePageOptions {
  readonly summaryOpen: boolean;
  readonly summarySide: (typeof SUMMARY_SIDES)[number];
}

export const ONE_PAGE_DEFAULTS: OnePageOptions = {
  summaryOpen: false,
  summarySide: 'end',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOnePageOptions({
  summaryOpen,
  summarySide,
}: Options): OnePageOptions {
  return {
    summaryOpen:
      typeof summaryOpen === 'boolean'
        ? summaryOpen
        : ONE_PAGE_DEFAULTS.summaryOpen,
    summarySide:
      SUMMARY_SIDES.find((known) => known === summarySide) ??
      ONE_PAGE_DEFAULTS.summarySide,
  };
}
