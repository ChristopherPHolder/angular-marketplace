import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a bento grid. */
export interface BentoOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** Which side the largest tile is on. */
  readonly lead: 'start' | 'end';
  /** How high a row is at least, in pixels. */
  readonly rowHeight: number;
  /** Give every tile a background and round corners. */
  readonly framed: boolean;
}

export const BENTO_DEFAULTS: BentoOptions = {
  gap: 'medium',
  lead: 'start',
  rowHeight: 180,
  framed: true,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<BentoOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readBentoOptions(options: Options): BentoOptions {
  const defaults = BENTO_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    lead: oneOf(options['lead'], ['start', 'end'], defaults.lead),
    rowHeight: whole(options['rowHeight'], 80, 480, defaults.rowHeight),
    framed: yesOrNo(options['framed'], defaults.framed),
  };
}

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}

function whole(
  value: unknown,
  least: number,
  most: number,
  otherwise: number,
): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(most, Math.max(least, Math.round(value)))
    : otherwise;
}

function yesOrNo(value: unknown, otherwise: boolean): boolean {
  return typeof value === 'boolean' ? value : otherwise;
}
