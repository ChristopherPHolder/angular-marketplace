import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INVOICE_KIND_OPTIONS,
  INVOICE_STATUSES,
  Invoice,
} from '@marketplace/entities/invoice/model';

/** How many invoices there are of each kind and what they add up to. */
@Component({
  selector: 'entity-invoice-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './invoice-breakdown.html',
  styleUrl: './invoice-breakdown.scss',
})
export class InvoiceBreakdown {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? INVOICE_STATUSES : INVOICE_KIND_OPTIONS;
    const all = this.invoices();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.net?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.invoices().find((one) => one.net)?.net?.currency ?? 'EUR',
  );
}
