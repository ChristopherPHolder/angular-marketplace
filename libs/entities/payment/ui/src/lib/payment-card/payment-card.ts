import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Payment } from '@marketplace/entities/payment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PaymentHighlight } from '../payment-highlight/payment-highlight';
import { PaymentLabel } from '../payment-label/payment-label';
import { PaymentTitlePipe } from '../payment-title-pipe';

/** Payment for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payment-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PaymentHighlight,
    PaymentLabel,
    PaymentTitlePipe,
    TextPipe,
  ],
  templateUrl: './payment-card.html',
  styleUrl: './payment-card.scss',
})
export class PaymentCard {
  readonly payment = input.required<Payment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
