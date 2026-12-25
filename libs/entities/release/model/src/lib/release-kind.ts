import { describeKind } from '@marketplace/core/kinds/util';

import type { Release } from './release';
import { RELEASE_KIND_OPTIONS, RELEASE_STATUSES } from './release-options';

/** Everything the shared views, pages, stores and sources know about releases. */
export const RELEASE_KIND = describeKind<Release>({
  name: 'release',
  plural: 'releases',
  label: 'Release',
  labelMany: 'Releases',
  icon: 'play',
  title: 'name',
  sort: '-plannedAt',
  search: ['name', 'notes', 'ownerName'],
  statuses: RELEASE_STATUSES,
  way: ['planned', 'rolling', 'live', 'rolled-back'],
  look: {
    subtitle: 'ownerName',
    facts: ['kind', 'changes', 'plannedAt'],
    text: 'notes',
    moment: 'plannedAt',
    highlighted: ['rolledOut'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'kind',
      label: 'What',
      kind: 'choice',
      options: RELEASE_KIND_OPTIONS,
    },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'notes', label: 'What changes', kind: 'long-text', optional: true },
    { name: 'plannedAt', label: 'Planned for', kind: 'date' },
    { name: 'changes', label: 'Changes', kind: 'number' },
    { name: 'rolledOut', label: 'Rolled out', kind: 'percentage' },
  ],
});
