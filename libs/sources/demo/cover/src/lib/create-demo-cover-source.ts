import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Cover,
  COVER_KIND,
  CoverDraft,
  coverProblem,
} from '@marketplace/entities/cover/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CoverRecord, makeCovers } from './make-covers';

/** Covers that live in memory. What people change stays until the server stops. */
export function createDemoCoverSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Cover, CoverDraft> {
  const demo = connection.market(market);

  const settle = (item: CoverRecord): Cover => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
  });
  const table = demo.tableOf(COVER_KIND, makeCovers, settle);

  return demoSource<Cover, CoverDraft, CoverRecord>({
    kind: COVER_KIND,
    table,
    begin: (draft, id) => ({ status: 'quoted', ...draft, id }),
    settle,
    problem: (after) => coverProblem(after),
  });
}
