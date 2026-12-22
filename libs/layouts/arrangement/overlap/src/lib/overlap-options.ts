import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about overlapping widgets. */
export interface OverlapOptions {
  /** Where the widgets on top are on a desktop. */
  readonly side: 'start' | 'end';
  /** Where they are from top to bottom on a desktop. */
  readonly align: 'start' | 'center' | 'end';
  /** How far they lie over the one below. */
  readonly overlap: 'small' | 'medium' | 'large';
  /** Give the widgets on top a background and a shadow, so they stay readable. */
  readonly framed: boolean;
}

export const OVERLAP_DEFAULTS: OverlapOptions = {
  side: 'end',
  align: 'center',
  overlap: 'medium',
  framed: true,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readOverlapOptions(options: Options): OverlapOptions {
  const defaults = OVERLAP_DEFAULTS;
  return {
    side: oneOf(options['side'], ['start', 'end'], defaults.side),
    align: oneOf(options['align'], ['start', 'center', 'end'], defaults.align),
    overlap: oneOf(
      options['overlap'],
      ['small', 'medium', 'large'],
      defaults.overlap,
    ),
    framed: yesOrNo(options['framed'], defaults.framed),
  };
}

/** In columns, out of twelve. */
export const OVERLAP_ON_DESKTOP: Readonly<
  Record<OverlapOptions['overlap'], number>
> = { small: 1, medium: 2, large: 4 };

/** In pixels. */
export const OVERLAP_ON_PHONE: Readonly<
  Record<OverlapOptions['overlap'], number>
> = { small: 24, medium: 56, large: 112 };

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}

function yesOrNo(value: unknown, otherwise: boolean): boolean {
  return typeof value === 'boolean' ? value : otherwise;
}
