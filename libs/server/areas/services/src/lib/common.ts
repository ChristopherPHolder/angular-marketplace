import { DateTime, Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import { NotFound, textUpTo } from '@marketplace/server/http';
import { AreaMarket } from '@marketplace/server/plugins';
import { toDay } from '@marketplace/toolkit/dates';

/** What everybody may see, and so ask about. Also after somebody bought it. */
const PUBLIC: readonly string[] = ['live', 'reserved', 'sold'];

export const id = textUpTo(200);

export const today = Effect.map(DateTime.nowAsDate, toDay);

export const publicListing = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  listingId: string | undefined,
) {
  if (!listingId) return undefined;
  const listing = yield* data.findOne('listing', listingId);
  if (!PUBLIC.includes(String(listing['status']))) {
    return yield* new NotFound();
  }
  return listing as unknown as Listing;
});
