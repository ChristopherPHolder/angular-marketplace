import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OrderListsStore } from '@marketplace/business/order-lists/data-access';
import { COLLECTION_VIEWS } from '@marketplace/entities/collection/ui';

/** Things a company buys again and again. */
export const routes = pagesOf(
  {
    domain: 'business/order-lists',
    access: 'signed-in',
    store: OrderListsStore,
    views: COLLECTION_VIEWS,
    actions: [
      { name: 'bag.add', label: 'Add to bag', icon: 'bag', isMain: true },
    ],
  },
  [
    {
      page: 'list',
      name: 'order-lists',
      title: 'Order lists',
      intro: 'Lists to order from in one step.',
    },
    {
      page: 'detail',
      name: 'order-list',
      title: 'Order list',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'change',
      name: 'edit-an-order-list',
      title: 'Edit an order list',
      intro: 'Change its name and what it is for.',
      submit: 'Save the list',
      done: 'The list is saved.',
    },
  ],
);
