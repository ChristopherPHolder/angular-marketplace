import { Listing } from '@marketplace/entities/listing/model';

const DAY = 86_400_000;

/** Whole days that are left, counted up: an hour from now is one. */
export function daysLeft(listing: Pick<Listing, 'endsAt'>, now: Date): number {
  if (!listing.endsAt) return Infinity;
  return Math.ceil((Date.parse(listing.endsAt) - now.getTime()) / DAY);
}

/** Online ones that nobody can buy soon, the emptiest first. */
export function runningOut<
  Item extends Pick<Listing, 'status' | 'quantity' | 'views'>,
>(listings: readonly Item[], atMost: number): readonly Item[] {
  return listings
    .filter(({ status, quantity }) => status === 'live' && quantity <= atMost)
    .sort((a, b) => a.quantity - b.quantity || b.views - a.views);
}

/** Online ones that end within so many days, the next one first. */
export function endingWithin<Item extends Pick<Listing, 'status' | 'endsAt'>>(
  listings: readonly Item[],
  days: number,
  now: Date,
): readonly Item[] {
  return listings
    .filter((listing) => {
      const left = daysLeft(listing, now);
      return listing.status === 'live' && left > 0 && left <= days;
    })
    .sort((a, b) => daysLeft(a, now) - daysLeft(b, now));
}
