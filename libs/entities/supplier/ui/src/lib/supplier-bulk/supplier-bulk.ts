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
  SUPPLIER_STATUSES,
  Supplier,
  nextSupplierStatuses,
} from '@marketplace/entities/supplier/model';

import { SupplierLabel } from '../supplier-label/supplier-label';
import { SupplierTitlePipe } from '../supplier-title-pipe';

/** Tick several suppliers to take them out as a table or move them on together. */
@Component({
  selector: 'entity-supplier-bulk',
  imports: [NumberPipe, SupplierLabel, SupplierTitlePipe, TextPipe],
  templateUrl: './supplier-bulk.html',
  styleUrl: './supplier-bulk.scss',
})
export class SupplierBulk {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Supplier['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.suppliers().filter(({ id }) => this.chosen().has(id));
    return SUPPLIER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSupplierStatuses(one).includes(value)),
    );
  });

  protected move(status: Supplier['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.suppliers().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'minimumOrder',
      'since',
      'deliveryDays',
      'paymentDays',
      'onTime',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.suppliers()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
