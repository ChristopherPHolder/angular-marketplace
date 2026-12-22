import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PAYMENT_STATUSES,
  Payment,
  paymentOption,
} from '@marketplace/entities/payment/model';

/** Where it stands, in a word and a color: in progress, reserved, paid, partly refunded, refunded, disputed, failed, cancelled. */
@Component({
  selector: 'entity-payment-label',
  imports: [Badge, TextPipe],
  templateUrl: './payment-label.html',
  styleUrl: './payment-label.scss',
})
export class PaymentLabel {
  readonly payment = input.required<Payment>();

  protected readonly status = computed(() =>
    paymentOption(PAYMENT_STATUSES, this.payment().status),
  );
}
