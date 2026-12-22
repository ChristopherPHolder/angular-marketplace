import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  INVOICE_KIND_OPTIONS,
  INVOICE_STATUSES,
  Invoice,
  invoiceOption,
  invoiceTitle,
} from '@marketplace/entities/invoice/model';

import { InvoiceHighlight } from '../invoice-highlight/invoice-highlight';

/** The top of a page about one invoice. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-invoice-header',
  imports: [Badge, DatePipe, Icon, InvoiceHighlight, MoneyPipe, TextPipe],
  templateUrl: './invoice-header.html',
  styleUrl: './invoice-header.scss',
})
export class InvoiceHeader {
  readonly invoice = input.required<Invoice>();

  protected readonly title = computed(() => invoiceTitle(this.invoice()));
  protected readonly status = computed(() =>
    invoiceOption(INVOICE_STATUSES, this.invoice().status),
  );
  protected readonly kindOption = computed(() =>
    invoiceOption(INVOICE_KIND_OPTIONS, this.invoice().kind),
  );
}
