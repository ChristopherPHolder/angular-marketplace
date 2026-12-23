import {
  SyncRunLoader,
  SyncRunRepository,
} from '@marketplace/entities/sync-run/data-access';
import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SYNC_RUN_STATUSES,
  SyncRun,
  syncRunTitle,
} from '@marketplace/entities/sync-run/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load sync runs, and what is worth knowing about each. */
export const syncRunData = recordData<SyncRun>({
  loader: SyncRunLoader,
  repository: SyncRunRepository,
  label: 'Sync run',
  failed: 'We couldn’t load the sync runs',
  titleOf: syncRunTitle,
  sort: '-startedAt',
  statuses: SYNC_RUN_STATUSES,
  choices: { status: SYNC_RUN_STATUSES, direction: SYNC_RUN_DIRECTION_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'direction', label: 'Direction', kind: 'choice' },
    { name: 'startedAt', label: 'Started', kind: 'date' },
  ],
});
