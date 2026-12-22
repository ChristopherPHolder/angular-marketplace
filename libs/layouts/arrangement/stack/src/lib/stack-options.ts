import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about a stack. */
export interface StackOptions {
  /** Distance between the widgets. */
  readonly gap: 'none' | 'small' | 'medium' | 'large';
  /** Draw a line between the widgets. */
  readonly dividers: boolean;
  /** All of the space, or a column that reads well. */
  readonly width: 'full' | 'reading';
  /** How many show in a narrow place before "Show more". 0 shows all. */
  readonly foldAfter: number;
}

export const STACK_DEFAULTS: StackOptions = {
  gap: 'medium',
  dividers: false,
  width: 'full',
  foldAfter: 0,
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
    foldAfter: between(0, options['foldAfter'], 20, defaults.foldAfter),
  };
}

/** In units of `--space`. */
export const GAPS: Readonly<Record<StackOptions['gap'], number>> = {
  none: 0,
  small: 2,
  medium: 4,
  large: 8,
};

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const yesOrNo = (value: unknown, otherwise: boolean) =>
  typeof value === 'boolean' ? value : otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;
