import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VEHICLE_KIND_OPTIONS,
  Vehicle,
} from '@marketplace/entities/vehicle/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** Vehicles in the order of inspection due, month by month. */
@Component({
  selector: 'entity-vehicle-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, VehicleTitlePipe],
  templateUrl: './vehicle-timeline.html',
  styleUrl: './vehicle-timeline.scss',
})
export class VehicleTimeline {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.vehicles()
      .filter((one) => one.inspectionDueAt)
      .sort((a, b) =>
        (a.inspectionDueAt ?? '').localeCompare(b.inspectionDueAt ?? ''),
      );
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Vehicle[]>();
    for (const one of dated) {
      const month = (one.inspectionDueAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VEHICLE_KIND_OPTIONS = VEHICLE_KIND_OPTIONS;
}
