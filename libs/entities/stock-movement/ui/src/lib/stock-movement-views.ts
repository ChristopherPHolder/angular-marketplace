import { KindViews } from '@marketplace/core/kinds/util';
import {
  StockMovement,
  STOCK_MOVEMENT_KIND,
} from '@marketplace/entities/stock-movement/model';
import { StockMovementHighlight } from './stock-movement-highlight/stock-movement-highlight';

/** What only stock movements have, for the views and pages that all kinds share. */
export const STOCK_MOVEMENT_VIEWS: KindViews<StockMovement> = {
  kind: STOCK_MOVEMENT_KIND,
  highlight: StockMovementHighlight,
};
