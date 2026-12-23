import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import { Link } from '@marketplace/design-system/link';
import {
  ORDER_STATUSES,
  Order,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { OrderTitlePipe } from '@marketplace/entities/order/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<OrderStatus, string>>> = {
  paid: 'Agree with the seller on a day.',
  preparing: 'The seller gets it ready, with its papers.',
  ready: 'Bring your ID, and go through the list together before you sign.',
  delivered: 'It is yours. Keep the papers in a safe place.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'orders-handover-status-view',
  imports: [Link, MarketLink, Moments, OrderTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | orderTitle }}</strong>
      <a
        dsLink
        coreMarketLink="orders/handover"
        [marketLinkParams]="{ orderId: one().id }"
        >{{ 'What to check' | text }}</a
      >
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
export class HandoverStatusView {
  readonly one = input.required<Order>();

  protected readonly statuses = ORDER_STATUSES;
  protected readonly way: readonly OrderStatus[] = [
    'paid',
    'preparing',
    'ready',
    'delivered',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Ordered', at: this.one().placedAt },
  ]);
}
