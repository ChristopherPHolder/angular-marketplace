import {
  TimeEntryLoader,
  TimeEntryRepository,
} from '@marketplace/entities/time-entry/data-access';
import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TIME_ENTRY_STATUSES,
  TimeEntry,
  timeEntryTitle,
} from '@marketplace/entities/time-entry/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load time entries, and what is worth knowing about each. */
export const timeEntryData = recordData<TimeEntry>({
  loader: TimeEntryLoader,
  repository: TimeEntryRepository,
  label: 'Time entry',
  failed: 'We couldn’t load the time entries',
  titleOf: timeEntryTitle,
  sort: '-startedAt',
  statuses: TIME_ENTRY_STATUSES,
  choices: { status: TIME_ENTRY_STATUSES, source: TIME_ENTRY_SOURCE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'source', label: 'Recorded by', kind: 'choice' },
    { name: 'startedAt', label: 'Clocked in', kind: 'date' },
  ],
});
