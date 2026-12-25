import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Vehicle,
  VehicleDraft,
  VEHICLE_KIND,
} from '@marketplace/entities/vehicle/model';

/** The vehicles of the current market, from our own backend. */
@Service()
export class VehicleRepository extends KindRepository<Vehicle, VehicleDraft> {
  readonly kind = VEHICLE_KIND;
}
