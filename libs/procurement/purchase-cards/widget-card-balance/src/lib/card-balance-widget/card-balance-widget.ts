import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PurchaseCardsStore } from '@marketplace/procurement/purchase-cards/data-access';
import {
  CardBalanceOptions,
  readCardBalanceOptions,
} from '../card-balance-options';

/** What of the card payments is already through. */
@Component({
  selector: 'procurement-card-balance-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (payments.hasValue()) {
      @if (!payments.value().items.length) {
        <ds-empty-state [heading]="'No card was used' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          unit="money"
          reached="settled"
          open="pending"
        />
      }
    } @else if (payments.error()) {
      <core-error-message
        message="We couldn’t load the payments"
        (retry)="payments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payments.hasValue() && !payments.value().items.length))`,
  },
})
export class CardBalanceWidget {
  private readonly widget = injectWidget<CardBalanceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PurchaseCardsStore);
  protected readonly options = readCardBalanceOptions(this.widget.options);
  protected readonly payments = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.payments.hasValue() ? (this.payments.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'paid')
      .reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
  protected readonly target = computed(() =>
    this.all().reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
}
