import { Component, input, signal } from '@angular/core';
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

/** Everything about one vehicle beside a list, in groups that fold. */
@Component({
  selector: 'entity-vehicle-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, VehicleTitlePipe],
  templateUrl: './vehicle-detail-panel.html',
  styleUrl: './vehicle-detail-panel.scss',
})
export class VehicleDetailPanel {
  readonly vehicle = input.required<Vehicle>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VEHICLE_KIND_OPTIONS = VEHICLE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.vehicle().id);
    this.copied.set(true);
  }
}
