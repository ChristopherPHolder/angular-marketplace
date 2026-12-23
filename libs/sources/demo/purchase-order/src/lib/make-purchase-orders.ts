import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type PurchaseOrderRecord = Omit<
  PurchaseOrder,
  'supplierName' | 'orderedByName' | 'approvedByName' | 'storeName' | 'total'
>;

/** Who orders goods, by their place among the people who work here. */
const BUYERS = [2, 7, 8];

/** Purchase orders on the first day, the same ones every time the server starts. */
export function makePurchaseOrders(
  demo: DemoStart,
  chance: Chance,
): readonly PurchaseOrderRecord[] {
  const { purchaseOrders, employees, stores } = demo.world.company;
  return purchaseOrders.map((made, index) => {
    const { created, expected, ...order } = made;
    const isAgreed = !['draft', 'waiting', 'cancelled'].includes(order.status);
    return {
      ...order,
      orderedById: employees[BUYERS[index % BUYERS.length]].id,
      approvedById: isAgreed
        ? (index % 4 ? employees[0] : employees[1]).id
        : undefined,
      lines: order.lines.map((line) => ({ ...line, itemName: '' })),
      storeId: index % 9 === 4 ? stores[index % 5].id : undefined,
      note: chance.happens(0.3)
        ? chance.pick([
            'Please deliver before noon.',
            'Same as last time.',
            'Call before you come.',
          ])
        : undefined,
      answer:
        order.status === 'cancelled'
          ? 'We still have enough of these.'
          : undefined,
      createdAt: demo.at(created),
      expectedAt: demo.at(expected),
      receivedAt:
        order.status === 'received'
          ? demo.at(expected + chance.between(-2, 3))
          : undefined,
    };
  });
}
