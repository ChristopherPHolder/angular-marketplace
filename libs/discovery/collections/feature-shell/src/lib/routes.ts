import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { COLLECTION_VIEWS } from '@marketplace/entities/collection/ui';

/** Listings somebody put together with care. */
export const routes = pagesOf(
  {
    domain: 'discovery/collections',
    store: CollectionsStore,
    views: COLLECTION_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'own',
      name: 'collection-index',
      title: 'Collections',
      load: async () =>
        (
          await import(
            '@marketplace/discovery/collections/feature-collection-index'
          )
        ).CollectionIndexPage,
    },
    {
      page: 'detail',
      name: 'collection',
      title: 'Collection',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);
