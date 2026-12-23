import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ReleaseSource } from '@marketplace/entities/release/contract';
import {
  Release,
  ReleaseDraft,
  canReleaseBecome,
  releaseTitle,
  selectReleases,
  releaseProblem,
} from '@marketplace/entities/release/model';

import { ReleaseRecord, makeReleases } from './make-releases';

/** Releases that live in memory. What people change stays until the server stops. */
export function createDemoReleaseSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ReleaseSource {
  const demo = connection.market(market);

  const settle = (item: ReleaseRecord): Release => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Release>('release', releaseTitle, (start, chance) =>
    makeReleases(start, chance).map(settle),
  );

  return demoSource<Release, ReleaseDraft, ReleaseRecord>({
    label: 'release',
    table,
    select: selectReleases,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,

    canBecome: canReleaseBecome,
    problem: (after) => releaseProblem(after),
  });
}
