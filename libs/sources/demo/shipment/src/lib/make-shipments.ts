import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, CITIES } from '@marketplace/sources/made-up/world';
import type { Shipment } from '@marketplace/entities/shipment/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ShipmentRecord = Omit<
  Shipment,
  'orderName' | 'fromAddressName' | 'toAddressName'
>;

const STATUS = {
  placed: 'preparing',
  paid: 'preparing',
  preparing: 'preparing',
  ready: 'preparing',
  shipped: 'sent',
  delivered: 'delivered',
  returned: 'delivered',
  cancelled: 'cancelled',
} as const;
const STEPS = ['Handed over', 'Sorted', 'On the van', 'Delivered'];

/** Deliveries on the first day, the same ones every time the server starts. */
export function makeShipments(
  demo: DemoStart,
  chance: Chance,
): readonly ShipmentRecord[] {
  const sent = demo.world.orders.filter(
    ({ status }) => status !== 'placed' && status !== 'cancelled',
  );
  return sent.slice(0, 90).map((order, index) => {
    const status = STATUS[order.status];
    const seller = demo.world.sellers.find(({ id }) => id === order.sellerId);
    const isBack = order.status === 'returned';
    const from = seller?.addressId ?? 'demo:2';
    const placed =
      (Date.parse(order.placedAt) - demo.firstDay.getTime()) / 86_400_000;
    return {
      id: `demo:${index + 1}`,
      status,
      trackingNumber: `HH${740_000 + index * 37}`,
      orderId: order.id,
      carrier: chance.pick(['Hollow Express', 'Pellworth Post', 'Heavy Haul']),
      direction: isBack ? ('return' as const) : ('outbound' as const),
      fromAddressId: isBack ? order.addressId : from,
      toAddressId: isBack ? from : order.addressId,
      weight: chance.between(1, 40),
      parcels: chance.between(1, 3),
      cost: order.delivery.amount ? order.delivery : undefined,
      events:
        status === 'preparing'
          ? []
          : STEPS.slice(0, status === 'delivered' ? 4 : 2).map(
              (text, step) => ({
                at: demo.at(placed * (0.8 - step * 0.2)),
                place: CITIES[(index + step) % CITIES.length].name,
                text,
              }),
            ),
      sentAt: status === 'preparing' ? undefined : demo.at(placed * 0.8),
      expectedAt:
        status === 'delivered' ? undefined : demo.at(chance.between(1, 6)),
    };
  });
}
