import { Shipment, SHIPMENT_KIND } from '@marketplace/entities/shipment/model';

export interface ArrivingDay {
  /** Undefined where the carrier doesn't know yet. */
  readonly day?: string;
  readonly parcels: readonly Shipment[];
}

/** What comes to the door, day by day. What is late counts as today. */
export function arrivingByDay(
  shipments: readonly Shipment[],
  now = new Date(),
): readonly ArrivingDay[] {
  const today = now.toISOString().slice(0, 10);
  const dayOf = ({ expectedAt }: Shipment) => {
    const day = expectedAt?.slice(0, 10);
    return day && day < today ? today : day;
  };
  const coming = shipments.filter(
    (shipment) =>
      shipment.direction === 'outbound' && SHIPMENT_KIND.isOpen(shipment),
  );
  const days = [...new Set(coming.map(dayOf))].toSorted((one, other) =>
    (one ?? '9999').localeCompare(other ?? '9999'),
  );
  return days.map((day) => ({
    day,
    parcels: coming.filter((shipment) => dayOf(shipment) === day),
  }));
}
