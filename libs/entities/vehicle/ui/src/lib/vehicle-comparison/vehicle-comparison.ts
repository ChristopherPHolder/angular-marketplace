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

/** Up to four vehicles next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-vehicle-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, VehicleTitlePipe],
  templateUrl: './vehicle-comparison.html',
  styleUrl: './vehicle-comparison.scss',
})
export class VehicleComparison {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.vehicles()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.vehicles().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    payload: [...this.compared()].sort(
      (a, b) => (b.payload ?? 0) - (a.payload ?? 0),
    )[0]?.id,
    kilometres: [...this.compared()].sort(
      (a, b) => (b.kilometres ?? 0) - (a.kilometres ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Vehicle): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VEHICLE_KIND_OPTIONS = VEHICLE_KIND_OPTIONS;
}
