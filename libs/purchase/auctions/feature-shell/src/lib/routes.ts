import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { BID_VIEWS } from '@marketplace/entities/bid/ui';

/** Bidding until the time is up. */
export const routes = pagesOf(
  {
    domain: 'purchase/auctions',
    store: AuctionsStore,
    views: BID_VIEWS,
    oneByOne: true,
    actions: [
      {
        name: 'checkout.start',
        label: 'Go to checkout',
        icon: 'credit-card',
        isMain: true,
      },
    ],
  },
  [
    {
      page: 'detail',
      name: 'auction',
      title: 'Auction',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'list',
      name: 'my-bids',
      title: 'My bids',
      intro: 'Where you lead, and where somebody was quicker.',
      signedIn: true,
    },
  ],
);
