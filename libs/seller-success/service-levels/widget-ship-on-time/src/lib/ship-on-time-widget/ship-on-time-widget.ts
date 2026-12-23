import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ServiceLevelsStore } from '@marketplace/seller-success/service-levels/data-access';
import {
  ShipOnTimeOptions,
  readShipOnTimeOptions,
} from '../ship-on-time-options';

/** The share of orders that are on their way or arrived. */
@Component({
  selector: 'seller-success-ship-on-time-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (!orders.value().items.length) {
        <ds-empty-state [heading]="'No order yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="shipped"
          open="waiting"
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
export class ShipOnTimeWidget {
  private readonly widget = injectWidget<ShipOnTimeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ServiceLevelsStore);
  protected readonly options = readShipOnTimeOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.orders.hasValue() ? (this.orders.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'shipped')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
