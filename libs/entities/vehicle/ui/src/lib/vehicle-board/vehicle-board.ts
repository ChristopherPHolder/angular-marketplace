import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VEHICLE_KIND_OPTIONS,
  VEHICLE_STATUSES,
  Vehicle,
} from '@marketplace/entities/vehicle/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** Vehicles in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-vehicle-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, VehicleTitlePipe],
  templateUrl: './vehicle-board.html',
  styleUrl: './vehicle-board.scss',
})
export class VehicleBoard {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    VEHICLE_STATUSES.map((status) => {
      const all = this.vehicles().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.payload ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VEHICLE_KIND_OPTIONS = VEHICLE_KIND_OPTIONS;
}
