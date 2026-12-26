import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  SYNC_RUN_KIND,
  SyncRun,
  SyncRunDraft,
  syncRunProblem,
} from '@marketplace/entities/sync-run/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeSyncRuns } from './make-sync-runs';

/** Sync runs that live in memory. What people change stays until the server stops. */
export function createDemoSyncRunSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<SyncRun, SyncRunDraft> {
  const demo = connection.market(market);

  const settle = (item: SyncRun): SyncRun => item;
  const table = demo.tableOf(SYNC_RUN_KIND, makeSyncRuns, settle);

  return demoSource<SyncRun, SyncRunDraft, SyncRun>({
    kind: SYNC_RUN_KIND,
    table,
    begin: (draft, id) => ({ status: 'running', ...draft, id }),
    settle,
    problem: (after) => syncRunProblem(after),
  });
}
