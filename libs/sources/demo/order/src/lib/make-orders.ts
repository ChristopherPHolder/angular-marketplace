import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Order } from '@marketplace/entities/order/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type OrderRecord = Omit<
  Order,
  'buyerName' | 'sellerName' | 'addressName' | 'subtotal' | 'total' | 'tax'
>;

/** Orders on the first day, the same ones every time the server starts. */
export function makeOrders(
  demo: DemoMarket,
  chance: Chance,
): readonly OrderRecord[] {
  return demo.world.orders.map(({ lines, ...order }) => {
    const isOpen = ['placed', 'paid', 'preparing', 'shipped'].includes(
      order.status,
    );
    return {
      id: order.id,
      status: order.status,
      number: order.number,
      buyerId: order.buyerId,
      sellerId: order.sellerId,
      addressId: order.addressId,
      delivery: order.delivery,
      placedAt: order.placedAt,
      lines: lines.map(({ listing, quantity }) => ({
        listingId: listing.id,
        listingName: listing.title,
        quantity,
        price: listing.price,
        picture: listing.pictures[0],
      })),
      deliveryMode:
        order.status === 'ready'
          ? ('pickup' as const)
          : order.subtotal.amount > 2_000
            ? ('freight' as const)
            : ('parcel' as const),
      note: chance.happens(0.15) ? 'Please pack it as a present.' : undefined,
      expectedAt: isOpen ? demo.at(chance.between(1, 9)) : undefined,
    };
  });
}
