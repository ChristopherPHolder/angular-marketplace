import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Invoice } from '@marketplace/entities/invoice/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceHighlight } from '../invoice-highlight/invoice-highlight';
import { InvoiceLabel } from '../invoice-label/invoice-label';
import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** Invoice for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-invoice-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    InvoiceHighlight,
    InvoiceLabel,
    InvoiceTitlePipe,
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
}
