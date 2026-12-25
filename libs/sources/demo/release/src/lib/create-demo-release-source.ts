import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Release,
  RELEASE_KIND,
  ReleaseDraft,
  releaseProblem,
} from '@marketplace/entities/release/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ReleaseRecord, makeReleases } from './make-releases';

/** Releases that live in memory. What people change stays until the server stops. */
export function createDemoReleaseSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Release, ReleaseDraft> {
  const demo = connection.market(market);

  const settle = (item: ReleaseRecord): Release => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(RELEASE_KIND, makeReleases, settle);

  return demoSource<Release, ReleaseDraft, ReleaseRecord>({
    kind: RELEASE_KIND,
    table,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,
    problem: (after) => releaseProblem(after),
  });
}
