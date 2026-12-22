import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { OrderDeliveryMode, OrderStatus } from './order-options';

export interface OrderLine {
  readonly listingId: string;
  readonly listingName: string;
  readonly quantity: number;
  readonly price: Money;
  readonly picture?: Picture;
}

/** One order, whichever source it comes from. */
export interface Order {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: OrderStatus;
  readonly number: string;
  readonly buyerId: string;
  readonly buyerName: string;
  readonly sellerId: string;
  readonly sellerName: string;
  readonly lines: readonly OrderLine[];
  readonly subtotal: Money;
  readonly delivery: Money;
  readonly tax: Money;
  readonly total: Money;
  readonly addressId: string;
  readonly addressName: string;
  readonly deliveryMode: OrderDeliveryMode;
  readonly note?: string;
  readonly placedAt: string;
  readonly expectedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type OrderDraft = Omit<
  Order,
  | 'id'
  | 'number'
  | 'buyerName'
  | 'sellerName'
  | 'subtotal'
  | 'delivery'
  | 'tax'
  | 'total'
  | 'addressName'
  | 'placedAt'
  | 'expectedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `placed`. */
  readonly status?: OrderStatus;
};
