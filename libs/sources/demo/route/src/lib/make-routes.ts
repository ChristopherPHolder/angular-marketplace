import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_VEHICLES,
} from '@marketplace/sources/made-up/world';
import type { Route } from '@marketplace/entities/route/model';

/** Without what is worked out each time: names that follow from the rest. */
export type RouteRecord = Omit<Route, 'vehicleName' | 'userName'>;

const NAMES = ['Morning round', 'Harbour round', 'Late pickups', 'North round'];
const STREETS = [
  'Harbour Street',
  'Mill Lane',
  'Orchard Road',
  'Station Square',
];

/** Rounds on the first day, the same ones every time the server starts. */
export function makeRoutes(
  demo: DemoStart,
  chance: Chance,
): readonly RouteRecord[] {
  const { employees } = demo.world.company;
  return count(90, (number) => {
    const day = Math.floor((number - 1) / 4) - 18;
    const status = day < 0 ? 'finished' : day === 0 ? 'driving' : 'planned';
    return {
      id: `demo:${number}`,
      name: `${chance.pick(NAMES)} ${number}`,
      status,
      vehicleId: WORLD_VEHICLES[(number - 1) % WORLD_VEHICLES.length].id,
      userId: employees[number % employees.length].id,
      startsAt: demo.at(day),
      distance: chance.between(6, 160),
      stops: count(chance.between(3, 8), (stop) => ({
        address: `${stop * 3} ${chance.pick(STREETS)}`,
        task: chance.weighted({ deliver: 4, collect: 1 }),
        done: status === 'finished' || (status === 'driving' && stop < 3),
      })),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
