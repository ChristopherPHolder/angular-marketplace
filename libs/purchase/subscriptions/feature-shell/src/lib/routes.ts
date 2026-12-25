import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SubscriptionsStore } from '@marketplace/purchase/subscriptions/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** What comes again by itself. */
export const routes = pagesOf(
  {
    domain: 'purchase/subscriptions',
    access: 'signed-in',
    store: SubscriptionsStore,
    views: ORDER_VIEWS,
    oneByOne: true,
  },
  [
    {
      page: 'list',
      name: 'subscriptions',
      title: 'Subscriptions',
      intro: 'What comes by itself, and when the next one is due.',
    },
    {
      page: 'detail',
      name: 'subscription',
      title: 'Subscription',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);
