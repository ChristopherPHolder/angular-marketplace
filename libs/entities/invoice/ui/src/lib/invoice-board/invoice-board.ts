import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  INVOICE_KIND_OPTIONS,
  INVOICE_STATUSES,
  Invoice,
} from '@marketplace/entities/invoice/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** Invoices in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-invoice-board',
  imports: [
    DatePipe,
    InvoiceTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './invoice-board.html',
  styleUrl: './invoice-board.scss',
})
export class InvoiceBoard {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    INVOICE_STATUSES.map((status) => {
      const all = this.invoices().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.net?.amount ?? 0), 0),
      };
    }),
  );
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
}
