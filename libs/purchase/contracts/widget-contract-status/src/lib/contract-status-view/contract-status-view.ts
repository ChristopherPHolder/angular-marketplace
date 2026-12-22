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
  placed: 'The seller has signed. Read it, and put your name below.',
  paid: 'Both of you have signed. Each has a copy in their e-mail.',
  delivered: 'Both sides kept their word. It stays here for ten years.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'purchase-contract-status-view',
  imports: [Link, MarketLink, Moments, OrderTitlePipe, StatusWay, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | orderTitle }}</strong>
      <a dsLink [coreMarketLink]="'purchase/contracts/' + one().id">{{
        'Read the contract' | text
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
export class ContractStatusView {
  readonly one = input.required<Order>();

  protected readonly statuses = ORDER_STATUSES;
  protected readonly way: readonly OrderStatus[] = [
    'placed',
    'paid',
    'delivered',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Ordered', at: this.one().placedAt },
  ]);
}
