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
  QUOTE_STATUSES,
  Quote,
  nextQuoteStatuses,
} from '@marketplace/entities/quote/model';

import { QuoteLabel } from '../quote-label/quote-label';
import { QuoteTitlePipe } from '../quote-title-pipe';

/** Tick several quotes to take them out as a table or move them on together. */
@Component({
  selector: 'entity-quote-bulk',
  imports: [NumberPipe, QuoteLabel, QuoteTitlePipe, TextPipe],
  templateUrl: './quote-bulk.html',
  styleUrl: './quote-bulk.scss',
})
export class QuoteBulk {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Quote['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.quotes().filter(({ id }) => this.chosen().has(id));
    return QUOTE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextQuoteStatuses(one).includes(value)),
    );
  });

  protected move(status: Quote['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.quotes().map(({ id }) => id)));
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
      'validUntil',
      'monthly',
      'interest',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.quotes()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
