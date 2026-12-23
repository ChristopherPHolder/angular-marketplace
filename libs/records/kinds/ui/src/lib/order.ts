import {
  OrderCard,
  OrderHighlight,
  OrderInspector,
  OrderLabel,
  OrderRow,
  OrderTile,
  OrderWays,
} from '@marketplace/entities/order/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws orders. */
export const orderViews: RecordViews = {
  input: 'order',
  inputs: 'orders',
  ways: OrderWays,
  row: OrderRow,
  card: OrderCard,
  label: OrderLabel,
  inspector: OrderInspector,
  looks: [OrderLabel, OrderHighlight, OrderCard, OrderTile],
};
