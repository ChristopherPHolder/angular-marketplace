import { describeKind } from '@marketplace/core/kinds/util';

import type { AuctionSale } from './auction-sale';
import {
  AUCTION_SALE_KIND_OPTIONS,
  AUCTION_SALE_STATUSES,
} from './auction-sale-options';

/** Everything the shared views, pages, stores and sources know about auctions. */
export const AUCTION_SALE_KIND = describeKind<AuctionSale>({
  name: 'auction-sale',
  plural: 'auction-sales',
  label: 'Auction',
  labelMany: 'Auctions',
  icon: 'gavel',
  title: 'name',
  sort: 'startsAt',
  search: ['name', 'city', 'about'],
  statuses: AUCTION_SALE_STATUSES,
  look: {
    image: 'cover',
    subtitle: 'city',
    amount: 'total',
    facts: ['startsAt', 'kind', 'lots'],
    text: 'about',
    moment: 'startsAt',
    highlighted: ['lots'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'about', label: 'About', kind: 'long-text' },
    { name: 'cover', label: 'Picture', kind: 'picture', optional: true },
    {
      name: 'kind',
      label: 'Where',
      kind: 'choice',
      options: AUCTION_SALE_KIND_OPTIONS,
    },
    { name: 'city', label: 'City', kind: 'text', optional: true },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date' },
    { name: 'premium', label: 'Buyer’s premium', kind: 'percentage' },
    { name: 'lots', label: 'Lots', kind: 'number', system: true },
    { name: 'total', label: 'Sold for', kind: 'money', system: true },
  ],
});
