import { pagesOf } from '@marketplace/core/kinds/feature';
import { SetsStore } from '@marketplace/product/sets/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Things that belong together. */
export const routes = pagesOf(
  {
    domain: 'product/sets',
    store: SetsStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'my-collection',
      title: 'My collection',
      intro: 'What you have of a set, and what is still missing.',
      signedIn: true,
      asCards: true,
    },
  ],
);
