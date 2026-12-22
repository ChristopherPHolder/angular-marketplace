import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  INVOICE_KIND_OPTIONS,
  Invoice,
  invoiceOption,
} from '@marketplace/entities/invoice/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceLabel } from '../invoice-label/invoice-label';
import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-invoice-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    InvoiceLabel,
    InvoiceTitlePipe,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './invoice-row.html',
  styleUrl: './invoice-row.scss',
})
export class InvoiceRow {
  readonly invoice = input.required<Invoice>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    invoiceOption(INVOICE_KIND_OPTIONS, this.invoice().kind),
  );
}
