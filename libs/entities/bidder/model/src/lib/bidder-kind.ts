import { describeKind } from '@marketplace/core/kinds/util';

import type { Bidder } from './bidder';
import { BIDDER_STATUSES, BIDDER_WAY_OPTIONS } from './bidder-options';

/** Everything the shared views, pages, stores and sources know about bidders. */
export const BIDDER_KIND = describeKind<Bidder>({
  name: 'bidder',
  plural: 'bidders',
  label: 'Bidder',
  labelMany: 'Bidders',
  icon: 'user',
  title: 'paddle',
  sort: 'paddle',
  search: ['paddle', 'userName', 'saleName'],
  statuses: BIDDER_STATUSES,
  look: {
    subtitle: 'userName',
    amount: 'limit',
    facts: ['way', 'saleName', 'won'],
    moment: 'registeredAt',
    highlighted: ['depositPaid'],
    usual: 'approved',
  },
  fields: [
    { name: 'paddle', label: 'Paddle', kind: 'text' },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'saleId',
      label: 'Auction',
      kind: 'reference',
      to: 'auction-sale',
      nameField: 'saleName',
    },
    { name: 'way', label: 'Bids', kind: 'choice', options: BIDDER_WAY_OPTIONS },
    { name: 'limit', label: 'Up to', kind: 'money', optional: true },
    { name: 'depositPaid', label: 'Deposit paid', kind: 'flag' },
    { name: 'bids', label: 'Bids', kind: 'number', system: true },
    { name: 'won', label: 'Lots won', kind: 'number', system: true },
    { name: 'registeredAt', label: 'Registered', kind: 'date', system: true },
  ],
});
