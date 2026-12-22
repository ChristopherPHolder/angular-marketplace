import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about an accordion. */
export interface AccordionOptions {
  /** Start with the first part open. */
  readonly openFirst: boolean;
  /** Whether several parts can be open together. */
  readonly several: boolean;
  /** Lines between the parts, or a card for each. */
  readonly look: 'lines' | 'cards';
  /** How many columns there are when there is room. */
  readonly columns: number;
  /** Where the names of the parts are in the outline of the page. */
  readonly headingLevel: number;
}

export const ACCORDION_DEFAULTS: AccordionOptions = {
  openFirst: true,
  several: false,
  look: 'lines',
  columns: 1,
  headingLevel: 3,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readAccordionOptions(options: Options): AccordionOptions {
  const defaults = ACCORDION_DEFAULTS;
  return {
    openFirst: yesOrNo(options['openFirst'], defaults.openFirst),
    several: yesOrNo(options['several'], defaults.several),
    look: oneOf(options['look'], ['lines', 'cards'], defaults.look),
    columns: between(1, options['columns'], 2, defaults.columns),
    headingLevel: between(2, options['headingLevel'], 6, defaults.headingLevel),
  };
}

const yesOrNo = (value: unknown, otherwise: boolean) =>
  typeof value === 'boolean' ? value : otherwise;

const oneOf = <T>(value: unknown, choices: readonly T[], otherwise: T) =>
  choices.find((choice) => choice === value) ?? otherwise;

const between = (least: number, value: unknown, most: number, other: number) =>
  Number.isFinite(value)
    ? Math.min(most, Math.max(least, value as number))
    : other;
