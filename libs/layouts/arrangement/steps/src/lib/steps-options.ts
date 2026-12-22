import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about steps. */
export interface StepsOptions {
  /** One step after another, or any step at any time. */
  readonly order: 'fixed' | 'free';
  /** Where the names of the steps are in the outline of the page. */
  readonly headingLevel: number;
}

export const STEPS_DEFAULTS: StepsOptions = {
  order: 'fixed',
  headingLevel: 2,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readStepsOptions(options: Options): StepsOptions {
  const defaults = STEPS_DEFAULTS;
  return {
    order: oneOf(options['order'], ['fixed', 'free'], defaults.order),
    headingLevel: between(2, options['headingLevel'], 6, defaults.headingLevel),
  };
}

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;
