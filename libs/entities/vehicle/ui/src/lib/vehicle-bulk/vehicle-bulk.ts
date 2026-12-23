import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  VEHICLE_STATUSES,
  Vehicle,
  nextVehicleStatuses,
} from '@marketplace/entities/vehicle/model';

import { VehicleLabel } from '../vehicle-label/vehicle-label';
import { VehicleTitlePipe } from '../vehicle-title-pipe';

/** Tick several vehicles to take them out as a table or move them on together. */
@Component({
  selector: 'entity-vehicle-bulk',
  imports: [NumberPipe, TextPipe, VehicleLabel, VehicleTitlePipe],
  templateUrl: './vehicle-bulk.html',
  styleUrl: './vehicle-bulk.scss',
})
export class VehicleBulk {
  readonly vehicles = input.required<readonly Vehicle[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Vehicle['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.vehicles().filter(({ id }) => this.chosen().has(id));
    return VEHICLE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextVehicleStatuses(one).includes(value)),
    );
  });

  protected move(status: Vehicle['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.vehicles().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'payload',
      'inspectionDueAt',
      'kilometres',
      'electric',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.vehicles()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
