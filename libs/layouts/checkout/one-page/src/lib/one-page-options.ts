import { Options } from '@marketplace/core/configuration/util';

const SUMMARY_SIDES = ['start', 'end'] as const;

export interface OnePageOptions {
  readonly summarySide: (typeof SUMMARY_SIDES)[number];
  readonly tinted: boolean;
}

export const DEFAULTS: OnePageOptions = { summarySide: 'end', tinted: true };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ summarySide, tinted }: Options): OnePageOptions {
  return {
    summarySide:
      SUMMARY_SIDES.find((known) => known === summarySide) ??
      DEFAULTS.summarySide,
    tinted: typeof tinted === 'boolean' ? tinted : DEFAULTS.tinted,
  };
}
