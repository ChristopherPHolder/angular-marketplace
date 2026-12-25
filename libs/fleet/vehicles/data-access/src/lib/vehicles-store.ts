import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Vehicle, VehicleDraft } from '@marketplace/entities/vehicle/model';
import {
  VehicleLoader,
  VehicleRepository,
} from '@marketplace/entities/vehicle/data-access';

/** Your vans, trucks and bikes. */
@Service()
export class VehiclesStore extends KindStore<Vehicle, VehicleDraft> {
  protected readonly domain = 'fleet/vehicles';
  protected readonly loader = inject(VehicleLoader);
  protected readonly repository = inject(VehicleRepository);
  protected override readonly moves = ['workshop', 'ready', 'retired'] as const;
}
