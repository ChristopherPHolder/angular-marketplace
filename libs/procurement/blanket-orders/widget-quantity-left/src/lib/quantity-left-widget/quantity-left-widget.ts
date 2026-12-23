import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BlanketOrdersStore } from '@marketplace/procurement/blanket-orders/data-access';
import {
  QuantityLeftOptions,
  readQuantityLeftOptions,
} from '../quantity-left-options';

/** How much of the agreed value was already used up. */
@Component({
  selector: 'procurement-quantity-left-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (contracts.hasValue()) {
      @if (!contracts.value().items.length) {
        <ds-empty-state
          [heading]="'There is no blanket order' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          unit="money"
          reached="called off"
          open="left to call"
        />
      }
    } @else if (contracts.error()) {
      <core-error-message
        message="We couldn’t load the contracts"
        (retry)="contracts.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((contracts.hasValue() && !contracts.value().items.length))`,
  },
})
export class QuantityLeftWidget {
  private readonly widget = injectWidget<QuantityLeftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BlanketOrdersStore);
  protected readonly options = readQuantityLeftOptions(this.widget.options);
  protected readonly contracts = this.store.contracts(() => ({
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.contracts.hasValue() ? (this.contracts.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'signed')
      .reduce((total, one) => total + (one.value?.amount ?? 0), 0),
  );
  protected readonly target = computed(() =>
    this.all().reduce((total, one) => total + (one.value?.amount ?? 0), 0),
  );
}
