import {
  TimeEntryCard,
  TimeEntryHighlight,
  TimeEntryInspector,
  TimeEntryLabel,
  TimeEntryRow,
  TimeEntryTile,
  TimeEntryWays,
} from '@marketplace/entities/time-entry/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws time entries. */
export const timeEntryViews: RecordViews = {
  input: 'timeEntry',
  inputs: 'timeEntries',
  ways: TimeEntryWays,
  row: TimeEntryRow,
  card: TimeEntryCard,
  label: TimeEntryLabel,
  inspector: TimeEntryInspector,
  looks: [TimeEntryLabel, TimeEntryHighlight, TimeEntryCard, TimeEntryTile],
};
