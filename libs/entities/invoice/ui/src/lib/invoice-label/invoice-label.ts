import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Invoice, invoiceTitle } from '@marketplace/entities/invoice/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-invoice-label',
  imports: [Icon, MarketLink],
  templateUrl: './invoice-label.html',
  styleUrl: './invoice-label.scss',
})
export class InvoiceLabel {
  readonly invoice = input.required<Invoice>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => invoiceTitle(this.invoice()));
}
