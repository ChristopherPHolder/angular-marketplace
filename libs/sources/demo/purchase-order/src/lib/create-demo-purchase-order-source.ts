import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  PURCHASE_ORDER_KIND,
  PurchaseOrder,
  PurchaseOrderDraft,
  purchaseOrderProblem,
  purchaseOrderTotal,
} from '@marketplace/entities/purchase-order/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  PurchaseOrderRecord,
  makePurchaseOrders,
} from './make-purchase-orders';

/** Purchase orders that live in memory. What people change stays until the server stops. */
export function createDemoPurchaseOrderSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<PurchaseOrder, PurchaseOrderDraft> {
  const demo = connection.market(market);

  const settle = (item: PurchaseOrderRecord, now: string): PurchaseOrder => ({
    ...item,
    supplierName: demo.nameOf('supplier', item.supplierId),
    orderedByName: demo.nameOf('user', item.orderedById),
    approvedByName: item.approvedById
      ? demo.nameOf('user', item.approvedById)
      : undefined,
    storeName: item.storeId ? demo.nameOf('store', item.storeId) : undefined,
    lines: item.lines.map((one) => ({
      ...one,
      itemName: demo.nameOf('item', one.itemId),
    })),
    total: purchaseOrderTotal(item.lines, market.currency),
    receivedAt:
      item.receivedAt ?? (item.status === 'received' ? now : undefined),
  });
  const table = demo.tableOf(PURCHASE_ORDER_KIND, makePurchaseOrders, settle);

  return demoSource<PurchaseOrder, PurchaseOrderDraft, PurchaseOrderRecord>({
    kind: PURCHASE_ORDER_KIND,
    table,
    begin: (draft, id, now) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'draft',
        number: `B-${6_000 + number}`,
        createdAt: now,
        ...draft,
        id,
      };
    },
    settle,
    problem: (after, before) => purchaseOrderProblem(after, before),
  });
}
