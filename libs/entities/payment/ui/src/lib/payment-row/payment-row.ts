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
  PAYMENT_METHOD_OPTIONS,
  Payment,
  paymentOption,
} from '@marketplace/entities/payment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PaymentLabel } from '../payment-label/payment-label';
import { PaymentTitlePipe } from '../payment-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-payment-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    PaymentLabel,
    PaymentTitlePipe,
    TextPipe,
  ],
  templateUrl: './payment-row.html',
  styleUrl: './payment-row.scss',
})
export class PaymentRow {
  readonly payment = input.required<Payment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly methodOption = computed(() =>
    paymentOption(PAYMENT_METHOD_OPTIONS, this.payment().method),
  );
}
