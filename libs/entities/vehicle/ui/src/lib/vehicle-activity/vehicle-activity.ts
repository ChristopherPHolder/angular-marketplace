import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Vehicle } from '@marketplace/entities/vehicle/model';

import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** What happened to one vehicle and what is still ahead, from its dates. */
@Component({
  selector: 'entity-vehicle-activity',
  imports: [DatePipe, NumberPipe, TextPipe, VehicleTitlePipe],
  templateUrl: './vehicle-activity.html',
  styleUrl: './vehicle-activity.scss',
})
export class VehicleActivity {
  readonly vehicle = input.required<Vehicle>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Inspection due', at: this.vehicle().inspectionDueAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
