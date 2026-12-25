import { describeKind } from '@marketplace/core/kinds/util';

import type { Repair } from './repair';
import { REPAIR_STATUSES } from './repair-options';

/** Everything the shared views, pages, stores and sources know about repairs. */
export const REPAIR_KIND = describeKind<Repair>({
  name: 'repair',
  plural: 'repairs',
  label: 'Repair',
  labelMany: 'Repairs',
  icon: 'settings',
  title: 'fault',
  sort: '-receivedAt',
  search: ['fault', 'userName', 'itemName', 'diagnosis'],
  statuses: REPAIR_STATUSES,
  way: ['received', 'diagnosed', 'working', 'ready'],
  look: {
    subtitle: 'userName',
    amount: 'estimate',
    facts: ['itemName', 'promisedAt', 'warranty'],
    text: 'diagnosis',
    moment: 'receivedAt',
  },
  fields: [
    { name: 'fault', label: 'What is wrong', kind: 'text' },
    {
      name: 'userId',
      label: 'Customer',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'itemId',
      label: 'Item',
      kind: 'reference',
      optional: true,
      to: 'item',
      nameField: 'itemName',
    },
    {
      name: 'diagnosis',
      label: 'What we found',
      kind: 'long-text',
      optional: true,
    },
    { name: 'estimate', label: 'Estimate', kind: 'money', optional: true },
    { name: 'cost', label: 'To pay', kind: 'money', optional: true },
    { name: 'warranty', label: 'Under warranty', kind: 'flag' },
    {
      name: 'minutesWorked',
      label: 'Worked',
      kind: 'number',
      system: true,
      unit: 'minute',
    },
    { name: 'receivedAt', label: 'Received', kind: 'date', system: true },
    { name: 'promisedAt', label: 'Promised for', kind: 'date' },
  ],
});
