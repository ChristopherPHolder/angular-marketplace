import {
  StockMovementCard,
  StockMovementHighlight,
  StockMovementInspector,
  StockMovementLabel,
  StockMovementRow,
  StockMovementTile,
  StockMovementWays,
} from '@marketplace/entities/stock-movement/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws stock movements. */
export const stockMovementViews: RecordViews = {
  input: 'stockMovement',
  inputs: 'stockMovements',
  ways: StockMovementWays,
  row: StockMovementRow,
  card: StockMovementCard,
  label: StockMovementLabel,
  inspector: StockMovementInspector,
  looks: [
    StockMovementLabel,
    StockMovementHighlight,
    StockMovementCard,
    StockMovementTile,
  ],
};
