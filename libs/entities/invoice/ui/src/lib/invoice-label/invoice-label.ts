import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  INVOICE_STATUSES,
  Invoice,
  invoiceOption,
} from '@marketplace/entities/invoice/model';

/** Where it stands, in a word and a color: draft, open, overdue, paid, cancelled. */
@Component({
  selector: 'entity-invoice-label',
  imports: [Badge, TextPipe],
  templateUrl: './invoice-label.html',
  styleUrl: './invoice-label.scss',
})
export class InvoiceLabel {
  readonly invoice = input.required<Invoice>();

  protected readonly status = computed(() =>
    invoiceOption(INVOICE_STATUSES, this.invoice().status),
  );
}
