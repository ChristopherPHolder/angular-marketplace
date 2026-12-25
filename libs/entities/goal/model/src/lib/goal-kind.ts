import { describeKind } from '@marketplace/core/kinds/util';

import type { Goal } from './goal';
import { GOAL_STATUSES } from './goal-options';

/** Everything the shared views, pages, stores and sources know about goals. */
export const GOAL_KIND = describeKind<Goal>({
  name: 'goal',
  plural: 'goals',
  label: 'Goal',
  labelMany: 'Goals',
  icon: 'chart',
  title: 'title',
  sort: 'dueAt',
  search: ['title', 'measure', 'ownerName'],
  statuses: GOAL_STATUSES,
  look: {
    subtitle: 'ownerName',
    facts: ['current', 'target', 'dueAt'],
    moment: 'dueAt',
    highlighted: ['measure', 'target', 'current'],
  },
  fields: [
    { name: 'title', label: 'Goal', kind: 'text' },
    {
      name: 'ownerId',
      label: 'Whose',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'measure', label: 'Counted in', kind: 'text' },
    { name: 'target', label: 'Target', kind: 'number' },
    { name: 'current', label: 'So far', kind: 'number' },
    { name: 'dueAt', label: 'Until', kind: 'date' },
  ],
});
