import { Component, inject, input } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import { Order } from '@marketplace/entities/order/model';
import { OrderTitlePipe } from '@marketplace/entities/order/ui';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import {
  Advice,
  HistoryProgress,
  OrderPictures,
} from '@marketplace/orders/history/ui';

/** What is in it, how far it is, and what to do next. */
@Component({
  selector: 'orders-latest-order-view',
  imports: [
    Advice,
    Alert,
    HistoryProgress,
    Link,
    MarketLink,
    OrderPictures,
    OrderTitlePipe,
    TextPipe,
  ],
  template: `<div class="head">
      <strong>{{ one() | orderTitle }}</strong>
      <a dsLink [coreMarketLink]="'orders/history/order/' + one().id">{{
        'All about it' | text
      }}</a>
    </div>
    <orders-order-pictures [lines]="one().lines" />
    <orders-history-progress [order]="one()" />
    <orders-advice
      [order]="one()"
      [busy]="confirming.isBusy()"
      (confirmed)="confirm()"
    />
    @if (confirming.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
    }
  `,
})
export class LatestOrderView {
  private readonly store = inject(HistoryStore);

  readonly one = input.required<Order>();

  protected readonly confirming = new Attempt();

  protected confirm(): Promise<boolean> {
    return this.confirming.run(() => this.store.confirm(this.one()));
  }
}
