import { describeKind } from '@marketplace/core/kinds/util';

import type { Till } from './till';
import { TILL_STATUSES } from './till-options';

/** Everything the shared views, pages, stores and sources know about tills. */
export const TILL_KIND = describeKind<Till>({
  name: 'till',
  plural: 'tills',
  label: 'Till',
  labelMany: 'Tills',
  icon: 'wallet',
  title: 'name',
  sort: 'name',
  search: ['name', 'storeName', 'userName'],
  statuses: TILL_STATUSES,
  look: {
    subtitle: 'storeName',
    amount: 'expected',
    facts: ['userName', 'sales', 'openedAt'],
    text: 'note',
    moment: 'openedAt',
    highlighted: ['expected'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'storeId',
      label: 'Store',
      kind: 'reference',
      to: 'store',
      nameField: 'storeName',
    },
    {
      name: 'userId',
      label: 'Who is at it',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'float', label: 'Change at the start', kind: 'money' },
    { name: 'expected', label: 'Should be in it', kind: 'money' },
    { name: 'counted', label: 'Counted', kind: 'money', optional: true },
    { name: 'sales', label: 'Sales today', kind: 'number', system: true },
    { name: 'openedAt', label: 'Opened', kind: 'date', optional: true },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
  ],
});
