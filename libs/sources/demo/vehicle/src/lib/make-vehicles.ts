import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_VEHICLES,
} from '@marketplace/sources/made-up/world';
import type { Vehicle } from '@marketplace/entities/vehicle/model';

const PAYLOAD = { van: 1_200, truck: 3_200, bike: 120, car: 400, trailer: 750 };

/** Vehicles on the first day, the same ones every time the server starts. */
export function makeVehicles(
  demo: DemoStart,
  chance: Chance,
): readonly Vehicle[] {
  return WORLD_VEHICLES.map(({ id, name }, index) => {
    const kind = name.startsWith('Van')
      ? 'van'
      : name.startsWith('Box')
        ? 'truck'
        : name.startsWith('Cargo')
          ? 'bike'
          : name.startsWith('Small')
            ? 'car'
            : 'trailer';
    return {
      id,
      name,
      kind,
      plate: `XA ${1000 + index * 137}`,
      status: chance.weighted({ ready: 5, 'on-the-road': 4, workshop: 1 }),
      payload: PAYLOAD[kind],
      kilometres: chance.between(800, 180_000),
      inspectionDueAt: demo.at(chance.between(-10, 330)),
      electric: kind === 'bike' || chance.happens(0.3),
      note: chance.happens(0.25) ? 'The side door sticks.' : undefined,
    };
  });
}
