import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Payment, isPaymentRisky } from '@marketplace/entities/payment/model';

/** What people look for in a payment. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-payment-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './payment-highlight.html',
  styleUrl: './payment-highlight.scss',
})
export class PaymentHighlight {
  readonly payment = input.required<Payment>();

  protected readonly isRisky = computed(() => isPaymentRisky(this.payment()));
}
