import { describeKind } from '@marketplace/core/kinds/util';

import type { Shift } from './shift';
import { SHIFT_STATUSES, SHIFT_TEAM_OPTIONS } from './shift-options';

/** Everything the shared views, pages, stores and sources know about shifts. */
export const SHIFT_KIND = describeKind<Shift>({
  name: 'shift',
  plural: 'shifts',
  label: 'Shift',
  labelMany: 'Shifts',
  icon: 'calendar',
  title: 'work',
  sort: 'startsAt',
  search: ['work', 'userName', 'storeName', 'note'],
  statuses: SHIFT_STATUSES,
  way: ['open', 'planned', 'confirmed', 'done'],
  look: {
    subtitle: 'userName',
    facts: ['team', 'storeName', 'startsAt'],
    text: 'note',
    moment: 'startsAt',
    highlighted: ['startsAt'],
  },
  fields: [
    { name: 'work', label: 'What for', kind: 'text' },
    {
      name: 'team',
      label: 'Team',
      kind: 'choice',
      options: SHIFT_TEAM_OPTIONS,
    },
    {
      name: 'userId',
      label: 'Who works',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'storeId',
      label: 'Store',
      kind: 'reference',
      optional: true,
      to: 'store',
      nameField: 'storeName',
    },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date' },
    { name: 'breakMinutes', label: 'Break', kind: 'number', unit: 'minute' },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
  ],
});
