import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  INVOICE_KIND_OPTIONS,
  Invoice,
  invoiceOption,
} from '@marketplace/entities/invoice/model';

import { InvoiceLabel } from '../invoice-label/invoice-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-invoice-summary',
  imports: [Badge, DatePipe, InvoiceLabel, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './invoice-summary.html',
  styleUrl: './invoice-summary.scss',
})
export class InvoiceSummary {
  readonly invoice = input.required<Invoice>();

  protected readonly kindOption = computed(() =>
    invoiceOption(INVOICE_KIND_OPTIONS, this.invoice().kind),
  );
}
