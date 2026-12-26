import { describeKind } from '@marketplace/core/kinds/util';

import type { Absence } from './absence';
import { ABSENCE_KIND_OPTIONS, ABSENCE_STATUSES } from './absence-options';

/** Everything the shared views, pages, stores and sources know about absences. */
export const ABSENCE_KIND = describeKind<Absence>({
  name: 'absence',
  plural: 'absences',
  label: 'Absence',
  labelMany: 'Absences',
  icon: 'calendar',
  title: 'summary',
  sort: '-from',
  search: ['summary', 'userName', 'note'],
  statuses: ABSENCE_STATUSES,
  look: {
    subtitle: 'userName',
    facts: ['kind', 'from', 'standInName'],
    text: 'note',
    moment: 'from',
    highlighted: ['from', 'until'],
  },
  fields: [
    { name: 'summary', label: 'In short', kind: 'text' },
    {
      name: 'userId',
      label: 'Who',
      kind: 'reference',
      to: 'user',
      nameField: 'userName',
      isOwner: true,
    },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: ABSENCE_KIND_OPTIONS,
    },
    { name: 'from', label: 'First day', kind: 'date' },
    { name: 'until', label: 'Last day', kind: 'date' },
    { name: 'halfDay', label: 'Half a day', kind: 'flag' },
    {
      name: 'standInId',
      label: 'Stands in',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'standInName',
      isOwner: true,
    },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
  ],
});
