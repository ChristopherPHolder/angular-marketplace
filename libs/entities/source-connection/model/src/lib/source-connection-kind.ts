import { describeKind } from '@marketplace/core/kinds/util';

import type { SourceConnection } from './source-connection';
import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
} from './source-connection-options';

/** Everything the shared views, pages, stores and sources know about connected sources. */
export const SOURCE_CONNECTION_KIND = describeKind<SourceConnection>({
  name: 'source-connection',
  plural: 'source-connections',
  label: 'Connected source',
  labelMany: 'Connected sources',
  icon: 'link',
  title: 'name',
  sort: 'name',
  search: ['name', 'source', 'lastError'],
  statuses: SOURCE_CONNECTION_STATUSES,
  way: ['setup', 'connected', 'failing'],
  look: {
    subtitle: 'source',
    facts: ['successRate', 'milliseconds', 'schedule'],
    moment: 'lastRunAt',
    highlighted: ['provides', 'successRate', 'milliseconds', 'lastError'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'source', label: 'Source', kind: 'text' },
    {
      name: 'marketId',
      label: 'Market',
      kind: 'reference',
      to: 'market',
      nameField: 'marketName',
    },
    { name: 'provides', label: 'Answers for', kind: 'list' },
    { name: 'address', label: 'Address', kind: 'text' },
    {
      name: 'keyHint',
      label: 'Key',
      kind: 'text',
      optional: true,
      system: true,
    },
    {
      name: 'schedule',
      label: 'Asked',
      kind: 'choice',
      options: SOURCE_CONNECTION_SCHEDULE_OPTIONS,
    },
    { name: 'items', label: 'Things', kind: 'number', system: true },
    { name: 'successRate', label: 'Answers', kind: 'percentage', system: true },
    {
      name: 'milliseconds',
      label: 'Takes',
      kind: 'number',
      system: true,
      unit: 'millisecond',
    },
    {
      name: 'lastError',
      label: 'Last problem',
      kind: 'text',
      optional: true,
      system: true,
    },
    {
      name: 'lastRunAt',
      label: 'Last asked',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
