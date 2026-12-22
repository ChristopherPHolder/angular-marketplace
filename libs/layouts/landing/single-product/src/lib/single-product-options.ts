import { Options } from '@marketplace/core/configuration/util';

const DETAILS_CHOICES = ['open', 'closed'] as const;
const PRODUCT_SIDES = ['start', 'end'] as const;

export interface SingleProductOptions {
  readonly details: (typeof DETAILS_CHOICES)[number];
  readonly productSide: (typeof PRODUCT_SIDES)[number];
}

export const DEFAULTS: SingleProductOptions = {
  details: 'closed',
  productSide: 'start',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  details,
  productSide,
}: Options): SingleProductOptions {
  return {
    details:
      DETAILS_CHOICES.find((known) => known === details) ?? DEFAULTS.details,
    productSide:
      PRODUCT_SIDES.find((known) => known === productSide) ??
      DEFAULTS.productSide,
  };
}
