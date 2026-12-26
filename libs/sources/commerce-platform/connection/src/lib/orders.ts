import type { Book } from '@marketplace/sources/made-up/stand-in';
import type { Picture } from '@marketplace/core/media/util';
import {
  ownNumber,
  numberIn,
  optional,
} from '@marketplace/sources/made-up/stand-in';
import { Cents, Image, toOwnId, toCents, toImage } from './formats';
export interface ShopOrderLine {
  readonly product_id: string;
  readonly title: string;
  readonly quantity: number;
  readonly unit_price: Cents;
  readonly image: Image | null;
}

/** Somebody bought something in the shop. */
export interface ShopOrder {
  readonly id: string;
  readonly fulfillment_status: string;
  readonly name: string;
  readonly customer_id: string;
  readonly customer_name: string;
  readonly vendor_id: string;
  readonly vendor_name: string;
  readonly line_items: readonly ShopOrderLine[];
  readonly subtotal: Cents;
  readonly shipping: Cents;
  readonly tax_included: Cents;
  readonly total: Cents;
  readonly shipping_address_ref: string;
  readonly shipping_address: string;
  readonly fulfillment: string;
  readonly note: string | null;
  readonly created_at: string;
  readonly estimated_delivery_at: string | null;
}

/** What can be said about one. The rest is up to them. */
export type ShopOrderInput = Omit<
  ShopOrder,
  | 'id'
  | 'name'
  | 'customer_name'
  | 'vendor_name'
  | 'subtotal'
  | 'shipping'
  | 'tax_included'
  | 'total'
  | 'shipping_address'
  | 'created_at'
  | 'estimated_delivery_at'
> &
  Partial<Pick<ShopOrder, 'shipping'>>;

const STATUS = {
  placed: 'OPEN',
  paid: 'PAID',
  preparing: 'IN_PROGRESS',
  ready: 'READY_FOR_PICKUP',
  shipped: 'IN_TRANSIT',
  delivered: 'FULFILLED',
  returned: 'RETURNED',
  cancelled: 'CANCELLED',
};
/** What is there on the first day. */
export function firstOrders({ world, chance, at }: Book): readonly ShopOrder[] {
  return world.orders.map((order, index) => {
    const buyerId = order.buyerId;
    const sellerId = order.sellerId;
    const addressId = order.addressId;
    return {
      id: `ord_${index + 1}`,
      fulfillment_status: STATUS[order.status],
      name: `#${1_000 + index}`,
      customer_id: `cus_${ownNumber(buyerId)}`,
      customer_name: world.nameOf('user', buyerId) ?? '',
      vendor_id: sellerId,
      vendor_name: world.nameOf('seller', sellerId) ?? '',
      line_items: order.lines
        .map(({ listing, quantity }) => ({
          listingId: `prod_${ownNumber(listing.id)}`,
          listingName: listing.title,
          quantity,
          price: listing.price,
          picture: listing.pictures[0] as Picture | undefined,
        }))
        .map((one) => ({
          product_id: toOwnId(one.listingId),
          title: one.listingName,
          quantity: one.quantity,
          unit_price: toCents(one.price),
          image: one.picture === undefined ? null : toImage(one.picture),
        })),
      subtotal: toCents(order.subtotal),
      shipping: toCents(order.delivery),
      tax_included: toCents(order.tax),
      total: toCents(order.total),
      shipping_address_ref: addressId,
      shipping_address: world.nameOf('address', addressId) ?? '',
      fulfillment: chance.weighted({ PARCEL: 6, PICKUP: 1 }),
      note: null,
      created_at: order.placedAt,
      estimated_delivery_at: optional(
        order.status === 'shipped' ? at(chance.between(1, 6)) : undefined,
        (it) => it,
      ),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newShopOrder(
  input: ShopOrderInput,
  id: string,
  { world, at, money }: Book,
): ShopOrder {
  const sum = input.line_items.reduce(
    (all, { unit_price, quantity }) =>
      all + (unit_price.amount_cents * quantity) / 100,
    0,
  );
  const shipping = (input.shipping?.amount_cents ?? 0) / 100;
  return {
    name: `#${999 + Number(numberIn(id))}`,
    customer_name:
      world.nameOf('user', `demo:${numberIn(input.customer_id)}`) ??
      input.customer_id,
    vendor_name: world.nameOf('seller', input.vendor_id) ?? input.vendor_id,
    subtotal: toCents(money(sum)),
    shipping: toCents(money(shipping)),
    tax_included: toCents(money((sum + shipping) / 6)),
    total: toCents(money(sum + shipping)),
    shipping_address:
      world.nameOf('address', input.shipping_address_ref) ??
      input.shipping_address_ref,
    created_at: at(0),
    estimated_delivery_at: null,
    ...input,
    id,
  };
}
