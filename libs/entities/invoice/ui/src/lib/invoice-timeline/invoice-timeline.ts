import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INVOICE_KIND_OPTIONS,
  Invoice,
} from '@marketplace/entities/invoice/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** Invoices in the order of due, month by month. */
@Component({
  selector: 'entity-invoice-timeline',
  imports: [
    DatePipe,
    InvoiceTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './invoice-timeline.html',
  styleUrl: './invoice-timeline.scss',
})
export class InvoiceTimeline {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.invoices()
      .filter((one) => one.dueAt)
      .sort((a, b) => (a.dueAt ?? '').localeCompare(b.dueAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Invoice[]>();
    for (const one of dated) {
      const month = (one.dueAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INVOICE_KIND_OPTIONS = INVOICE_KIND_OPTIONS;
}
