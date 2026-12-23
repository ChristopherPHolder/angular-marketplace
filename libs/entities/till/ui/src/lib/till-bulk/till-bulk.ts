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
  TILL_STATUSES,
  Till,
  nextTillStatuses,
} from '@marketplace/entities/till/model';

import { TillLabel } from '../till-label/till-label';
import { TillTitlePipe } from '../till-title-pipe';

/** Tick several tills to take them out as a table or move them on together. */
@Component({
  selector: 'entity-till-bulk',
  imports: [NumberPipe, TextPipe, TillLabel, TillTitlePipe],
  templateUrl: './till-bulk.html',
  styleUrl: './till-bulk.scss',
})
export class TillBulk {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Till['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.tills().filter(({ id }) => this.chosen().has(id));
    return TILL_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextTillStatuses(one).includes(value)),
    );
  });

  protected move(status: Till['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.tills().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'float',
      'openedAt',
      'expected',
      'counted',
      'sales',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.tills()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
