import { pagesOf } from '@marketplace/core/kinds/feature';
import { PeopleStore } from '@marketplace/product/people/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** The people who make and keep things. */
export const routes = pagesOf(
  {
    domain: 'product/people',
    store: PeopleStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'detail',
      name: 'person-behind-it',
      title: 'Person behind it',
    },
  ],
);
