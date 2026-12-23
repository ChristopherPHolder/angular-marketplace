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
  CONSIGNMENT_STATUSES,
  Consignment,
  nextConsignmentStatuses,
} from '@marketplace/entities/consignment/model';

import { ConsignmentLabel } from '../consignment-label/consignment-label';
import { ConsignmentTitlePipe } from '../consignment-title-pipe';

/** Tick several consignments to take them out as a table or move them on together. */
@Component({
  selector: 'entity-consignment-bulk',
  imports: [ConsignmentLabel, ConsignmentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './consignment-bulk.html',
  styleUrl: './consignment-bulk.scss',
})
export class ConsignmentBulk {
  readonly consignments = input.required<readonly Consignment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Consignment['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.consignments().filter(({ id }) =>
      this.chosen().has(id),
    );
    return CONSIGNMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextConsignmentStatuses(one).includes(value)),
    );
  });

  protected move(status: Consignment['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.consignments().map(({ id }) => id)));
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
      'receivedAt',
      'reserve',
      'commission',
      'pieces',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.consignments()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
