import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  STOCK_MOVEMENT_KIND,
  StockMovement,
  StockMovementDraft,
  stockMovementProblem,
} from '@marketplace/entities/stock-movement/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  StockMovementRecord,
  makeStockMovements,
} from './make-stock-movements';

/** Stock movements that live in memory. What people change stays until the server stops. */
export function createDemoStockMovementSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<StockMovement, StockMovementDraft> {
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
  const table = demo.tableOf(STOCK_MOVEMENT_KIND, makeStockMovements, settle);

  return demoSource<StockMovement, StockMovementDraft, StockMovementRecord>({
    kind: STOCK_MOVEMENT_KIND,
    table,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,
    problem: (after) => stockMovementProblem(after),
  });
}
