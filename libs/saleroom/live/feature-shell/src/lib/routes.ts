import { pagesOf } from '@marketplace/core/kinds/feature';
import { LiveStore } from '@marketplace/saleroom/live/data-access';
import { LOT_VIEWS } from '@marketplace/entities/lot/ui';

/** The sale while it runs. */
export const routes = pagesOf(
  {
    domain: 'saleroom/live',
    access: 'permission',
    store: LiveStore,
    views: LOT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'live-saleroom',
      title: 'Live saleroom',
      intro: 'The lot on the block, the bids, and what comes next.',
      notes: [
        {
          heading: 'Bidding from home',
          text: 'Your bid counts when you see it on the screen. Leave room for a slow connection.',
        },
      ],
    },
    {
      page: 'overview',
      name: 'auctioneer-desk',
      title: 'Auctioneer desk',
      intro:
        'What the person at the rostrum needs: the next lots and their reserves.',
      notes: [
        {
          heading: 'Under the reserve',
          text: 'Say clearly that the lot is not sold, and offer it afterwards.',
        },
      ],
    },
  ],
);
