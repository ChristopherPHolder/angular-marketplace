import { Component, input, signal } from '@angular/core';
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

/** Everything about one invoice beside a list, in groups that fold. */
@Component({
  selector: 'entity-invoice-detail-panel',
  imports: [DatePipe, InvoiceTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './invoice-detail-panel.html',
  styleUrl: './invoice-detail-panel.scss',
})
export class InvoiceDetailPanel {
  readonly invoice = input.required<Invoice>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly INVOICE_KIND_OPTIONS = INVOICE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.invoice().id);
    this.copied.set(true);
  }
}
