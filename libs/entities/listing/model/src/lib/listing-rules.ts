import type { Price } from '@marketplace/entities/price/model';
import type { Listing } from './listing';

const NEW_FOR = 3 * 86_400_000;

/** Everything a price tag needs. */
export function listingPrice(listing: Listing): Price {
  const { id, price, previousPrice, per, saleMode, endsAt } = listing;
  const isAuction = saleMode === 'auction';
  return {
    id,
    amount: price,
    before: previousPrice,
    per,
    note: isAuction ? 'Highest bid' : 'Price',
    taxIncluded: true,
    negotiable: saleMode === 'offers',
    // The editor asks for no price then, and sends 0. A rent still has one.
    onRequest: saleMode === 'contact' && !price.amount,
    validUntil: isAuction ? endsAt : undefined,
  };
}

/** Whether somebody could get it right now. */
export function isListingAvailable({
  status,
  quantity,
}: Pick<Listing, 'status' | 'quantity'>): boolean {
  return status === 'live' && quantity > 0;
}

export function isListingNew(
  { publishedAt }: Listing,
  now = new Date(),
): boolean {
  const age = now.getTime() - Date.parse(publishedAt);
  return age >= 0 && age < NEW_FOR;
}

export function isAuctionRunning(
  { saleMode, status, endsAt }: Listing,
  now = new Date(),
): boolean {
  return (
    saleMode === 'auction' &&
    status === 'live' &&
    endsAt !== undefined &&
    Date.parse(endsAt) > now.getTime()
  );
}
