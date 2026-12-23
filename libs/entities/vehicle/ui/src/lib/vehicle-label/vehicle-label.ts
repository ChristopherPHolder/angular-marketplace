import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  VEHICLE_STATUSES,
  Vehicle,
  vehicleOption,
} from '@marketplace/entities/vehicle/model';

/** Where it stands, in a word and a color: ready, on the road, in the workshop, retired. */
@Component({
  selector: 'entity-vehicle-label',
  imports: [Badge, TextPipe],
  templateUrl: './vehicle-label.html',
  styleUrl: './vehicle-label.scss',
})
export class VehicleLabel {
  readonly vehicle = input.required<Vehicle>();

  protected readonly status = computed(() =>
    vehicleOption(VEHICLE_STATUSES, this.vehicle().status),
  );
}
