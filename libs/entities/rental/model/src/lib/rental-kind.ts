import { describeKind } from '@marketplace/core/kinds/util';

import type { Rental } from './rental';
import { RENTAL_STATUSES } from './rental-options';

/** Everything the shared views, pages, stores and sources know about rentals. */
export const RENTAL_KIND = describeKind<Rental>({
  name: 'rental',
  plural: 'rentals',
  label: 'Rental',
  labelMany: 'Rentals',
  icon: 'calendar',
  title: '{assetName}: {userName}',
  sort: '-from',
  search: ['assetName', 'userName', 'damage'],
  statuses: RENTAL_STATUSES,
  way: ['reserved', 'out', 'late'],
  look: {
    amount: 'price',
    facts: ['price', 'from', 'until'],
    text: 'damage',
    moment: 'from',
    highlighted: ['until', 'price'],
  },
  fields: [
    {
      name: 'assetId',
      label: 'What',
      kind: 'reference',
      to: 'asset',
      nameField: 'assetName',
    },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'from', label: 'From', kind: 'date' },
    { name: 'until', label: 'Until', kind: 'date' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'deposit', label: 'Deposit', kind: 'money' },
    { name: 'returnedAt', label: 'Returned', kind: 'date', optional: true },
    { name: 'damage', label: 'Damage', kind: 'long-text', optional: true },
  ],
});
