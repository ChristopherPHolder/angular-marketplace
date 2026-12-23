import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PAYMENT_STATUSES,
  Payment,
  nextPaymentStatuses,
} from '@marketplace/entities/payment/model';

/** Every status one payment can have, where it is now and what may come next. */
@Component({
  selector: 'entity-payment-flow',
  imports: [TextPipe],
  templateUrl: './payment-flow.html',
  styleUrl: './payment-flow.scss',
})
export class PaymentFlow {
  readonly payment = input.required<Payment>();

  protected readonly looking = linkedSignal(() => this.payment().status);
  protected readonly steps = computed(() => {
    const next = nextPaymentStatuses(this.payment());
    return PAYMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.payment().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPaymentStatuses({
      ...this.payment(),
      status: this.looking(),
    });
    return PAYMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
