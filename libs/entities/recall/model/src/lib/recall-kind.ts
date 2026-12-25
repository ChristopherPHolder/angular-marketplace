import { describeKind } from '@marketplace/core/kinds/util';

import type { Recall } from './recall';
import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  RECALL_STATUSES,
} from './recall-options';

/** Everything the shared views, pages, stores and sources know about recalls. */
export const RECALL_KIND = describeKind<Recall>({
  name: 'recall',
  plural: 'recalls',
  label: 'Recall',
  labelMany: 'Recalls',
  icon: 'warning',
  title: 'title',
  sort: '-startedAt',
  search: ['title', 'number', 'itemName', 'reason'],
  statuses: RECALL_STATUSES,
  way: ['draft', 'open', 'done'],
  look: {
    subtitle: 'itemName',
    facts: ['risk', 'remedy', 'startedAt'],
    text: 'reason',
    moment: 'startedAt',
    highlighted: ['sold', 'returned'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'number', label: 'Recall number', kind: 'text', system: true },
    {
      name: 'itemId',
      label: 'Item',
      kind: 'reference',
      to: 'item',
      nameField: 'itemName',
    },
    {
      name: 'risk',
      label: 'Risk',
      kind: 'choice',
      options: RECALL_RISK_OPTIONS,
    },
    { name: 'reason', label: 'What is wrong', kind: 'long-text' },
    {
      name: 'instructions',
      label: 'What to do',
      kind: 'long-text',
      optional: true,
    },
    {
      name: 'remedy',
      label: 'What people get',
      kind: 'choice',
      options: RECALL_REMEDY_OPTIONS,
    },
    { name: 'batches', label: 'Batches', kind: 'list' },
    { name: 'sold', label: 'Sold', kind: 'number', optional: true },
    { name: 'returned', label: 'Came back', kind: 'number', system: true },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    {
      name: 'startedAt',
      label: 'Started',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
