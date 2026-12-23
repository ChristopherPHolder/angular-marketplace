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
  MARKET_STATUSES,
  Market,
  nextMarketStatuses,
} from '@marketplace/entities/market/model';

import { MarketLabel } from '../market-label/market-label';
import { MarketTitlePipe } from '../market-title-pipe';

/** Tick several markets to take them out as a table or move them on together. */
@Component({
  selector: 'entity-market-bulk',
  imports: [MarketLabel, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-bulk.html',
  styleUrl: './market-bulk.scss',
})
export class MarketBulk {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Market['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.markets().filter(({ id }) => this.chosen().has(id));
    return MARKET_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextMarketStatuses(one).includes(value)),
    );
  });

  protected move(status: Market['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.markets().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'listings',
      'publishedAt',
      'version',
      'name',
      'address',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.markets()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
