import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { VehicleSource } from '@marketplace/entities/vehicle/contract';
import {
  Vehicle,
  VehicleDraft,
  canVehicleBecome,
  vehicleTitle,
  selectVehicles,
  vehicleProblem,
} from '@marketplace/entities/vehicle/model';

import { makeVehicles } from './make-vehicles';

/** Vehicles that live in memory. What people change stays until the server stops. */
export function createDemoVehicleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): VehicleSource {
  const demo = connection.market(market);

  const settle = (item: Vehicle): Vehicle => item;
  const table = demo.table<Vehicle>('vehicle', vehicleTitle, (start, chance) =>
    makeVehicles(start, chance).map(settle),
  );

  return demoSource<Vehicle, VehicleDraft, Vehicle>({
    label: 'vehicle',
    table,
    select: selectVehicles,
    begin: (draft, id) => ({ status: 'ready', ...draft, id }),
    settle,

    canBecome: canVehicleBecome,
    problem: (after) => vehicleProblem(after),
  });
}
