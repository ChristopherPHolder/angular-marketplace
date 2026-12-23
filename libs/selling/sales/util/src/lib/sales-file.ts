import { toCsv } from '@marketplace/core/reporting/util';
import type { Order } from '@marketplace/entities/order/model';
import { sendBy } from './send-by';

/** For a spreadsheet or whoever does the books: a line for each thing sold. */
export function salesFile(orders: readonly Order[]): string {
  return toCsv(
    [
      'Order',
      'Placed',
      'Status',
      'Buyer',
      'Item',
      'Quantity',
      'Price',
      'Currency',
      'Send by',
    ],
    orders.flatMap((order) =>
      order.lines.map(({ listingName, quantity, price }) => [
        order.number,
        order.placedAt.slice(0, 10),
        order.status,
        order.buyerName,
        listingName,
        quantity,
        price.amount,
        price.currency,
        sendBy(order)?.slice(0, 10),
      ]),
    ),
  );
}
