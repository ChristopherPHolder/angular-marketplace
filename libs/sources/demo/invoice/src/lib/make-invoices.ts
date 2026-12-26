import type { DemoStart } from '@marketplace/sources/demo/connection';

import type { Invoice } from '@marketplace/entities/invoice/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type InvoiceRecord = Omit<
  Invoice,
  'orderName' | 'net' | 'tax' | 'total'
>;

/** Invoices on the first day, the same ones every time the server starts. */
export function makeInvoices(demo: DemoStart): readonly InvoiceRecord[] {
  return demo.world.orders.slice(0, 90).map((order, index) => {
    const isPaid = !['placed', 'cancelled'].includes(order.status);
    const issued =
      (Date.parse(order.placedAt) - demo.firstDay.getTime()) / 86_400_000;
    return {
      id: `demo:${index + 1}`,
      status: isPaid
        ? ('paid' as const)
        : order.status === 'cancelled'
          ? ('cancelled' as const)
          : ('open' as const),
      number: `I-${order.number.slice(2)}`,
      orderId: order.id,
      issuer: demo.nameOf('seller', order.sellerId),
      recipient: demo.nameOf('user', order.buyerId),
      kind: 'purchase' as const,
      lines: [
        ...order.lines.map(({ listing, quantity }) => ({
          text: listing.title,
          quantity,
          price: listing.price,
        })),
        ...(order.delivery.amount
          ? [{ text: 'Delivery', quantity: 1, price: order.delivery }]
          : []),
      ],
      taxRate: 20,
      issuedAt: order.placedAt,
      dueAt: demo.at(issued + 14),
      paidAt: isPaid ? order.placedAt : undefined,
    };
  });
}
