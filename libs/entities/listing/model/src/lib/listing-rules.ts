import type { Price } from '@marketplace/entities/price/model';
import type { Listing } from './listing';
import type { ListingStatus } from './listing-options';

/** What to call one, in a list or a page title. */
export function listingTitle(listing: Listing): string {
  return listing.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ListingStatus, readonly ListingStatus[]>> = {
  draft: ['review'],
  review: ['live', 'rejected', 'draft'],
  live: ['reserved', 'paused', 'sold', 'expired', 'rejected'],
  reserved: ['live', 'sold', 'rejected'],
  paused: ['live', 'draft', 'rejected'],
  sold: [],
  expired: ['live', 'draft'],
  rejected: ['draft'],
};

const OPEN: readonly ListingStatus[] = [
  'draft',
  'review',
  'live',
  'reserved',
  'paused',
];

export function nextListingStatuses({
  status,
}: Pick<Listing, 'status'>): readonly ListingStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canListingBecome(
  { status }: Pick<Listing, 'status'>,
  next: ListingStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isListingOpen({ status }: Pick<Listing, 'status'>): boolean {
  return OPEN.includes(status);
}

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
