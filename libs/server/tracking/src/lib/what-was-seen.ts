import { Tracked, TrackedEvent } from '@marketplace/core/tracking/util';
import { Item } from '@marketplace/server/open-market';
import type { CountedMetric, Seen } from './traffic';

/** What people do with a listing, by the action or the button they press. */
const CLICKS: Readonly<Record<string, CountedMetric>> = {
  'bag.add': 'bag-adds',
  'saved.toggle': 'favorites',
  'link.share': 'shares',
};
const LISTING_PAGE =
  /^\/[^/]+\/listing\/details\/([a-z][a-z0-9-]*(?::|%3A)[^/]+)$/;

/** The listing an event is about, if there is one. */
export function listingIn(event: TrackedEvent): string | undefined {
  if (event.type === 'click') return event.listing;
  if (event.type !== 'page-view') return undefined;
  const [, id] = LISTING_PAGE.exec(event.path) ?? [];
  try {
    return id && decodeURIComponent(id);
  } catch {
    return undefined;
  }
}

/**
 * What there is to count in what a browser sent.
 *
 * @param listings those the events are about, without what isn't there
 * @param ownSeller whose own shop doesn't count, because they work in it
 */
export function whatWasSeen(
  { from, events }: Tracked,
  device: Seen['device'],
  listings: ReadonlyMap<string, Item>,
  ownSeller?: string,
): readonly Seen[] {
  const how = { from, device };
  return events.flatMap((event): readonly Seen[] => {
    if (event.type === 'widget-view' || event.type === 'widget-click') {
      const { type, widget } = event;
      const metric = type === 'widget-view' ? 'widget-views' : 'widget-clicks';
      return [{ ...how, metric, widget }];
    }
    const market: readonly Seen[] =
      event.type === 'page-view' ? [{ ...how, metric: 'visitors' }] : [];
    const listing = listings.get(listingIn(event) ?? '');
    const seller = String(listing?.['sellerId'] ?? '');
    if (!listing || seller === ownSeller) return market;

    const about = { ...how, seller, listing: listing.id };
    if (event.type === 'click') {
      const metric = Object.hasOwn(CLICKS, event.target)
        ? CLICKS[event.target]
        : undefined;
      return metric ? [{ ...about, metric }] : [];
    }
    return [
      ...market,
      { ...how, metric: 'visitors', seller },
      { ...about, metric: 'visitors' },
      { ...about, metric: 'views' },
    ];
  });
}
