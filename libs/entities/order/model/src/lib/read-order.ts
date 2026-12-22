import type { Order, OrderLine } from './order';
import { ORDER_DELIVERY_MODE_OPTIONS, ORDER_STATUSES } from './order-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const readOrderLine = object<OrderLine>(
  {
    listingId: text,
    listingName: text,
    quantity: number,
    price: money,
  },
  {
    picture: picture,
  },
);

const read = object<Order>(
  {
    id: text,
    status: oneOf(ORDER_STATUSES),
    number: text,
    buyerId: text,
    buyerName: text,
    sellerId: text,
    sellerName: text,
    lines: listOf(readOrderLine),
    subtotal: money,
    delivery: money,
    tax: money,
    total: money,
    addressId: text,
    addressName: text,
    deliveryMode: oneOf(ORDER_DELIVERY_MODE_OPTIONS),
    placedAt: moment,
  },
  {
    note: text,
    expectedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readOrder(value: unknown): Order | undefined {
  return read(value);
}
