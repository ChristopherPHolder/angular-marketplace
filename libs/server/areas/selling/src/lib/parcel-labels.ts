import { Effect } from 'effect';
import type { DocumentParty } from '@marketplace/core/documents/util';
import { Address, addressLines } from '@marketplace/entities/address/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Shipment } from '@marketplace/entities/shipment/model';
import type { AreaMarket } from '@marketplace/server/plugins';
import type { LabelsAnswer } from '@marketplace/selling/shipping/util';

const MOST = 100;

/**
 * The labels of what a seller packs right now. This is the only moment they get
 * the address of a buyer: not before somebody paid, and not after it left.
 *
 * @param orderIds only these, or everything that waits
 */
export const parcelLabels = Effect.fn('parcelLabels')(function* (
  { data }: AreaMarket,
  sellerId: string,
  orderIds?: readonly string[],
): Effect.fn.Return<LabelsAnswer> {
  const orders = (orderIds
    ? yield* data.find('order', orderIds.slice(0, MOST))
    : yield* data.all('order', {
        filters: { sellerId, status: 'preparing' },
        pageSize: MOST,
      })) as unknown as readonly Order[];
  const mine = orders.filter((order) => order.sellerId === sellerId);
  const shipments = (yield* Effect.forEach(
    mine,
    ({ id }) => data.all('shipment', { filters: { orderId: id } }),
    { concurrency: 'unbounded' },
  )).flat() as unknown as readonly Shipment[];
  const toSend = shipments.filter(
    ({ status, direction }) =>
      status === 'preparing' && direction === 'outbound',
  );
  const addresses = new Map(
    (
      (yield* data.find('address', [
        ...new Set(
          toSend.flatMap(({ fromAddressId, toAddressId }) => [
            fromAddressId,
            toAddressId,
          ]),
        ),
      ])) as unknown as readonly Address[]
    ).map((address) => [address.id, address]),
  );
  return {
    labels: toSend.flatMap((shipment) => {
      const order = mine.find(({ id }) => id === shipment.orderId);
      const to = addresses.get(shipment.toAddressId);
      if (!order || !to) return [];
      return [
        {
          shipmentId: shipment.id,
          orderId: order.id,
          orderNumber: order.number,
          carrier: shipment.carrier,
          trackingCode: shipment.trackingNumber,
          sender: partyAt(
            addresses.get(shipment.fromAddressId),
            order.sellerName,
          ),
          receiver: partyAt(to, order.buyerName),
          ...(to.instructions && { instructions: to.instructions }),
          weight: shipment.weight,
          parcels: shipment.parcels,
        },
      ];
    }),
    notPacked: mine
      .filter(
        ({ status, deliveryMode }) =>
          status === 'paid' &&
          (deliveryMode === 'parcel' || deliveryMode === 'freight'),
      )
      .map(({ id, number }) => ({ id, number })),
  };
});

/** The name stands above the address, so the address doesn't say it again. */
function partyAt(address: Address | undefined, name: string): DocumentParty {
  if (!address) return { name, address: [] };
  const [, ...lines] = addressLines(address);
  return { name: address.recipient || name, address: lines };
}
