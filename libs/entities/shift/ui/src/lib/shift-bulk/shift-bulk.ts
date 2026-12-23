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
  SHIFT_STATUSES,
  Shift,
  nextShiftStatuses,
} from '@marketplace/entities/shift/model';

import { ShiftLabel } from '../shift-label/shift-label';
import { ShiftTitlePipe } from '../shift-title-pipe';

/** Tick several shifts to take them out as a table or move them on together. */
@Component({
  selector: 'entity-shift-bulk',
  imports: [NumberPipe, ShiftLabel, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-bulk.html',
  styleUrl: './shift-bulk.scss',
})
export class ShiftBulk {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Shift['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.shifts().filter(({ id }) => this.chosen().has(id));
    return SHIFT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextShiftStatuses(one).includes(value)),
    );
  });

  protected move(status: Shift['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.shifts().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'team',
      'breakMinutes',
      'startsAt',
      'endsAt',
      'work',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.shifts()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
