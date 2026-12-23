import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VEHICLE_KIND_OPTIONS,
  Vehicle,
} from '@marketplace/entities/vehicle/model';

import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** All vehicles as one table for paper, with sums below. */
@Component({
  selector: 'entity-vehicle-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, VehicleTitlePipe],
  templateUrl: './vehicle-list-sheet.html',
  styleUrl: './vehicle-list-sheet.scss',
})
export class VehicleListSheet {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.vehicles();
    return {
      payload: all.reduce((total, one) => total + (one.payload ?? 0), 0),
      kilometres: all.reduce((total, one) => total + (one.kilometres ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VEHICLE_KIND_OPTIONS = VEHICLE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
