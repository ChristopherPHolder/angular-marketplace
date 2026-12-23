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
  PRICE_LIST_STATUSES,
  PriceList,
  nextPriceListStatuses,
} from '@marketplace/entities/price-list/model';

import { PriceListLabel } from '../price-list-label/price-list-label';
import { PriceListTitlePipe } from '../price-list-title-pipe';

/** Tick several price lists to take them out as a table or move them on together. */
@Component({
  selector: 'entity-price-list-bulk',
  imports: [NumberPipe, PriceListLabel, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-bulk.html',
  styleUrl: './price-list-bulk.scss',
})
export class PriceListBulk {
  readonly priceLists = input.required<readonly PriceList[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: PriceList['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.priceLists().filter(({ id }) => this.chosen().has(id));
    return PRICE_LIST_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPriceListStatuses(one).includes(value)),
    );
  });

  protected move(status: PriceList['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.priceLists().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'discount',
      'validFrom',
      'validUntil',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.priceLists()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
