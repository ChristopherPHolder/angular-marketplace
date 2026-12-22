import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Payment, paymentTitle } from '@marketplace/entities/payment/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-payment-label',
  imports: [Icon, MarketLink],
  templateUrl: './payment-label.html',
  styleUrl: './payment-label.scss',
})
export class PaymentLabel {
  readonly payment = input.required<Payment>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => paymentTitle(this.payment()));
}
