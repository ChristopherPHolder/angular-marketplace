import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  VEHICLE_STATUSES,
  Vehicle,
  nextVehicleStatuses,
} from '@marketplace/entities/vehicle/model';

/** Every status one vehicle can have, where it is now and what may come next. */
@Component({
  selector: 'entity-vehicle-flow',
  imports: [TextPipe],
  templateUrl: './vehicle-flow.html',
  styleUrl: './vehicle-flow.scss',
})
export class VehicleFlow {
  readonly vehicle = input.required<Vehicle>();

  protected readonly looking = linkedSignal(() => this.vehicle().status);
  protected readonly steps = computed(() => {
    const next = nextVehicleStatuses(this.vehicle());
    return VEHICLE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.vehicle().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextVehicleStatuses({
      ...this.vehicle(),
      status: this.looking(),
    });
    return VEHICLE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
