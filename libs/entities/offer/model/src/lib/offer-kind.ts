import { describeKind } from '@marketplace/core/kinds/util';

import type { Offer } from './offer';
import { OFFER_STATUSES } from './offer-options';

/** Everything the shared views, pages, stores and sources know about offers. */
export const OFFER_KIND = describeKind<Offer>({
  name: 'offer',
  plural: 'offers',
  label: 'Offer',
  labelMany: 'Offers',
  icon: 'message',
  title: 'listingName',
  sort: '-madeAt',
  search: ['listingName', 'buyerName', 'message'],
  statuses: OFFER_STATUSES,
  way: ['open', 'countered', 'accepted', 'paid'],
  look: {
    subtitle: 'buyerName',
    amount: 'amount',
    facts: ['amount', 'askingPrice', 'expiresAt'],
    text: 'message',
    moment: 'madeAt',
    words: { name: 'message' },
    highlighted: ['askingPrice'],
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
      name: 'buyerId',
      label: 'Made by',
      kind: 'reference',
      to: 'user',
      nameField: 'buyerName',
      isOwner: true,
    },
    {
      name: 'sellerId',
      label: 'Seller',
      kind: 'reference',
      to: 'seller',
      nameField: 'sellerName',
      home: 'listing/sellers',
    },
    { name: 'amount', label: 'Offer', kind: 'money' },
    { name: 'askingPrice', label: 'Asking price', kind: 'money', system: true },
    {
      name: 'counterAmount',
      label: 'Counter-offer',
      kind: 'money',
      optional: true,
      asks: 'never',
    },
    { name: 'message', label: 'Message', kind: 'long-text', optional: true },
    { name: 'madeAt', label: 'Made', kind: 'date', system: true },
    { name: 'expiresAt', label: 'Valid until', kind: 'date', asks: 'never' },
  ],
});
