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
  REPAIR_STATUSES,
  Repair,
  nextRepairStatuses,
} from '@marketplace/entities/repair/model';

import { RepairLabel } from '../repair-label/repair-label';
import { RepairTitlePipe } from '../repair-title-pipe';

/** Tick several repairs to take them out as a table or move them on together. */
@Component({
  selector: 'entity-repair-bulk',
  imports: [NumberPipe, RepairLabel, RepairTitlePipe, TextPipe],
  templateUrl: './repair-bulk.html',
  styleUrl: './repair-bulk.scss',
})
export class RepairBulk {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Repair['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.repairs().filter(({ id }) => this.chosen().has(id));
    return REPAIR_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextRepairStatuses(one).includes(value)),
    );
  });

  protected move(status: Repair['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.repairs().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'estimate',
      'promisedAt',
      'cost',
      'warranty',
      'minutesWorked',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.repairs()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
