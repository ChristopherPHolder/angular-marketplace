import { Listing } from '@marketplace/entities/listing/model';
import { Money, sumMoney } from '@marketplace/toolkit/money';

/** One thing in the bag, as it is remembered. */
export interface BagLine {
  readonly listingId: string;
  readonly quantity: number;
}

/** The same, with the listing it is about. */
export interface BagItem extends BagLine {
  readonly listing: Listing;
}

/** Lines whose listing is gone are left out. */
export function bagItems(
  lines: readonly BagLine[],
  listings: readonly Listing[],
): BagItem[] {
  return lines.flatMap((line) => {
    const listing = listings.find(({ id }) => id === line.listingId);
    return listing ? [{ ...line, listing }] : [];
  });
}

/** What everything costs together, in the currency of the first one. */
export function bagTotal(items: readonly BagItem[]): Money | undefined {
  const [first] = items;
  return (
    first &&
    sumMoney(
      items.map(({ listing, quantity }) => ({
        ...listing.price,
        amount: listing.price.amount * quantity,
      })),
      first.listing.price.currency,
    )
  );
}
