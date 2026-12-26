import { describeKind } from '@marketplace/core/kinds/util';

import type { TimeEntry } from './time-entry';
import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TIME_ENTRY_STATUSES,
} from './time-entry-options';

/** Everything the shared views, pages, stores and sources know about time entries. */
export const TIME_ENTRY_KIND = describeKind<TimeEntry>({
  name: 'time-entry',
  plural: 'time-entries',
  label: 'Time entry',
  labelMany: 'Time entries',
  icon: 'activity',
  title: 'work',
  sort: '-startedAt',
  search: ['work', 'userName', 'note'],
  statuses: TIME_ENTRY_STATUSES,
  way: ['running', 'recorded', 'approved'],
  look: {
    subtitle: 'userName',
    facts: ['source', 'startedAt', 'breakMinutes'],
    text: 'note',
    moment: 'startedAt',
  },
  fields: [
    { name: 'work', label: 'Worked on', kind: 'text' },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    { name: 'startedAt', label: 'Clocked in', kind: 'date' },
    { name: 'endedAt', label: 'Clocked out', kind: 'date', optional: true },
    { name: 'breakMinutes', label: 'Break', kind: 'number', unit: 'minute' },
    {
      name: 'source',
      label: 'Recorded by',
      kind: 'choice',
      options: TIME_ENTRY_SOURCE_OPTIONS,
    },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
  ],
});
