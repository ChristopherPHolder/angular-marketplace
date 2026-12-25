import { describeKind } from '@marketplace/core/kinds/util';

import type { Workflow } from './workflow';
import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_STATUSES,
  WORKFLOW_TEAM_OPTIONS,
} from './workflow-options';

/** Everything the shared views, pages, stores and sources know about workflows. */
export const WORKFLOW_KIND = describeKind<Workflow>({
  name: 'workflow',
  plural: 'workflows',
  label: 'Workflow',
  labelMany: 'Workflows',
  icon: 'workflow',
  title: 'name',
  sort: 'name',
  search: ['name', 'purpose', 'trigger', 'ownerName'],
  statuses: WORKFLOW_STATUSES,
  look: {
    subtitle: 'ownerName',
    facts: ['kind', 'team', 'runs', 'successRate'],
    text: 'purpose',
    moment: 'updatedAt',
    highlighted: ['lastRunAt'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: WORKFLOW_KIND_OPTIONS,
    },
    {
      name: 'purpose',
      label: 'What it is for',
      kind: 'long-text',
      optional: true,
    },
    {
      name: 'team',
      label: 'Team',
      kind: 'choice',
      options: WORKFLOW_TEAM_OPTIONS,
    },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'trigger', label: 'Starts with', kind: 'text', optional: true },
    { name: 'definition', label: 'What it does', kind: 'record' },
    { name: 'limitPerHour', label: 'Most runs in an hour', kind: 'number' },
    { name: 'minutesSaved', label: 'Minutes one run saves', kind: 'number' },
    { name: 'version', label: 'Version', kind: 'number', system: true },
    {
      name: 'versions',
      label: 'Versions',
      kind: 'items',
      system: true,
      fields: [
        { name: 'number', label: 'Version', kind: 'number' },
        { name: 'note', label: 'What changed', kind: 'text' },
        {
          name: 'publishedById',
          label: 'Published by',
          kind: 'reference',
          to: 'user',
          nameField: 'publishedByName',
        },
        { name: 'publishedAt', label: 'Published', kind: 'date' },
        { name: 'definition', label: 'What it did', kind: 'record' },
      ],
    },
    { name: 'runs', label: 'Runs so far', kind: 'number', system: true },
    {
      name: 'successRate',
      label: 'Went well',
      kind: 'percentage',
      system: true,
    },
    {
      name: 'lastRunAt',
      label: 'Last run',
      kind: 'date',
      optional: true,
      system: true,
    },
    { name: 'updatedAt', label: 'Changed', kind: 'date', system: true },
  ],
});
