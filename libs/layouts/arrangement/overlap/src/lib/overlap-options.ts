import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about overlapping widgets. */
export interface OverlapOptions {
  /** Which side the widgets on top are on. In a narrow place they are below. */
  readonly side: 'start' | 'end';
  /** Where they are from top to bottom when they are at the side. */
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

/** How far they lie over the first: sideways in columns out of twelve, and upwards in pixels. */
export const OVERLAPS: Readonly<
  Record<
    OverlapOptions['overlap'],
    { readonly columns: number; readonly pixels: number }
  >
> = {
  small: { columns: 1, pixels: 24 },
  medium: { columns: 2, pixels: 56 },
  large: { columns: 4, pixels: 112 },
};

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const yesOrNo = (value: unknown, otherwise: boolean) =>
  typeof value === 'boolean' ? value : otherwise;
