import { ourWord } from '@marketplace/core/sources/util';
import {
  ShopOrder,
  ShopOrderInput,
  fromOwnId,
  toOwnId,
  fromCents,
  toCents,
  fromImage,
  toImage,
} from '@marketplace/sources/commerce-platform/connection';
import type { Order, OrderDraft } from '@marketplace/entities/order/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Order['status'], string>> = {
  placed: 'OPEN',
  paid: 'PAID',
  preparing: 'IN_PROGRESS',
  ready: 'READY_FOR_PICKUP',
  shipped: 'IN_TRANSIT',
  delivered: 'FULFILLED',
  returned: 'RETURNED',
  cancelled: 'CANCELLED',
};
const DELIVERY_MODE_WORDS: Readonly<Record<Order['deliveryMode'], string>> = {
  parcel: 'PARCEL',
  freight: 'FREIGHT',
  pickup: 'PICKUP',
  digital: 'DIGITAL',
};

/** Somebody bought something in the shop. As an order of ours. */
export function toOrder(shopOrder: ShopOrder): Order {
  return {
    id: fromOwnId(shopOrder.id),
    status: ourWord(STATUS_WORDS, shopOrder.fulfillment_status, 'placed'),
    number: shopOrder.name,
    buyerId: fromOwnId(shopOrder.customer_id),
    buyerName: shopOrder.customer_name,
    sellerId: shopOrder.vendor_id,
    sellerName: shopOrder.vendor_name,
    lines: shopOrder.line_items.map((one) => ({
      listingId: fromOwnId(one.product_id),
      listingName: one.title,
      quantity: one.quantity,
      price: fromCents(one.unit_price),
      picture: one.image === null ? undefined : fromImage(one.image),
    })),
    subtotal: fromCents(shopOrder.subtotal),
    delivery: fromCents(shopOrder.shipping),
    tax: fromCents(shopOrder.tax_included),
    total: fromCents(shopOrder.total),
    addressId: shopOrder.shipping_address_ref,
    addressName: shopOrder.shipping_address,
    deliveryMode: ourWord(DELIVERY_MODE_WORDS, shopOrder.fulfillment, 'parcel'),
    note: shopOrder.note ?? undefined,
    placedAt: shopOrder.created_at,
    expectedAt: shopOrder.estimated_delivery_at ?? undefined,
  };
}

export function fromOrder(order: OrderDraft): ShopOrderInput {
  return {
    fulfillment_status: STATUS_WORDS[order.status ?? 'placed'],
    customer_id: toOwnId(order.buyerId),
    vendor_id: order.sellerId,
    line_items: order.lines.map((one) => ({
      product_id: toOwnId(one.listingId),
      title: one.listingName,
      quantity: one.quantity,
      unit_price: toCents(one.price),
      image: one.picture === undefined ? null : toImage(one.picture),
    })),
    shipping_address_ref: order.addressId,
    fulfillment: DELIVERY_MODE_WORDS[order.deliveryMode],
    note: order.note ?? null,
    ...(order.delivery && { shipping: toCents(order.delivery) }),
  };
}
