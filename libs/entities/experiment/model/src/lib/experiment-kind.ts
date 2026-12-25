import { describeKind } from '@marketplace/core/kinds/util';

import type { Experiment } from './experiment';
import { EXPERIMENT_STATUSES } from './experiment-options';

/** Everything the shared views, pages, stores and sources know about experiments. */
export const EXPERIMENT_KIND = describeKind<Experiment>({
  name: 'experiment',
  plural: 'experiments',
  label: 'Experiment',
  labelMany: 'Experiments',
  icon: 'chart',
  title: 'name',
  sort: '-startedAt',
  search: ['name', 'hypothesis', 'ownerName'],
  statuses: EXPERIMENT_STATUSES,
  way: ['draft', 'running', 'finished'],
  look: {
    subtitle: 'ownerName',
    facts: ['share', 'measure', 'lift'],
    text: 'hypothesis',
    moment: 'startedAt',
    highlighted: ['share'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'hypothesis', label: 'What we expect', kind: 'long-text' },
    {
      name: 'ownerId',
      label: 'Run by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'measure', label: 'Measured by', kind: 'text' },
    { name: 'share', label: 'Visitors in it', kind: 'percentage' },
    {
      name: 'lift',
      label: 'Change in percent',
      kind: 'number',
      optional: true,
      system: true,
    },
    { name: 'startedAt', label: 'Started', kind: 'date', optional: true },
  ],
});
