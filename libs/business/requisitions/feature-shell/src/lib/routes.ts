import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RequisitionsStore } from '@marketplace/business/requisitions/data-access';
import { REQUISITION_VIEWS } from '@marketplace/entities/requisition/ui';

/** Asking to buy something. */
export const routes = pagesOf(
  {
    domain: 'business/requisitions',
    access: 'signed-in',
    store: RequisitionsStore,
    views: REQUISITION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'purchase-requests',
      title: 'Purchase requests',
      intro: 'Every request, and where it stands.',
    },
    {
      page: 'detail',
      name: 'purchase-request',
      title: 'Purchase request',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'create',
      name: 'ask-to-buy-something',
      title: 'Ask to buy something',
      intro: 'Say what you need, how many, and why.',
      submit: 'Send the request',
      done: 'It is with the person who decides.',
      about: 'listing',
    },
  ],
);
