import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  VEHICLE_KIND_OPTIONS,
  Vehicle,
  vehicleOption,
} from '@marketplace/entities/vehicle/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VehicleLabel } from '../vehicle-label/vehicle-label';
import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-vehicle-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
    VehicleLabel,
    VehicleTitlePipe,
  ],
  templateUrl: './vehicle-row.html',
  styleUrl: './vehicle-row.scss',
})
export class VehicleRow {
  readonly vehicle = input.required<Vehicle>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    vehicleOption(VEHICLE_KIND_OPTIONS, this.vehicle().kind),
  );
}
