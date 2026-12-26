import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ORDER_STATUSES } from '@marketplace/entities/order/model';
import { PictureCard } from '@marketplace/entities/listing/ui';
import { HistoryStore } from '@marketplace/orders/history/data-access';
import {
  LatestOrderOptions,
  readLatestOrderOptions,
} from '../latest-order-options';
import { LatestOrderSkeleton } from '../latest-order-skeleton/latest-order-skeleton';
import { LatestOrderView } from '../latest-order-view/latest-order-view';

/** Somebody’s newest order, and how far it is. */
@Component({
  selector: 'orders-latest-order-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LatestOrderSkeleton,
    LatestOrderView,
    PictureCard,
    TextPipe,
  ],
  template: `@if (isCard) {
      <entity-picture-card
        of="order"
        linkLabel="All about it"
        [lead]="options.title"
        [heading]="status()"
        [pictures]="pictures()"
        [link]="path()"
      />
    } @else if (orders.hasValue()) {
      @if (!orders.value().items.length) {
        <ds-empty-state
          [heading]="'You haven’t ordered anything yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <orders-latest-order-view [one]="orders.value().items[0]" />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
      />
    } @else {
      <orders-latest-order-skeleton />
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class LatestOrderWidget {
  private readonly widget = injectWidget<LatestOrderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HistoryStore);
  protected readonly options = readLatestOrderOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    pageSize: 1,
  }));

  protected readonly isCard = this.widget.design === 'picture-card';
  private readonly order = computed(() =>
    this.orders.hasValue() ? this.orders.value().items[0] : undefined,
  );
  protected readonly path = computed(
    () => `orders/history/order/${this.order()?.id}`,
  );
  protected readonly status = computed(
    () =>
      ORDER_STATUSES.find(({ value }) => value === this.order()?.status)
        ?.label ?? '',
  );
  protected readonly pictures = computed(() =>
    (this.order()?.lines ?? []).map(({ listingId, listingName, picture }) => ({
      id: listingId,
      label: listingName,
      path: this.path(),
      picture,
    })),
  );
}
