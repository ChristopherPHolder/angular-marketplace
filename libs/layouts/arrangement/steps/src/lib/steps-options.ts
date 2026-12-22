import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about steps. */
export interface StepsOptions {
  /** One step after another, or any step at any time. */
  readonly order: 'fixed' | 'free';
  /** Where the list of steps is on a desktop. */
  readonly position: 'top' | 'side';
  /** Show a number with each step. */
  readonly numbered: boolean;
  /** Where the names of the steps are in the outline of the page. */
  readonly headingLevel: number;
}

export const STEPS_DEFAULTS: StepsOptions = {
  order: 'fixed',
  position: 'top',
  numbered: true,
  headingLevel: 2,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readStepsOptions(options: Options): StepsOptions {
  const defaults = STEPS_DEFAULTS;
  return {
    order: oneOf(options['order'], ['fixed', 'free'], defaults.order),
    position: oneOf(options['position'], ['top', 'side'], defaults.position),
    numbered: yesOrNo(options['numbered'], defaults.numbered),
    headingLevel: whole(options['headingLevel'], 2, 6, defaults.headingLevel),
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
