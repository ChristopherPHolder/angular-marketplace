import type { Shipment, ShipmentEvent } from './shipment';
import {
  SHIPMENT_DIRECTION_OPTIONS,
  SHIPMENT_STATUSES,
} from './shipment-options';
import { listOf, moment, money, number, object, oneOf, text } from './readers';

const readShipmentEvent = object<ShipmentEvent>(
  {
    at: moment,
    place: text,
    text: text,
  },
  {},
);

const read = object<Shipment>(
  {
    id: text,
    status: oneOf(SHIPMENT_STATUSES),
    trackingNumber: text,
    orderId: text,
    orderName: text,
    carrier: text,
    direction: oneOf(SHIPMENT_DIRECTION_OPTIONS),
    fromAddressId: text,
    fromAddressName: text,
    toAddressId: text,
    toAddressName: text,
    weight: number,
    parcels: number,
    events: listOf(readShipmentEvent),
  },
  {
    cost: money,
    sentAt: moment,
    expectedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readShipment(value: unknown): Shipment | undefined {
  return read(value);
}
