import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OverviewStore } from '@marketplace/orders/overview/data-access';
import { WaitingList } from '@marketplace/orders/overview/ui';
import { waitingForYou } from '@marketplace/orders/overview/util';
import {
  WaitingForYouOptions,
  readWaitingForYouOptions,
} from '../waiting-for-you-options';

/** What stands still until the buyer does something: pay, pick up, answer. */
@Component({
  selector: 'orders-waiting-for-you-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
    WaitingList,
  ],
  template: `@if (orders.hasValue()) {
      @if (!tasks().length) {
        <ds-empty-state
          [heading]="'Nothing waits for you' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <orders-waiting-list [tasks]="shown()" />
        @if (tasks().length > shown().length) {
          <a dsLink coreMarketLink="orders/overview">{{
            'See all {count}' | text: { count: tasks().length }
          }}</a>
        }
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && orders.hasValue() && !tasks().length`,
  },
})
export class WaitingForYouWidget {
  private readonly widget = injectWidget<WaitingForYouOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readWaitingForYouOptions(this.widget.options);

  private readonly store = inject(OverviewStore);
  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 50,
  }));
  private readonly claims = this.store.claims(() => ({
    filters: { status: 'waiting-for-buyer' },
  }));
  protected readonly tasks = computed(() =>
    waitingForYou(
      this.orders.hasValue() ? this.orders.value().items : [],
      this.claims.hasValue() ? this.claims.value().items : [],
    ),
  );
  protected readonly shown = computed(() =>
    this.tasks().slice(0, this.options.most),
  );
}
