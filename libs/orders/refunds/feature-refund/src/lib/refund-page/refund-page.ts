import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderStatus } from '@marketplace/entities/order/model';
import { RefundsStore } from '@marketplace/orders/refunds/data-access';
import { moneyBack } from '@marketplace/orders/refunds/util';
import { RefundShare } from '../refund-share/refund-share';
import { RefundSteps } from '../refund-steps/refund-steps';

/** What the state of the order says about why money came back. */
const REASONS: Readonly<Partial<Record<OrderStatus, string>>> = {
  cancelled: 'The order was cancelled before it left.',
  returned: 'You sent it back, and the seller has it.',
};

/** One refund: how much, why, and when it should be there. */
@Component({
  selector: 'orders-refund-page',
  imports: [
    DatePipe,
    EmptyState,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RefundShare,
    RefundSteps,
    Slot,
    TextPipe,
  ],
  templateUrl: './refund-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    section + section {
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class RefundPage {
  private readonly store = inject(RefundsStore);

  protected readonly id = injectRouteId();
  protected readonly payment = this.store.one(this.id);
  private readonly paid = computed(() =>
    this.payment.hasValue() ? this.payment.value() : undefined,
  );
  protected readonly hasMoney = computed(() => {
    const paid = this.paid();
    return paid !== undefined && moneyBack(paid).amount > 0;
  });
  protected readonly order = this.store.order(() => this.paid()?.orderId);
  protected readonly why = computed(() => {
    const status = this.order.hasValue()
      ? this.order.value().status
      : undefined;
    return (
      (status && REASONS[status]) ??
      'You and the seller agreed on it, or we decided so.'
    );
  });

  constructor() {
    describePage(() => ({ title: 'Refund', isPrivate: true }));
  }
}
