import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
  purchaseOrderTitle,
} from '@marketplace/entities/purchase-order/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load purchase orders, and what is worth knowing about each. */
export const purchaseOrderData = recordData<PurchaseOrder>({
  loader: PurchaseOrderLoader,
  repository: PurchaseOrderRepository,
  label: 'Purchase order',
  failed: 'We couldn’t load the purchase orders',
  titleOf: purchaseOrderTitle,
  sort: '-createdAt',
  statuses: PURCHASE_ORDER_STATUSES,
  choices: { status: PURCHASE_ORDER_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'total', label: 'Total', kind: 'money' },
    { name: 'expectedAt', label: 'Expected', kind: 'date' },
  ],
});
