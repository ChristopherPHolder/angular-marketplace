import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import { percentageOf } from '@marketplace/toolkit/money';

export type PriceChange = 'keep' | 'percentage' | 'amount' | 'fixed';
export type QuantityChange = 'keep' | 'add' | 'fixed';
export type Ending = 'exact' | 'whole' | 'ninety-nine';

/** One change for many listings. Amounts below zero take away. */
export interface BulkChange {
  readonly price: PriceChange;
  readonly priceBy: number;
  /** What the new prices end with. */
  readonly ending: Ending;
  /** Whether buyers see the price from before next to a lower one. */
  readonly showsBefore: boolean;
  readonly quantity: QuantityChange;
  readonly quantityBy: number;
}

export const NO_CHANGE: BulkChange = {
  price: 'keep',
  priceBy: 0,
  ending: 'exact',
  showsBefore: true,
  quantity: 'keep',
  quantityBy: 0,
};

/** What it takes to know what a change does. */
export type Changeable = Pick<
  Listing,
  'id' | 'price' | 'previousPrice' | 'quantity' | 'saleMode' | 'bids'
>;

/** What a change does to one listing. */
export interface PlannedChange<Item extends Changeable = Listing> {
  readonly listing: Item;
  /** Empty when everything stays as it is. */
  readonly changes: Pick<
    Partial<ListingDraft>,
    'price' | 'previousPrice' | 'quantity'
  >;
  /** Why it can't be done. In English: put it through the `text` pipe. */
  readonly problem?: string;
}

/** Shows what would happen before anything does. */
export function planChange<Item extends Changeable>(
  listings: readonly Item[],
  change: BulkChange,
): readonly PlannedChange<Item>[] {
  return listings.map((listing) => {
    const changes = {
      ...priceAfter(listing, change),
      ...quantityAfter(listing, change),
    };
    const problem = problemWith(listing, changes);
    return { listing, changes, ...(problem && { problem }) };
  });
}

/** Those that something happens to, by id, as the store wants them. */
export function possibleChanges(
  planned: readonly PlannedChange<Changeable>[],
): ReadonlyMap<string, Partial<ListingDraft>> {
  return new Map(
    planned
      .filter(({ changes, problem }) => !problem && Object.keys(changes).length)
      .map(({ listing, changes }) => [listing.id, changes]),
  );
}

function priceAfter(
  { price, previousPrice }: Changeable,
  { price: how, priceBy, ending, showsBefore }: BulkChange,
): PlannedChange['changes'] {
  if (how === 'keep') return {};
  const exact = {
    percentage: price.amount + percentageOf(price, priceBy).amount,
    amount: price.amount + priceBy,
    fixed: priceBy,
  }[how];
  const amount = endingWith(exact, ending);
  if (amount === price.amount) return {};
  const after = { ...price, amount };
  const isReduced = amount < price.amount && showsBefore;
  if (!isReduced && !previousPrice) return { price: after };
  // Nothing is reduced any more once the price from before is the one of today.
  return {
    price: after,
    previousPrice: isReduced ? (previousPrice ?? price) : after,
  };
}

function quantityAfter(
  { quantity }: Changeable,
  { quantity: how, quantityBy }: BulkChange,
): PlannedChange['changes'] {
  if (how === 'keep') return {};
  const after = how === 'add' ? quantity + quantityBy : quantityBy;
  return after === quantity ? {} : { quantity: Math.max(0, Math.round(after)) };
}

function problemWith(
  { saleMode, bids }: Changeable,
  { price }: PlannedChange['changes'],
): string | undefined {
  if (!price) return undefined;
  if (saleMode === 'auction' && bids > 0) return 'Somebody has bid on it';
  if (price.amount <= 0) return 'There would be no price left';
  return undefined;
}

function endingWith(amount: number, ending: Ending): number {
  // Nothing becomes free, or cheaper than nothing, by rounding.
  if (amount <= 1 || ending === 'exact') return Math.round(amount * 100) / 100;
  if (ending === 'whole') return Math.round(amount);
  return (Math.max(1, Math.round(amount)) * 100 - 1) / 100;
}
