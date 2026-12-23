import {
  SyncRunCard,
  SyncRunHighlight,
  SyncRunInspector,
  SyncRunLabel,
  SyncRunRow,
  SyncRunWays,
} from '@marketplace/entities/sync-run/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws sync runs. */
export const syncRunViews: RecordViews = {
  input: 'syncRun',
  inputs: 'syncRuns',
  ways: SyncRunWays,
  row: SyncRunRow,
  card: SyncRunCard,
  label: SyncRunLabel,
  inspector: SyncRunInspector,
  looks: [SyncRunLabel, SyncRunHighlight, SyncRunCard],
};
