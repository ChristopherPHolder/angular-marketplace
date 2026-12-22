import { Options } from '@marketplace/core/configuration/util';

const FIRSTS = ['main', 'summary'] as const;

export interface AccordionOptions {
  readonly first: (typeof FIRSTS)[number];
  readonly numbered: boolean;
}

export const ACCORDION_DEFAULTS: AccordionOptions = {
  first: 'main',
  numbered: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readAccordionOptions({
  first,
  numbered,
}: Options): AccordionOptions {
  return {
    first: FIRSTS.find((known) => known === first) ?? ACCORDION_DEFAULTS.first,
    numbered:
      typeof numbered === 'boolean' ? numbered : ACCORDION_DEFAULTS.numbered,
  };
}
