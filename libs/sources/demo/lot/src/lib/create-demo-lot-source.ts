import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Lot,
  LOT_KIND,
  LotDraft,
  lotProblem,
} from '@marketplace/entities/lot/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { LotRecord, makeLots } from './make-lots';

/** Lots that live in memory. What people change stays until the server stops. */
export function createDemoLotSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Lot, LotDraft> {
  const demo = connection.market(market);

  const settle = (item: LotRecord): Lot => ({
    ...item,
    saleName: demo.nameOf('auction-sale', item.saleId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
  });
  const table = demo.tableOf(LOT_KIND, makeLots, settle);

  return demoSource<Lot, LotDraft, LotRecord>({
    kind: LOT_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', bids: 0, ...draft, id }),
    settle,
    problem: (after) => lotProblem(after),
  });
}
