import {
  StockItemCard,
  StockItemHighlight,
  StockItemInspector,
  StockItemLabel,
  StockItemRow,
  StockItemTile,
  StockItemWays,
} from '@marketplace/entities/stock-item/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws stock. */
export const stockItemViews: RecordViews = {
  input: 'stockItem',
  inputs: 'stockItems',
  ways: StockItemWays,
  row: StockItemRow,
  card: StockItemCard,
  label: StockItemLabel,
  inspector: StockItemInspector,
  looks: [StockItemLabel, StockItemHighlight, StockItemCard, StockItemTile],
};
