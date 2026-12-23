import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { LotSource } from '@marketplace/entities/lot/contract';
import {
  Lot,
  LotDraft,
  canLotBecome,
  lotTitle,
  selectLots,
  lotProblem,
} from '@marketplace/entities/lot/model';

import { LotRecord, makeLots } from './make-lots';

/** Lots that live in memory. What people change stays until the server stops. */
export function createDemoLotSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): LotSource {
  const demo = connection.market(market);

  const settle = (item: LotRecord): Lot => ({
    ...item,
    saleName: demo.nameOf('auction-sale', item.saleId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
  });
  const table = demo.table<Lot>('lot', lotTitle, (start, chance) =>
    makeLots(start, chance).map(settle),
  );

  return demoSource<Lot, LotDraft, LotRecord>({
    label: 'lot',
    table,
    select: selectLots,
    begin: (draft, id) => ({ status: 'draft', bids: 0, ...draft, id }),
    settle,

    canBecome: canLotBecome,
    problem: (after) => lotProblem(after),
  });
}
