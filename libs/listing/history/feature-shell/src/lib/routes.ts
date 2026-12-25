import { pagesOf } from '@marketplace/core/kinds/feature';
import { HistoryStore } from '@marketplace/listing/history/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What happened to a listing before today. */
export const routes = pagesOf(
  {
    domain: 'listing/history',
    store: HistoryStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'listing-history',
      title: 'Listing history',
      intro: 'Earlier listings like this one, and what they went for.',
      always: { status: 'sold' },
      asCards: true,
    },
  ],
);
