import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Vehicle,
  VEHICLE_KIND,
  VehicleDraft,
  vehicleProblem,
} from '@marketplace/entities/vehicle/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeVehicles } from './make-vehicles';

/** Vehicles that live in memory. What people change stays until the server stops. */
export function createDemoVehicleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Vehicle, VehicleDraft> {
  const demo = connection.market(market);

  const settle = (item: Vehicle): Vehicle => item;
  const table = demo.tableOf(VEHICLE_KIND, makeVehicles, settle);

  return demoSource<Vehicle, VehicleDraft, Vehicle>({
    kind: VEHICLE_KIND,
    table,
    begin: (draft, id) => ({ status: 'ready', ...draft, id }),
    settle,
    problem: (after) => vehicleProblem(after),
  });
}
