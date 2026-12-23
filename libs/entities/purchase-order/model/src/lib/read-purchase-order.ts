import type { PurchaseOrder, PurchaseOrderLine } from './purchase-order';
import { PURCHASE_ORDER_STATUSES } from './purchase-order-options';
import { listOf, moment, money, number, object, oneOf, text } from './readers';

const readPurchaseOrderLine = object<PurchaseOrderLine>(
  {
    itemId: text,
    itemName: text,
    quantity: number,
    received: number,
    price: money,
  },
  {},
);

const read = object<PurchaseOrder>(
  {
    id: text,
    status: oneOf(PURCHASE_ORDER_STATUSES),
    number: text,
    supplierId: text,
    supplierName: text,
    orderedById: text,
    orderedByName: text,
    lines: listOf(readPurchaseOrderLine),
    total: money,
    expectedAt: moment,
    createdAt: moment,
  },
  {
    approvedById: text,
    approvedByName: text,
    storeId: text,
    storeName: text,
    note: text,
    answer: text,
    receivedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPurchaseOrder(value: unknown): PurchaseOrder | undefined {
  return read(value);
}
