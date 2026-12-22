import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  PAYMENT_METHOD_OPTIONS,
  Payment,
  paymentOption,
} from '@marketplace/entities/payment/model';

import { PaymentHighlight } from '../payment-highlight/payment-highlight';
import { PaymentLabel } from '../payment-label/payment-label';
import { PaymentTitlePipe } from '../payment-title-pipe';

/** The top of a page about one payment. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-payment-header',
  imports: [
    Badge,
    DatePipe,
    Icon,
    MoneyPipe,
    PaymentHighlight,
    PaymentLabel,
    PaymentTitlePipe,
    TextPipe,
  ],
  templateUrl: './payment-header.html',
  styleUrl: './payment-header.scss',
})
export class PaymentHeader {
  readonly payment = input.required<Payment>();

  protected readonly methodOption = computed(() =>
    paymentOption(PAYMENT_METHOD_OPTIONS, this.payment().method),
  );
}
