import { describeKind } from '@marketplace/core/kinds/util';

import type { Lot } from './lot';
import { LOT_STATUSES } from './lot-options';

/** Everything the shared views, pages, stores and sources know about lots. */
export const LOT_KIND = describeKind<Lot>({
  name: 'lot',
  plural: 'lots',
  label: 'Lot',
  labelMany: 'Lots',
  icon: 'gavel',
  title: 'title',
  sort: 'number',
  search: ['title', 'description', 'saleName'],
  statuses: LOT_STATUSES,
  way: ['draft', 'open', 'sold', 'settled'],
  look: {
    image: 'picture',
    subtitle: 'saleName',
    amount: 'startingPrice',
    facts: ['number', 'closesAt', 'bids'],
    text: 'description',
    moment: 'closesAt',
  },
  fields: [
    { name: 'number', label: 'Lot number', kind: 'number' },
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'description', label: 'Description', kind: 'long-text' },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    {
      name: 'saleId',
      label: 'Auction',
      kind: 'reference',
      to: 'auction-sale',
      nameField: 'saleName',
    },
    {
      name: 'listingId',
      label: 'Listing',
      kind: 'reference',
      optional: true,
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    { name: 'estimate', label: 'Estimate', kind: 'money' },
    { name: 'startingPrice', label: 'Starts at', kind: 'money' },
    { name: 'reserve', label: 'Not below', kind: 'money', optional: true },
    {
      name: 'highest',
      label: 'Highest bid',
      kind: 'money',
      optional: true,
      system: true,
    },
    { name: 'bids', label: 'Bids', kind: 'number', system: true },
    { name: 'closesAt', label: 'Closes', kind: 'date' },
  ],
});
