import type { StockMovement } from './stock-movement';
import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  STOCK_MOVEMENT_STATUSES,
} from './stock-movement-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<StockMovement>(
  {
    id: text,
    status: oneOf(STOCK_MOVEMENT_STATUSES),
    stockItemId: text,
    stockItemName: text,
    kind: oneOf(STOCK_MOVEMENT_KIND_OPTIONS),
    quantity: number,
    byId: text,
    byName: text,
    movedAt: moment,
  },
  {
    fromPlaceId: text,
    fromPlaceName: text,
    toPlaceId: text,
    toPlaceName: text,
    reason: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readStockMovement(value: unknown): StockMovement | undefined {
  return read(value);
}
