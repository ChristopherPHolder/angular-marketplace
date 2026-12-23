import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PurchaseOrderSource } from '@marketplace/entities/purchase-order/contract';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
  canPurchaseOrderBecome,
  purchaseOrderTitle,
  selectPurchaseOrders,
  purchaseOrderProblem,
  purchaseOrderTotal,
} from '@marketplace/entities/purchase-order/model';

import {
  PurchaseOrderRecord,
  makePurchaseOrders,
} from './make-purchase-orders';

/** Purchase orders that live in memory. What people change stays until the server stops. */
export function createDemoPurchaseOrderSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PurchaseOrderSource {
  const demo = connection.market(market);

  const settle = (item: PurchaseOrderRecord): PurchaseOrder => ({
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
      item.receivedAt ?? (item.status === 'received' ? demo.at(0) : undefined),
  });
  const table = demo.table<PurchaseOrder>(
    'purchase-order',
    purchaseOrderTitle,
    (start, chance) => makePurchaseOrders(start, chance).map(settle),
  );

  return demoSource<PurchaseOrder, PurchaseOrderDraft, PurchaseOrderRecord>({
    label: 'purchase order',
    table,
    select: selectPurchaseOrders,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'draft',
        number: `B-${6_000 + number}`,
        createdAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canPurchaseOrderBecome,
    problem: (after, before) => purchaseOrderProblem(after, before),
  });
}
