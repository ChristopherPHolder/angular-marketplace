import type { ShipmentEvent } from '@marketplace/entities/shipment/model';
import { groupBy } from '@marketplace/toolkit/collections';

export interface EventDay {
  /** Such as `2026-03-09`. */
  readonly day: string;
  readonly events: readonly ShipmentEvent[];
}

/** The newest on top. Carriers don't always report in order. */
export function eventsByDay(
  events: readonly ShipmentEvent[],
): readonly EventDay[] {
  const sorted = [...events].sort((one, other) =>
    other.at.localeCompare(one.at),
  );
  return [...groupBy(sorted, ({ at }) => at.slice(0, 10))].map(
    ([day, those]) => ({ day, events: those }),
  );
}
