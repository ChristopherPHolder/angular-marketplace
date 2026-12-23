import {
  MarketConfiguration,
  OptionsOf,
  defineOptions,
  readRules,
  wholeNumber,
} from '@marketplace/core/configuration/util';

/** What a market puts in every contract. Its lawyers decide, not taste. */
export const CONTRACT_RULES = defineOptions({
  payWithin: wholeNumber(
    { standard: 7, min: 0, max: 90 },
    'Days to pay after both have signed',
  ),
  warrantyMonths: wholeNumber(
    { standard: 12, min: 0, max: 60 },
    'Months the seller answers for hidden faults (0 sells it as seen)',
  ),
});

export interface ContractTerms extends OptionsOf<typeof CONTRACT_RULES> {
  /** Days to change your mind when it was sent. 0 for none. */
  readonly returnDays: number;
}

/** What the law says almost everywhere in Europe. */
const USUAL_RETURN_DAYS = 14;

/** Sending back is a rule of selling, so a contract says the same as every page. */
export function contractTerms(
  configuration: Pick<MarketConfiguration, 'rules' | 'selling'>,
): ContractTerms {
  return {
    ...readRules(configuration, 'purchase/contracts', CONTRACT_RULES),
    returnDays:
      configuration.selling?.limits?.daysToReturn ?? USUAL_RETURN_DAYS,
  };
}
