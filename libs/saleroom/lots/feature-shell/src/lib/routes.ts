import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { LOT_VIEWS } from '@marketplace/entities/lot/ui';

/** What goes under the hammer. */
export const routes = pagesOf(
  {
    domain: 'saleroom/lots',
    access: 'permission',
    store: LotsStore,
    views: LOT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'lots',
      title: 'Lots',
      intro: 'Every lot by number.',
    },
    {
      page: 'detail',
      name: 'lot',
      title: 'Lot',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'change',
      name: 'describe-a-lot',
      title: 'Describe a lot',
      intro: 'Write what a bidder needs to know.',
      submit: 'Save the lot',
      done: 'The lot is saved.',
    },
  ],
);
