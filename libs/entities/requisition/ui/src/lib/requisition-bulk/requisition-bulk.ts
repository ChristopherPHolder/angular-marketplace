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
  REQUISITION_STATUSES,
  Requisition,
  nextRequisitionStatuses,
} from '@marketplace/entities/requisition/model';

import { RequisitionLabel } from '../requisition-label/requisition-label';
import { RequisitionTitlePipe } from '../requisition-title-pipe';

/** Tick several requisitions to take them out as a table or move them on together. */
@Component({
  selector: 'entity-requisition-bulk',
  imports: [NumberPipe, RequisitionLabel, RequisitionTitlePipe, TextPipe],
  templateUrl: './requisition-bulk.html',
  styleUrl: './requisition-bulk.scss',
})
export class RequisitionBulk {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Requisition['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.requisitions().filter(({ id }) =>
      this.chosen().has(id),
    );
    return REQUISITION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextRequisitionStatuses(one).includes(value)),
    );
  });

  protected move(status: Requisition['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.requisitions().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'unitPrice',
      'neededBy',
      'quantity',
      'total',
      'createdAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.requisitions()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
