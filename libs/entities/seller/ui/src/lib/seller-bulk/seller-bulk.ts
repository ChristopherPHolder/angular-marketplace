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
  SELLER_STATUSES,
  Seller,
  nextSellerStatuses,
} from '@marketplace/entities/seller/model';

import { SellerLabel } from '../seller-label/seller-label';
import { SellerTitlePipe } from '../seller-title-pipe';

/** Tick several sellers to take them out as a table or move them on together. */
@Component({
  selector: 'entity-seller-bulk',
  imports: [NumberPipe, SellerLabel, SellerTitlePipe, TextPipe],
  templateUrl: './seller-bulk.html',
  styleUrl: './seller-bulk.scss',
})
export class SellerBulk {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Seller['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.sellers().filter(({ id }) => this.chosen().has(id));
    return SELLER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSellerStatuses(one).includes(value)),
    );
  });

  protected move(status: Seller['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.sellers().map(({ id }) => id)));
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
      'reviews',
      'joinedAt',
      'rating',
      'sales',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.sellers()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
