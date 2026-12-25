import type { Book } from '@marketplace/sources/made-up/stand-in';

import { optional } from '@marketplace/sources/made-up/stand-in';
import { Decimal, toGrams, toDecimal } from './formats';
export interface ConsignmentEvent {
  readonly Time: string;
  readonly Depot: string;
  readonly Message: string;
}

/** A parcel, or a few, on their way. */
export interface Consignment {
  readonly id: string;
  readonly Status: string;
  readonly TrackingCode: string;
  readonly Reference: string;
  readonly ReferenceText: string;
  readonly CarrierName: string;
  readonly Direction: string;
  readonly PickupRef: string;
  readonly PickupAddress: string;
  readonly DropOffRef: string;
  readonly DropOffAddress: string;
  readonly WeightGrams: number;
  readonly Parcels: number;
  readonly Charge: Decimal | null;
  readonly Scans: readonly ConsignmentEvent[];
  readonly CollectedAt: string | null;
  readonly EstimatedArrival: string | null;
}

/** What can be said about one. The rest is up to them. */
export type ConsignmentInput = Omit<
  Consignment,
  'id' | 'ReferenceText' | 'PickupAddress' | 'DropOffAddress'
>;

const STATUS = {
  placed: 'LabelCreated',
  paid: 'LabelCreated',
  preparing: 'LabelCreated',
  ready: 'LabelCreated',
  shipped: 'InTransit',
  delivered: 'Delivered',
  returned: 'Returned',
  cancelled: 'Voided',
};
/** What is there on the first day. */
export function firstConsignments({
  world,
  chance,
  at,
  money,
}: Book): readonly Consignment[] {
  return world.orders.map((order, index) => {
    const seller = world.sellers.find(({ id }) => id === order.sellerId);
    const isOver = ['delivered', 'returned', 'cancelled'].includes(
      order.status,
    );
    const isOnItsWay = isOver || order.status === 'shipped';
    const orderId = order.id;
    const fromAddressId = seller?.addressId ?? 'demo:2';
    const toAddressId = order.addressId;
    return {
      id: `C${index + 1}`,
      Status: STATUS[order.status],
      TrackingCode: `TR ${4_400 + index} ${chance.between(100, 999)}`,
      Reference: orderId,
      ReferenceText: world.nameOf('order', orderId) ?? '',
      CarrierName: chance.pick(['Swift Parcel', 'Heavy Haul', 'Bike Courier']),
      Direction: chance.weighted({ Outbound: 9, Return: 1 }),
      PickupRef: fromAddressId,
      PickupAddress: world.nameOf('address', fromAddressId) ?? '',
      DropOffRef: toAddressId,
      DropOffAddress: world.nameOf('address', toAddressId) ?? '',
      WeightGrams: toGrams(chance.between(1, 40)),
      Parcels: chance.between(1, 4),
      Charge: chance.happens(0.6)
        ? toDecimal(money(chance.between(4, 80)))
        : null,
      Scans: (isOnItsWay ? ['Picked up', 'Sorted'] : [])
        .map((text, step) => ({
          at: order.placedAt,
          place: seller && step === 0 ? seller.city.name : 'Rivermouth',
          text,
        }))
        .map((one) => ({ Time: one.at, Depot: one.place, Message: one.text })),
      CollectedAt: optional(
        isOnItsWay ? order.placedAt : undefined,
        (it) => it,
      ),
      EstimatedArrival: optional(
        order.status === 'shipped' ? at(chance.between(1, 4)) : undefined,
        (it) => it,
      ),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newConsignment(
  input: ConsignmentInput,
  id: string,
  { world }: Book,
): Consignment {
  return {
    ReferenceText: world.nameOf('order', input.Reference) ?? input.Reference,
    PickupAddress: world.nameOf('address', input.PickupRef) ?? input.PickupRef,
    DropOffAddress:
      world.nameOf('address', input.DropOffRef) ?? input.DropOffRef,
    ...input,
    id,
  };
}
