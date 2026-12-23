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
  AUCTION_SALE_STATUSES,
  AuctionSale,
  nextAuctionSaleStatuses,
} from '@marketplace/entities/auction-sale/model';

import { AuctionSaleLabel } from '../auction-sale-label/auction-sale-label';
import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Tick several auctions to take them out as a table or move them on together. */
@Component({
  selector: 'entity-auction-sale-bulk',
  imports: [AuctionSaleLabel, AuctionSaleTitlePipe, NumberPipe, TextPipe],
  templateUrl: './auction-sale-bulk.html',
  styleUrl: './auction-sale-bulk.scss',
})
export class AuctionSaleBulk {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: AuctionSale['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.auctionSales().filter(({ id }) =>
      this.chosen().has(id),
    );
    return AUCTION_SALE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextAuctionSaleStatuses(one).includes(value)),
    );
  });

  protected move(status: AuctionSale['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.auctionSales().map(({ id }) => id)));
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
      'total',
      'startsAt',
      'endsAt',
      'premium',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.auctionSales()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
