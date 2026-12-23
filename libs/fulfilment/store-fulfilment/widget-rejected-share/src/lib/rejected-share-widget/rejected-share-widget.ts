import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreFulfilmentStore } from '@marketplace/fulfilment/store-fulfilment/data-access';
import {
  RejectedShareOptions,
  readRejectedShareOptions,
} from '../rejected-share-options';

/** How many orders a store could not take. */
@Component({
  selector: 'fulfilment-rejected-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (!orders.value().items.length) {
        <ds-empty-state [heading]="'No orders yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="turned down"
          open="accepted"
        />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
export class RejectedShareWidget {
  private readonly widget = injectWidget<RejectedShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StoreFulfilmentStore);
  protected readonly options = readRejectedShareOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.orders.hasValue() ? (this.orders.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'cancelled')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
