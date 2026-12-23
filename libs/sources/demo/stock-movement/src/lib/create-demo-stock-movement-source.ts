import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { StockMovementSource } from '@marketplace/entities/stock-movement/contract';
import {
  StockMovement,
  StockMovementDraft,
  canStockMovementBecome,
  stockMovementTitle,
  selectStockMovements,
  stockMovementProblem,
} from '@marketplace/entities/stock-movement/model';

import {
  StockMovementRecord,
  makeStockMovements,
} from './make-stock-movements';

/** Stock movements that live in memory. What people change stays until the server stops. */
export function createDemoStockMovementSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): StockMovementSource {
  const demo = connection.market(market);

  const settle = (item: StockMovementRecord): StockMovement => ({
    ...item,
    stockItemName: demo.nameOf('stock-item', item.stockItemId),
    byName: demo.nameOf('user', item.byId),
    fromPlaceName: item.fromPlaceId
      ? demo.nameOf('storage-place', item.fromPlaceId)
      : undefined,
    toPlaceName: item.toPlaceId
      ? demo.nameOf('storage-place', item.toPlaceId)
      : undefined,
  });
  const table = demo.table<StockMovement>(
    'stock-movement',
    stockMovementTitle,
    (start, chance) => makeStockMovements(start, chance).map(settle),
  );

  return demoSource<StockMovement, StockMovementDraft, StockMovementRecord>({
    label: 'stock movement',
    table,
    select: selectStockMovements,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,

    canBecome: canStockMovementBecome,
    problem: (after) => stockMovementProblem(after),
  });
}
