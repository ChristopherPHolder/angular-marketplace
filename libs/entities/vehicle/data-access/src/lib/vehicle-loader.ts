import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Vehicle } from '@marketplace/entities/vehicle/model';
import { VehicleRepository } from './vehicle-repository';

/** Loads vehicles for a page, and follows what is asked for. */
@Service()
export class VehicleLoader extends KindLoader<Vehicle> {
  protected readonly repository = inject(VehicleRepository);
}
