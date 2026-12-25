import { KindViews } from '@marketplace/core/kinds/util';
import {
  PurchaseOrder,
  PURCHASE_ORDER_KIND,
} from '@marketplace/entities/purchase-order/model';
import { PurchaseOrderHighlight } from './purchase-order-highlight/purchase-order-highlight';

/** What only purchase orders have, for the views and pages that all kinds share. */
export const PURCHASE_ORDER_VIEWS: KindViews<PurchaseOrder> = {
  kind: PURCHASE_ORDER_KIND,
  highlight: PurchaseOrderHighlight,
};
