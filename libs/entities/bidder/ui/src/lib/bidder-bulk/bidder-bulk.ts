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
  BIDDER_STATUSES,
  Bidder,
  nextBidderStatuses,
} from '@marketplace/entities/bidder/model';

import { BidderLabel } from '../bidder-label/bidder-label';
import { BidderTitlePipe } from '../bidder-title-pipe';

/** Tick several bidders to take them out as a table or move them on together. */
@Component({
  selector: 'entity-bidder-bulk',
  imports: [BidderLabel, BidderTitlePipe, NumberPipe, TextPipe],
  templateUrl: './bidder-bulk.html',
  styleUrl: './bidder-bulk.scss',
})
export class BidderBulk {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Bidder['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.bidders().filter(({ id }) => this.chosen().has(id));
    return BIDDER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextBidderStatuses(one).includes(value)),
    );
  });

  protected move(status: Bidder['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.bidders().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'way',
      'limit',
      'registeredAt',
      'depositPaid',
      'bids',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.bidders()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
