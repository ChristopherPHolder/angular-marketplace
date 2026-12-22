import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  INVOICE_STATUSES,
  Invoice,
  invoiceOption,
  invoiceTitle,
} from '@marketplace/entities/invoice/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceHighlight } from '../invoice-highlight/invoice-highlight';

/** Invoice for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-invoice-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    InvoiceHighlight,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './invoice-card.html',
  styleUrl: './invoice-card.scss',
})
export class InvoiceCard {
  readonly invoice = input.required<Invoice>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => invoiceTitle(this.invoice()));
  protected readonly status = computed(() =>
    invoiceOption(INVOICE_STATUSES, this.invoice().status),
  );
}
