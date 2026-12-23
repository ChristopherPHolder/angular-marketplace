import type { Vehicle } from './vehicle';
import { VEHICLE_KIND_OPTIONS, VEHICLE_STATUSES } from './vehicle-options';
import { flag, moment, number, object, oneOf, text } from './readers';

const read = object<Vehicle>(
  {
    id: text,
    status: oneOf(VEHICLE_STATUSES),
    name: text,
    plate: text,
    kind: oneOf(VEHICLE_KIND_OPTIONS),
    payload: number,
    kilometres: number,
    inspectionDueAt: moment,
    electric: flag,
  },
  {
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readVehicle(value: unknown): Vehicle | undefined {
  return read(value);
}
