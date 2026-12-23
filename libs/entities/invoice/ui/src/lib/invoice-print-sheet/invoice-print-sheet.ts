import { Component, input } from '@angular/core';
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

import { InvoiceLabel } from '../invoice-label/invoice-label';
import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** One invoice on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-invoice-print-sheet',
  imports: [
    DatePipe,
    InvoiceLabel,
    InvoiceTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './invoice-print-sheet.html',
  styleUrl: './invoice-print-sheet.scss',
})
export class InvoicePrintSheet {
  readonly invoice = input.required<Invoice>();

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
