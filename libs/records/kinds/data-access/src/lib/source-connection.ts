import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  sourceConnectionTitle,
} from '@marketplace/entities/source-connection/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load connected sources, and what is worth knowing about each. */
export const sourceConnectionData = recordData<SourceConnection>({
  loader: SourceConnectionLoader,
  repository: SourceConnectionRepository,
  label: 'Connected source',
  failed: 'We couldn’t load the connected sources',
  titleOf: sourceConnectionTitle,
  sort: 'name',
  statuses: SOURCE_CONNECTION_STATUSES,
  choices: {
    status: SOURCE_CONNECTION_STATUSES,
    schedule: SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'schedule', label: 'Asked', kind: 'choice' },
    { name: 'lastRunAt', label: 'Last asked', kind: 'date' },
  ],
});
