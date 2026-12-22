import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { OrderSource } from '@marketplace/entities/order/contract';
import {
  Order,
  OrderDraft,
  canOrderBecome,
  orderTitle,
  selectOrders,
  orderSubtotal,
} from '@marketplace/entities/order/model';
import { sumMoney } from '@marketplace/toolkit/money';
import { OrderRecord, makeOrders } from './make-orders';

/** Orders that live in memory. What people change stays until the server stops. */
export function createDemoOrderSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): OrderSource {
  const demo = connection.market(market);
  const { currency } = market;
  const settle = (item: OrderRecord): Order => {
    const subtotal = orderSubtotal(item.lines, currency);
    const total = sumMoney([subtotal, item.delivery], currency);
    return {
      ...item,
      buyerName: demo.nameOf('user', item.buyerId),
      sellerName: demo.nameOf('seller', item.sellerId),
      addressName: demo.nameOf('address', item.addressId),
      lines: item.lines.map((one) => ({
        ...one,
        listingName: demo.nameOf('listing', one.listingId),
      })),
      subtotal,
      total,
      tax: /* Twenty percent, which the prices already include. */ demo.money(
        total.amount / 6,
      ),
    };
  };
  const table = demo.table<Order>('order', orderTitle, (start, chance) =>
    makeOrders(start, chance).map(settle),
  );

  return demoSource<Order, OrderDraft, OrderRecord>({
    label: 'order',
    table,
    select: selectOrders,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'placed',
        number: `A-${10_400 + number}`,
        delivery: demo.money(
          draft.deliveryMode === 'parcel' &&
            orderSubtotal(draft.lines, currency).amount <= 500
            ? 5.9
            : 0,
        ),
        placedAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canOrderBecome,
  });
}
