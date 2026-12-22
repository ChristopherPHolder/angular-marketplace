import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  PAYMENT_STATUSES,
  Payment,
  paymentOption,
  paymentTitle,
} from '@marketplace/entities/payment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PaymentHighlight } from '../payment-highlight/payment-highlight';

/** Payment for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payment-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PaymentHighlight,
    TextPipe,
  ],
  templateUrl: './payment-card.html',
  styleUrl: './payment-card.scss',
})
export class PaymentCard {
  readonly payment = input.required<Payment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => paymentTitle(this.payment()));
  protected readonly status = computed(() =>
    paymentOption(PAYMENT_STATUSES, this.payment().status),
  );
}
