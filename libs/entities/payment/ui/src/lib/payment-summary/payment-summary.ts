import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  Payment,
  paymentOption,
} from '@marketplace/entities/payment/model';

import { PaymentLabel } from '../payment-label/payment-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-payment-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, PaymentLabel, TextPipe],
  templateUrl: './payment-summary.html',
  styleUrl: './payment-summary.scss',
})
export class PaymentSummary {
  readonly payment = input.required<Payment>();

  protected readonly purposeOption = computed(() =>
    paymentOption(PAYMENT_PURPOSE_OPTIONS, this.payment().purpose),
  );
  protected readonly methodOption = computed(() =>
    paymentOption(PAYMENT_METHOD_OPTIONS, this.payment().method),
  );
}
