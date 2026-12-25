import type { Shipment, ShipmentEvent } from './shipment';
import type { ShipmentStatus } from './shipment-options';

const PROGRESS: Readonly<Record<ShipmentStatus, number>> = {
  preparing: 10,
  sent: 50,
  delayed: 50,
  'out-for-delivery': 85,
  delivered: 100,
  returned: 100,
  lost: 100,
  cancelled: 0,
};

/** From 0 to 100, for a progress bar. */
export function shipmentProgress({ status }: Pick<Shipment, 'status'>): number {
  return PROGRESS[status];
}

/** Carriers don't always report in order. */
export function lastShipmentEvent({
  events,
}: Pick<Shipment, 'events'>): ShipmentEvent | undefined {
  return [...events].sort((one, other) => other.at.localeCompare(one.at))[0];
}
