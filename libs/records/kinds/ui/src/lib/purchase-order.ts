import {
  PurchaseOrderCard,
  PurchaseOrderHighlight,
  PurchaseOrderInspector,
  PurchaseOrderLabel,
  PurchaseOrderRow,
  PurchaseOrderTile,
  PurchaseOrderWays,
} from '@marketplace/entities/purchase-order/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws purchase orders. */
export const purchaseOrderViews: RecordViews = {
  input: 'purchaseOrder',
  inputs: 'purchaseOrders',
  ways: PurchaseOrderWays,
  row: PurchaseOrderRow,
  card: PurchaseOrderCard,
  label: PurchaseOrderLabel,
  inspector: PurchaseOrderInspector,
  looks: [
    PurchaseOrderLabel,
    PurchaseOrderHighlight,
    PurchaseOrderCard,
    PurchaseOrderTile,
  ],
};
