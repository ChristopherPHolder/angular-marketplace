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
  BID_STATUSES,
  Bid,
  nextBidStatuses,
} from '@marketplace/entities/bid/model';

import { BidLabel } from '../bid-label/bid-label';
import { BidTitlePipe } from '../bid-title-pipe';

/** Tick several bids to take them out as a table or move them on together. */
@Component({
  selector: 'entity-bid-bulk',
  imports: [BidLabel, BidTitlePipe, NumberPipe, TextPipe],
  templateUrl: './bid-bulk.html',
  styleUrl: './bid-bulk.scss',
})
export class BidBulk {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Bid['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.bids().filter(({ id }) => this.chosen().has(id));
    return BID_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextBidStatuses(one).includes(value)),
    );
  });

  protected move(status: Bid['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.bids().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'amount',
      'placedAt',
      'maximum',
      'automatic',
      'position',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.bids()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
