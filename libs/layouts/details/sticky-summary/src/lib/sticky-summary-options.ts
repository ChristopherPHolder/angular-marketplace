import { Options } from '@marketplace/core/configuration/util';

const SIDES = ['start', 'end'] as const;
const RELATEDS = ['beside', 'below'] as const;

export interface StickySummaryOptions {
  readonly side: (typeof SIDES)[number];
  readonly related: (typeof RELATEDS)[number];
}

export const STICKY_SUMMARY_DEFAULTS: StickySummaryOptions = {
  side: 'end',
  related: 'below',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readStickySummaryOptions({
  side,
  related,
}: Options): StickySummaryOptions {
  return {
    side: SIDES.find((known) => known === side) ?? STICKY_SUMMARY_DEFAULTS.side,
    related:
      RELATEDS.find((known) => known === related) ??
      STICKY_SUMMARY_DEFAULTS.related,
  };
}
