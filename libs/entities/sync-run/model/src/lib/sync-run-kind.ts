import { describeKind } from '@marketplace/core/kinds/util';

import type { SyncRun } from './sync-run';
import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SYNC_RUN_STATUSES,
} from './sync-run-options';

/** Everything the shared views, pages, stores and sources know about sync runs. */
export const SYNC_RUN_KIND = describeKind<SyncRun>({
  name: 'sync-run',
  plural: 'sync-runs',
  label: 'Sync run',
  labelMany: 'Sync runs',
  icon: 'link',
  title: '{connectionName}: {job}',
  sort: '-startedAt',
  search: ['connectionName', 'job', 'problem'],
  statuses: SYNC_RUN_STATUSES,
  look: {
    subtitle: 'job',
    facts: ['direction', 'read', 'failed', 'startedAt'],
    text: 'problem',
    moment: 'startedAt',
    highlighted: ['read', 'changed', 'failed'],
  },
  fields: [
    { name: 'connectionName', label: 'Connection', kind: 'text' },
    { name: 'job', label: 'Job', kind: 'text' },
    {
      name: 'direction',
      label: 'Direction',
      kind: 'choice',
      options: SYNC_RUN_DIRECTION_OPTIONS,
    },
    { name: 'startedAt', label: 'Started', kind: 'date' },
    { name: 'finishedAt', label: 'Finished', kind: 'date', optional: true },
    { name: 'read', label: 'Read', kind: 'number' },
    { name: 'changed', label: 'Changed', kind: 'number' },
    { name: 'failed', label: 'Failed', kind: 'number' },
    {
      name: 'problem',
      label: 'What went wrong',
      kind: 'long-text',
      optional: true,
    },
  ],
});
