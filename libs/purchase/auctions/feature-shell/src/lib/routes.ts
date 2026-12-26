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
        onlyWhen: ['won'],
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
      page: 'own',
      name: 'my-bids',
      title: 'My bids',
      signedIn: true,
      load: async () =>
        (await import('@marketplace/purchase/auctions/feature-my-bids'))
          .MyBidsPage,
    },
  ],
);
