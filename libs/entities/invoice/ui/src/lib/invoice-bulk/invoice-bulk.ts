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
  INVOICE_STATUSES,
  Invoice,
  nextInvoiceStatuses,
} from '@marketplace/entities/invoice/model';

import { InvoiceLabel } from '../invoice-label/invoice-label';
import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** Tick several invoices to take them out as a table or move them on together. */
@Component({
  selector: 'entity-invoice-bulk',
  imports: [InvoiceLabel, InvoiceTitlePipe, NumberPipe, TextPipe],
  templateUrl: './invoice-bulk.html',
  styleUrl: './invoice-bulk.scss',
})
export class InvoiceBulk {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Invoice['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.invoices().filter(({ id }) => this.chosen().has(id));
    return INVOICE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextInvoiceStatuses(one).includes(value)),
    );
  });

  protected move(status: Invoice['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.invoices().map(({ id }) => id)));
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
      'net',
      'dueAt',
      'tax',
      'total',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.invoices()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
