import { PriceTerms, priceFor } from '@marketplace/core/configuration/util';
import {
  Listing,
  asVariant,
  atQuantity,
  chosenVariant,
  listingVariants,
} from '@marketplace/entities/listing/model';
import { Money, sumMoney } from '@marketplace/toolkit/money';

/** One thing in the bag, as it is remembered. */
export interface BagLine {
  readonly listingId: string;
  readonly quantity: number;
  /** Id of the size, colour or version, for a listing that has some. */
  readonly variant?: string;
}

/** The same, with what it is about. */
export interface BagItem extends BagLine {
  /** Of the line: two sizes of one listing are two lines. */
  readonly id: string;
  /** With the price for that many, and the stock and picture of the version. */
  readonly listing: Listing;
  /** What people call the version, such as `Moss, M`. */
  readonly version?: string;
}

export function lineId({
  listingId,
  variant,
}: Pick<BagLine, 'listingId' | 'variant'>): string {
  return variant ? `${listingId}#${variant}` : listingId;
}

/**
 * Lines whose listing or version is gone are left out.
 *
 * @param terms what somebody pays less, which the server takes off an order
 */
export function bagItems(
  lines: readonly BagLine[],
  listings: readonly Listing[],
  terms?: PriceTerms,
): BagItem[] {
  const forThem = (listing: Listing): Listing =>
    terms ? { ...listing, price: priceFor(listing.price, terms) } : listing;
  return lines.flatMap((line) => {
    const listing = listings.find(({ id }) => id === line.listingId);
    if (!listing) return [];
    const item = {
      ...line,
      id: lineId(line),
      listing: atQuantity(listing, line.quantity),
    };
    const variants = listingVariants(listing);
    if (!variants.length) {
      return [{ ...item, listing: forThem(item.listing) }];
    }
    // Whoever added it without one saw the first that is left.
    const variant = line.variant
      ? variants.find(({ id }) => id === line.variant)
      : chosenVariant(listing);
    const version = variant && Object.values(variant.options).join(', ');
    return variant
      ? [
          {
            ...item,
            variant: variant.id,
            version,
            listing: forThem(asVariant(item.listing, variant)),
          },
        ]
      : [];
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
