import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CoverSource } from '@marketplace/entities/cover/contract';
import {
  Cover,
  CoverDraft,
  canCoverBecome,
  coverTitle,
  selectCovers,
  coverProblem,
} from '@marketplace/entities/cover/model';

import { CoverRecord, makeCovers } from './make-covers';

/** Covers that live in memory. What people change stays until the server stops. */
export function createDemoCoverSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CoverSource {
  const demo = connection.market(market);

  const settle = (item: CoverRecord): Cover => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
  });
  const table = demo.table<Cover>('cover', coverTitle, (start, chance) =>
    makeCovers(start, chance).map(settle),
  );

  return demoSource<Cover, CoverDraft, CoverRecord>({
    label: 'cover',
    table,
    select: selectCovers,
    begin: (draft, id) => ({ status: 'quoted', ...draft, id }),
    settle,

    canBecome: canCoverBecome,
    problem: (after) => coverProblem(after),
  });
}
