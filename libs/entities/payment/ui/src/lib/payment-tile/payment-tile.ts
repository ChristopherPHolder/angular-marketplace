import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Payment } from '@marketplace/entities/payment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PaymentTitlePipe } from '../payment-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-payment-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, PaymentTitlePipe],
  templateUrl: './payment-tile.html',
  styleUrl: './payment-tile.scss',
})
export class PaymentTile {
  readonly payment = input.required<Payment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
