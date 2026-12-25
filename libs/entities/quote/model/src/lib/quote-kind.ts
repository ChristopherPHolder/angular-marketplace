import { describeKind } from '@marketplace/core/kinds/util';

import type { Quote } from './quote';
import { QUOTE_KIND_OPTIONS, QUOTE_STATUSES } from './quote-options';

/** Everything the shared views, pages, stores and sources know about quotes. */
export const QUOTE_KIND = describeKind<Quote>({
  name: 'quote',
  plural: 'quotes',
  label: 'Quote',
  labelMany: 'Quotes',
  icon: 'receipt',
  title: 'title',
  sort: 'total',
  search: ['title', 'provider', 'conditions'],
  statuses: QUOTE_STATUSES,
  way: ['requested', 'offered', 'accepted'],
  look: {
    subtitle: 'provider',
    amount: 'total',
    facts: ['total', 'kind', 'validUntil'],
    text: 'conditions',
    moment: 'validUntil',
    highlighted: ['total', 'monthly', 'includes'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'provider', label: 'From', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: QUOTE_KIND_OPTIONS,
    },
    {
      name: 'customerId',
      label: 'For',
      kind: 'reference',
      to: 'user',
      nameField: 'customerName',
      isInternal: true,
      isOwner: true,
    },
    {
      name: 'listingId',
      label: 'About',
      kind: 'reference',
      optional: true,
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    { name: 'total', label: 'Total', kind: 'money' },
    { name: 'monthly', label: 'Per month', kind: 'money', optional: true },
    { name: 'interest', label: 'Interest', kind: 'percentage', optional: true },
    {
      name: 'months',
      label: 'Runs for',
      kind: 'number',
      optional: true,
      unit: 'month',
    },
    { name: 'includes', label: 'Includes', kind: 'list' },
    {
      name: 'conditions',
      label: 'Conditions',
      kind: 'long-text',
      optional: true,
    },
    { name: 'createdAt', label: 'Made', kind: 'date', system: true },
    { name: 'validUntil', label: 'Valid until', kind: 'date' },
  ],
});
