import { describeKind } from '@marketplace/core/kinds/util';

import type { Cover } from './cover';
import { COVER_STATUSES } from './cover-options';

/** Everything the shared views, pages, stores and sources know about covers. */
export const COVER_KIND = describeKind<Cover>({
  name: 'cover',
  plural: 'covers',
  label: 'Cover',
  labelMany: 'Covers',
  icon: 'shield',
  title: '{product}: {userName}',
  sort: 'endsAt',
  search: ['product', 'userName', 'listingName'],
  statuses: COVER_STATUSES,
  look: {
    subtitle: 'listingName',
    amount: 'premium',
    facts: ['premium', 'insured', 'endsAt'],
    moment: 'startsAt',
    highlighted: ['insured', 'endsAt'],
  },
  fields: [
    { name: 'product', label: 'Insurance', kind: 'text' },
    {
      name: 'userId',
      label: 'Insured person',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'listingId',
      label: 'For',
      kind: 'reference',
      optional: true,
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    { name: 'premium', label: 'Premium', kind: 'money' },
    { name: 'insured', label: 'Insured up to', kind: 'money' },
    { name: 'excess', label: 'Own share', kind: 'money' },
    { name: 'startsAt', label: 'From', kind: 'date' },
    { name: 'endsAt', label: 'Until', kind: 'date' },
  ],
});
