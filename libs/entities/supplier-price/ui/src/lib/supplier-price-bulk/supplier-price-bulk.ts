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
  SUPPLIER_PRICE_STATUSES,
  SupplierPrice,
  nextSupplierPriceStatuses,
} from '@marketplace/entities/supplier-price/model';

import { SupplierPriceLabel } from '../supplier-price-label/supplier-price-label';
import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** Tick several supplier prices to take them out as a table or move them on together. */
@Component({
  selector: 'entity-supplier-price-bulk',
  imports: [NumberPipe, SupplierPriceLabel, SupplierPriceTitlePipe, TextPipe],
  templateUrl: './supplier-price-bulk.html',
  styleUrl: './supplier-price-bulk.scss',
})
export class SupplierPriceBulk {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: SupplierPrice['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.supplierPrices().filter(({ id }) =>
      this.chosen().has(id),
    );
    return SUPPLIER_PRICE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSupplierPriceStatuses(one).includes(value)),
    );
  });

  protected move(status: SupplierPrice['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.supplierPrices().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'price',
      'validUntil',
      'minimumQuantity',
      'deliveryDays',
      'preferred',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.supplierPrices()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
