import type { Shipment, ShipmentEvent } from './shipment';
import type { ShipmentStatus } from './shipment-options';

/** What to call one, in a list or a page title. */
export function shipmentTitle(shipment: Shipment): string {
  return shipment.trackingNumber;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ShipmentStatus, readonly ShipmentStatus[]>> = {
  preparing: ['sent', 'cancelled'],
  sent: ['out-for-delivery', 'delayed', 'returned'],
  delayed: ['out-for-delivery', 'returned', 'lost'],
  'out-for-delivery': ['delivered', 'delayed', 'returned'],
  delivered: [],
  returned: [],
  lost: [],
  cancelled: [],
};

const OPEN: readonly ShipmentStatus[] = [
  'preparing',
  'sent',
  'delayed',
  'out-for-delivery',
];

export function nextShipmentStatuses({
  status,
}: Pick<Shipment, 'status'>): readonly ShipmentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canShipmentBecome(
  { status }: Pick<Shipment, 'status'>,
  next: ShipmentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isShipmentOpen({ status }: Pick<Shipment, 'status'>): boolean {
  return OPEN.includes(status);
}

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
