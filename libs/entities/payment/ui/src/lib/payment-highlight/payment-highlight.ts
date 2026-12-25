import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Payment, isPaymentRisky } from '@marketplace/entities/payment/model';

/** What people look for in a payment. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-payment-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './payment-highlight.html',
})
export class PaymentHighlight {
  readonly payment = input.required<Payment>();

  protected readonly isRisky = computed(() => isPaymentRisky(this.payment()));
}
