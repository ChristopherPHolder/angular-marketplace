import { describeKind } from '@marketplace/core/kinds/util';

import type { Project } from './project';
import { PROJECT_STATUSES } from './project-options';

/** Everything the shared views, pages, stores and sources know about projects. */
export const PROJECT_KIND = describeKind<Project>({
  name: 'project',
  plural: 'projects',
  label: 'Project',
  labelMany: 'Projects',
  icon: 'workflow',
  title: 'name',
  sort: 'dueAt',
  search: ['name', 'summary', 'ownerName'],
  statuses: PROJECT_STATUSES,
  way: ['planned', 'running', 'done'],
  look: {
    subtitle: 'ownerName',
    amount: 'budget',
    facts: ['progress', 'budget', 'dueAt'],
    text: 'summary',
    moment: 'dueAt',
    highlighted: ['progress'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'summary', label: 'About', kind: 'long-text', optional: true },
    {
      name: 'ownerId',
      label: 'Led by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'budget', label: 'Budget', kind: 'money' },
    { name: 'spent', label: 'Spent', kind: 'money' },
    { name: 'progress', label: 'Done', kind: 'percentage' },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'dueAt', label: 'Due', kind: 'date' },
  ],
});
