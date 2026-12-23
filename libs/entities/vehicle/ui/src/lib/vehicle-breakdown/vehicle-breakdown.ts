import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  VEHICLE_KIND_OPTIONS,
  VEHICLE_STATUSES,
  Vehicle,
} from '@marketplace/entities/vehicle/model';

/** How many vehicles there are of each kind and what they add up to. */
@Component({
  selector: 'entity-vehicle-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './vehicle-breakdown.html',
  styleUrl: './vehicle-breakdown.scss',
})
export class VehicleBreakdown {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? VEHICLE_STATUSES : VEHICLE_KIND_OPTIONS;
    const all = this.vehicles();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.payload ?? 0), 0),
      };
    });
  });
}
