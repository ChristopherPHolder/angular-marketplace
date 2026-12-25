import { ourWord } from '@marketplace/core/sources/util';
import {
  Consignment,
  ConsignmentInput,
  fromOwnId,
  fromGrams,
  toGrams,
  fromDecimal,
  toDecimal,
} from '@marketplace/sources/shipping-provider/connection';
import type {
  Shipment,
  ShipmentDraft,
} from '@marketplace/entities/shipment/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Shipment['status'], string>> = {
  preparing: 'LabelCreated',
  sent: 'InTransit',
  delayed: 'Exception',
  'out-for-delivery': 'OutForDelivery',
  delivered: 'Delivered',
  returned: 'Returned',
  lost: 'Lost',
  cancelled: 'Voided',
};
const DIRECTION_WORDS: Readonly<Record<Shipment['direction'], string>> = {
  outbound: 'Outbound',
  return: 'Return',
};

/** A parcel, or a few, on their way. As a delivery of ours. */
export function toShipment(consignment: Consignment): Shipment {
  return {
    id: fromOwnId(consignment.id),
    status: ourWord(STATUS_WORDS, consignment.Status, 'preparing'),
    trackingNumber: consignment.TrackingCode,
    orderId: consignment.Reference,
    orderName: consignment.ReferenceText,
    carrier: consignment.CarrierName,
    direction: ourWord(DIRECTION_WORDS, consignment.Direction, 'outbound'),
    fromAddressId: consignment.PickupRef,
    fromAddressName: consignment.PickupAddress,
    toAddressId: consignment.DropOffRef,
    toAddressName: consignment.DropOffAddress,
    weight: fromGrams(consignment.WeightGrams),
    parcels: consignment.Parcels,
    cost:
      consignment.Charge === null ? undefined : fromDecimal(consignment.Charge),
    events: consignment.Scans.map((one) => ({
      at: one.Time,
      place: one.Depot,
      text: one.Message,
    })),
    sentAt: consignment.CollectedAt ?? undefined,
    expectedAt: consignment.EstimatedArrival ?? undefined,
  };
}

export function fromShipment(shipment: ShipmentDraft): ConsignmentInput {
  return {
    Status: STATUS_WORDS[shipment.status ?? 'preparing'],
    TrackingCode: shipment.trackingNumber,
    Reference: shipment.orderId,
    CarrierName: shipment.carrier,
    Direction: DIRECTION_WORDS[shipment.direction],
    PickupRef: shipment.fromAddressId,
    DropOffRef: shipment.toAddressId,
    WeightGrams: toGrams(shipment.weight),
    Parcels: shipment.parcels,
    Charge: shipment.cost === undefined ? null : toDecimal(shipment.cost),
    Scans: shipment.events.map((one) => ({
      Time: one.at,
      Depot: one.place,
      Message: one.text,
    })),
    CollectedAt: shipment.sentAt ?? null,
    EstimatedArrival: shipment.expectedAt ?? null,
  };
}
