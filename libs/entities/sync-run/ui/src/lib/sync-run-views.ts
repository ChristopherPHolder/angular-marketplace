import { KindViews } from '@marketplace/core/kinds/util';
import { SyncRun, SYNC_RUN_KIND } from '@marketplace/entities/sync-run/model';
import { SyncRunHighlight } from './sync-run-highlight/sync-run-highlight';

/** What only sync runs have, for the views and pages that all kinds share. */
export const SYNC_RUN_VIEWS: KindViews<SyncRun> = {
  kind: SYNC_RUN_KIND,
  highlight: SyncRunHighlight,
};
