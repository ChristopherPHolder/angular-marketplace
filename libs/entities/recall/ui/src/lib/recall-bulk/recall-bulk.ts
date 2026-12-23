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
  RECALL_STATUSES,
  Recall,
  nextRecallStatuses,
} from '@marketplace/entities/recall/model';

import { RecallLabel } from '../recall-label/recall-label';
import { RecallTitlePipe } from '../recall-title-pipe';

/** Tick several recalls to take them out as a table or move them on together. */
@Component({
  selector: 'entity-recall-bulk',
  imports: [NumberPipe, RecallLabel, RecallTitlePipe, TextPipe],
  templateUrl: './recall-bulk.html',
  styleUrl: './recall-bulk.scss',
})
export class RecallBulk {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Recall['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.recalls().filter(({ id }) => this.chosen().has(id));
    return RECALL_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextRecallStatuses(one).includes(value)),
    );
  });

  protected move(status: Recall['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.recalls().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'risk',
      'remedy',
      'sold',
      'startedAt',
      'returned',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.recalls()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
