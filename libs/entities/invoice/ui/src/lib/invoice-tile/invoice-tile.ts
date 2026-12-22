import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Invoice } from '@marketplace/entities/invoice/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { InvoiceTitlePipe } from '../invoice-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-invoice-tile',
  imports: [CardLink, Icon, InvoiceTitlePipe, MarketLink, MoneyPipe],
  templateUrl: './invoice-tile.html',
  styleUrl: './invoice-tile.scss',
})
export class InvoiceTile {
  readonly invoice = input.required<Invoice>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
