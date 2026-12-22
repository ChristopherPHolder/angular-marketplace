import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a stack. */
export interface StackOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** Draw a line between the widgets. */
  readonly dividers: boolean;
  /** How much of a desktop screen it fills. */
  readonly width: 'full' | 'reading';
  /** How many a phone shows before "Show more". 0 shows all. */
  readonly foldAfter: number;
}

export const STACK_DEFAULTS: StackOptions = {
  gap: 'medium',
  dividers: false,
  width: 'full',
  foldAfter: 0,
};

/** In units of `--space`. */
export const GAP_SIZES: Readonly<Record<StackOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readStackOptions(options: Options): StackOptions {
  const defaults = STACK_DEFAULTS;
  return {
    gap: oneOf(
      options['gap'],
      ['none', 'small', 'medium', 'large'],
      defaults.gap,
    ),
    dividers: yesOrNo(options['dividers'], defaults.dividers),
    width: oneOf(options['width'], ['full', 'reading'], defaults.width),
    foldAfter: whole(options['foldAfter'], 0, 20, defaults.foldAfter),
  };
}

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
