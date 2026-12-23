import {
  OptionsOf,
  defineOptions,
  wholeNumber,
} from '@marketplace/core/configuration/util';

/** What a market puts in every contract. Its lawyers decide, not taste. */
export const CONTRACT_RULES = defineOptions({
  payWithin: wholeNumber(
    { standard: 7, min: 0, max: 90 },
    'Days to pay after both have signed',
  ),
  returnDays: wholeNumber(
    { standard: 14, min: 0, max: 60 },
    'Days to change your mind when it was sent (0 for none)',
  ),
  warrantyMonths: wholeNumber(
    { standard: 12, min: 0, max: 60 },
    'Months the seller answers for hidden faults (0 sells it as seen)',
  ),
});

export type ContractTerms = OptionsOf<typeof CONTRACT_RULES>;
