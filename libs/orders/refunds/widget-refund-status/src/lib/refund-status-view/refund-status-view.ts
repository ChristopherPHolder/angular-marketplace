import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  PAYMENT_STATUSES,
  Payment,
  PaymentStatus,
} from '@marketplace/entities/payment/model';
import { PaymentTitlePipe } from '@marketplace/entities/payment/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<PaymentStatus, string>>> = {
  refunded: 'We sent it. Banks take up to three days to show it.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'orders-refund-status-view',
  imports: [Link, MarketLink, Moments, PaymentTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | paymentTitle }}</strong>
      <a dsLink [coreMarketLink]="'orders/refunds/refund/' + one().id">{{
        'See the refund' | text
      }}</a>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class RefundStatusView {
  readonly one = input.required<Payment>();

  protected readonly statuses = PAYMENT_STATUSES;
  protected readonly way: readonly PaymentStatus[] = [
    'paid',
    'partly-refunded',
    'refunded',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Paid', at: this.one().createdAt },
  ]);
}
