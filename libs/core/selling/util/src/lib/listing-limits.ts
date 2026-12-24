import { SellingRules } from '@marketplace/core/configuration/util';
import { canSellThisWay } from './ways-to-sell';

/** As much of a listing as the rules are about. */
export interface OfferedListing {
  readonly type?: string;
  readonly saleMode?: string;
  readonly price?: { readonly amount: number; readonly currency?: string };
  readonly pictures?: readonly unknown[];
}

export interface LimitProblem {
  /** The part of the listing it is about. */
  readonly field: 'saleMode' | 'price' | 'pictures';
  /** In English, to be translated with `limit`. */
  readonly text: string;
  readonly limit?: number;
}

/**
 * Why a market doesn't take a listing like this. Somebody who asks for an offer
 * on request says no price, so there is none to check.
 */
export function problemsWithListing(
  rules: SellingRules,
  { type, saleMode, price, pictures }: OfferedListing,
): readonly LimitProblem[] {
  const {
    lowestPrice = 0,
    highestPrice,
    fewestPictures = 0,
  } = rules.limits ?? {};
  const problems: LimitProblem[] = [];
  if (saleMode && !canSellThisWay(rules, saleMode, type))
    problems.push({ field: 'saleMode', text: 'Not possible in this market' });
  const { currencies } = rules;
  if (price?.currency && currencies?.length) {
    if (!currencies.includes(price.currency))
      problems.push({ field: 'price', text: 'Not possible in this market' });
  }
  if (price && saleMode !== 'contact') {
    if (price.amount < lowestPrice)
      problems.push({
        field: 'price',
        text: 'At least {limit}',
        limit: lowestPrice,
      });
    if (highestPrice && price.amount > highestPrice)
      problems.push({
        field: 'price',
        text: 'At most {limit}',
        limit: highestPrice,
      });
  }
  if (pictures && pictures.length < fewestPictures)
    problems.push({
      field: 'pictures',
      text: 'It takes at least {limit} pictures',
      limit: fewestPictures,
    });
  return problems;
}
