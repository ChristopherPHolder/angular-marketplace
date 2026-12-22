import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about an accordion. */
export interface AccordionOptions {
  /** Start with the first part open. */
  readonly openFirst: boolean;
  /** Whether several parts can be open together. */
  readonly several: boolean;
  /** Lines between the parts, or a card for each. */
  readonly look: 'lines' | 'cards';
  /** How many columns a desktop shows. */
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
    columns: whole(options['columns'], 1, 2, defaults.columns),
    headingLevel: whole(options['headingLevel'], 2, 6, defaults.headingLevel),
  };
}

function yesOrNo(value: unknown, otherwise: boolean): boolean {
  return typeof value === 'boolean' ? value : otherwise;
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
