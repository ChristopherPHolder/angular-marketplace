import { describeKind } from '@marketplace/core/kinds/util';

import type { Bid } from './bid';
import { BID_STATUSES } from './bid-options';

/** Everything the shared views, pages, stores and sources know about bids. */
export const BID_KIND = describeKind<Bid>({
  name: 'bid',
  plural: 'bids',
  label: 'Bid',
  labelMany: 'Bids',
  icon: 'gavel',
  title: 'listingName',
  sort: '-placedAt',
  search: ['listingName', 'bidderName'],
  statuses: BID_STATUSES,
  way: ['leading', 'outbid', 'lost'],
  look: {
    subtitle: 'bidderName',
    amount: 'amount',
    facts: ['amount', 'position', 'endsAt'],
    moment: 'placedAt',
    highlighted: ['amount', 'maximum', 'endsAt'],
  },
  fields: [
    {
      name: 'listingId',
      label: 'For',
      kind: 'reference',
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    {
      name: 'bidderId',
      label: 'Placed by',
      kind: 'reference',
      to: 'user',
      nameField: 'bidderName',
      isOwner: true,
    },
    { name: 'amount', label: 'Bid', kind: 'money' },
    {
      name: 'maximum',
      label: 'Goes up to',
      kind: 'money',
      optional: true,
      isInternal: true,
    },
    {
      name: 'automatic',
      label: 'Placed automatically',
      kind: 'flag',
      system: true,
      isInternal: true,
    },
    { name: 'position', label: 'Position', kind: 'number', system: true },
    {
      name: 'placedAt',
      isRecent: true,
      label: 'Placed',
      kind: 'date',
      system: true,
    },
    { name: 'endsAt', label: 'Auction ends', kind: 'date', system: true },
  ],
});
