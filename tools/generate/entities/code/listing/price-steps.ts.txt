import { AttributeValues, rowsIn } from '@marketplace/core/catalog/util';
import type { Money } from '@marketplace/toolkit/money';

/** What one piece costs for somebody who takes at least so many. */
export interface PriceStep {
  readonly from: number;
  readonly price: Money;
}

interface Priced {
  readonly attributes: AttributeValues;
  readonly price: Money;
}

/**
 * The prices of a listing that is cheaper by the dozen, from one piece on. They
 * are in its attributes, as `10 | 4.20`: from how many, and the price for each.
 * A listing with one price for everybody has no steps.
 */
export function priceSteps({
  attributes,
  price,
}: Priced): readonly PriceStep[] {
  const steps = rowsIn(attributes['price-steps'])
    .map(([from, amount]) => ({
      from: Number(from),
      price: { ...price, amount: Number(amount) },
    }))
    .filter(({ from, price: { amount } }) => from > 1 && amount > 0)
    .sort((one, other) => one.from - other.from);
  return steps.length ? [{ from: 1, price }, ...steps] : [];
}

/** The listing with what each piece costs for somebody who takes that many. */
export function atQuantity<T extends Priced>(listing: T, quantity: number): T {
  const step = priceSteps(listing).findLast(({ from }) => from <= quantity);
  return step ? { ...listing, price: step.price } : listing;
}
