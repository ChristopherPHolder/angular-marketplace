import { describeKind } from '@marketplace/core/kinds/util';

import type { Price } from './price';
import { PRICE_PER_OPTIONS } from './price-options';

/** Everything the shared views, pages, stores and sources know about prices. */
export const PRICE_KIND = describeKind<Price>({
  name: 'price',
  plural: 'prices',
  label: 'Price',
  labelMany: 'Prices',
  icon: 'tag',
  title: 'note',
  sort: 'amount',
  search: ['note'],
  look: {
    subtitle: 'per',
    amount: 'amount',
    facts: ['per', 'taxRate', 'validUntil'],
    moment: 'validUntil',
    highlighted: ['amount', 'before', 'taxRate', 'taxIncluded'],
  },
  fields: [
    { name: 'amount', label: 'Price', kind: 'money' },
    { name: 'before', label: 'Before', kind: 'money', optional: true },
    { name: 'per', label: 'Per', kind: 'choice', options: PRICE_PER_OPTIONS },
    { name: 'note', label: 'Note', kind: 'text' },
    {
      name: 'onRequest',
      label: 'Price on request',
      kind: 'flag',
      optional: true,
      isInternal: true,
    },
    { name: 'taxRate', label: 'Tax', kind: 'percentage', optional: true },
    { name: 'taxIncluded', label: 'Tax included', kind: 'flag' },
    { name: 'negotiable', label: 'Open to offers', kind: 'flag' },
    { name: 'validUntil', label: 'Valid until', kind: 'date', optional: true },
  ],
});
