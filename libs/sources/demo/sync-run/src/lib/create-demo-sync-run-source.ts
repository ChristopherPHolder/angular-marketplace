import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SyncRunSource } from '@marketplace/entities/sync-run/contract';
import {
  SyncRun,
  SyncRunDraft,
  canSyncRunBecome,
  syncRunTitle,
  selectSyncRuns,
  syncRunProblem,
} from '@marketplace/entities/sync-run/model';

import { makeSyncRuns } from './make-sync-runs';

/** Sync runs that live in memory. What people change stays until the server stops. */
export function createDemoSyncRunSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SyncRunSource {
  const demo = connection.market(market);

  const settle = (item: SyncRun): SyncRun => item;
  const table = demo.table<SyncRun>('sync-run', syncRunTitle, (start, chance) =>
    makeSyncRuns(start, chance).map(settle),
  );

  return demoSource<SyncRun, SyncRunDraft, SyncRun>({
    label: 'sync run',
    table,
    select: selectSyncRuns,
    begin: (draft, id) => ({ status: 'running', ...draft, id }),
    settle,

    canBecome: canSyncRunBecome,
    problem: (after) => syncRunProblem(after),
  });
}
