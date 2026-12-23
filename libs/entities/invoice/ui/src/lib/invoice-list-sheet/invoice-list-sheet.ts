import { Component, computed, input } from '@angular/core';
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

import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** All invoices as one table for paper, with sums below. */
@Component({
  selector: 'entity-invoice-list-sheet',
  imports: [DatePipe, InvoiceTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './invoice-list-sheet.html',
  styleUrl: './invoice-list-sheet.scss',
})
export class InvoiceListSheet {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.invoices();
    return {
      net: all.reduce((total, one) => total + (one.net?.amount ?? 0), 0),
      tax: all.reduce((total, one) => total + (one.tax?.amount ?? 0), 0),
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.invoices().find((one) => one.net)?.net?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INVOICE_KIND_OPTIONS = INVOICE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
