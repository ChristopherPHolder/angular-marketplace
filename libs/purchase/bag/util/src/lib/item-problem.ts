import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Listing,
  isListingAvailable,
} from '@marketplace/entities/listing/model';
import type { BagItem } from './bag-line';

/** Why something can’t be bought like this, for the `text` pipe. */
export interface ItemProblem {
  readonly text: string;
  readonly values?: Readonly<Record<string, number>>;
}

/** Everything else is agreed on first, or goes to who bids the most. */
const FOR_THE_BAG: readonly string[] = ['fixed-price', 'offers'];

/** Asked by the page before somebody pays, and by the server when they do. */
export function itemProblem(
  { listing, quantity }: Pick<BagItem, 'listing' | 'quantity'>,
  configuration: Pick<MarketConfiguration, 'catalog'>,
): ItemProblem | undefined {
  if (!FOR_THE_BAG.includes(listing.saleMode)) {
    return { text: 'This can’t be bought directly' };
  }
  const { quantity: left } = listing;
  const isEndless = neverRunsOut(listing, configuration);
  const isThere = isListingAvailable(
    isEndless ? { ...listing, quantity: 1 } : listing,
  );
  if (!isThere) return { text: 'This is sold out' };
  if (isEndless || quantity <= left) return undefined;
  return left === 1
    ? { text: 'There is only one left' }
    : { text: 'There are only {count} left', values: { count: left } };
}

/** Such as a course. Nobody counts how many are left. */
export function neverRunsOut(
  { type }: Pick<Listing, 'type'>,
  { catalog }: Pick<MarketConfiguration, 'catalog'>,
): boolean {
  return catalog[type]?.endless === true;
}
