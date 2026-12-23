import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VEHICLE_KIND_OPTIONS,
  Vehicle,
} from '@marketplace/entities/vehicle/model';

import { VehicleLabel } from '../vehicle-label/vehicle-label';
import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** One vehicle on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-vehicle-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, VehicleLabel, VehicleTitlePipe],
  templateUrl: './vehicle-print-sheet.html',
  styleUrl: './vehicle-print-sheet.scss',
})
export class VehiclePrintSheet {
  readonly vehicle = input.required<Vehicle>();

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
