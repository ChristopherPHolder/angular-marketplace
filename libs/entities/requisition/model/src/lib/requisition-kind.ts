import { describeKind } from '@marketplace/core/kinds/util';

import type { Requisition } from './requisition';
import { REQUISITION_STATUSES } from './requisition-options';

/** Everything the shared views, pages, stores and sources know about requisitions. */
export const REQUISITION_KIND = describeKind<Requisition>({
  name: 'requisition',
  plural: 'requisitions',
  label: 'Requisition',
  labelMany: 'Requisitions',
  icon: 'receipt',
  title: 'title',
  sort: '-createdAt',
  search: ['title', 'requesterName', 'companyName', 'listingName', 'reason'],
  statuses: REQUISITION_STATUSES,
  way: ['draft', 'waiting', 'approved', 'ordered'],
  look: {
    subtitle: 'requesterName',
    amount: 'total',
    facts: ['companyName', 'quantity', 'neededBy'],
    text: 'reason',
    moment: 'createdAt',
    highlighted: ['quantity', 'unitPrice', 'total', 'approverName'],
  },
  fields: [
    { name: 'title', label: 'What is needed', kind: 'text' },
    {
      name: 'requesterId',
      label: 'Asked by',
      kind: 'reference',
      to: 'user',
      nameField: 'requesterName',
      isOwner: true,
    },
    {
      name: 'companyId',
      label: 'For',
      kind: 'reference',
      to: 'company',
      nameField: 'companyName',
    },
    {
      name: 'listingId',
      label: 'Offer',
      kind: 'reference',
      optional: true,
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    { name: 'quantity', label: 'How many', kind: 'number' },
    { name: 'unitPrice', label: 'Price of one', kind: 'money' },
    { name: 'total', label: 'Total', kind: 'money', system: true },
    { name: 'reason', label: 'Why', kind: 'long-text', optional: true },
    {
      name: 'approverId',
      label: 'Decided by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'approverName',
      isOwner: true,
    },
    { name: 'answer', label: 'Why not', kind: 'long-text', optional: true },
    { name: 'neededBy', label: 'Needed by', kind: 'date', optional: true },
    { name: 'createdAt', label: 'Asked on', kind: 'date', system: true },
  ],
});
