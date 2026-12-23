import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';
import {
  MyRemainingLimitOptions,
  readMyRemainingLimitOptions,
} from '../my-remaining-limit-options';

/** What of the own budget is still free. */
@Component({
  selector: 'organization-my-remaining-limit-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (budgets.hasValue()) {
      @if (!budgets.value().items.length) {
        <ds-empty-state
          [heading]="'You have no limit set' | text"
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
          reached="spent"
          open="left"
        />
      }
    } @else if (budgets.error()) {
      <core-error-message
        message="We couldn’t load the budgets"
        (retry)="budgets.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((budgets.hasValue() && !budgets.value().items.length))`,
  },
})
export class MyRemainingLimitWidget {
  private readonly widget = injectWidget<MyRemainingLimitOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpendingLimitsStore);
  private readonly session = inject(Session);
  protected readonly options = readMyRemainingLimitOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({
    filters: { ownerId: this.session.user()?.id ?? '' },
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.budgets.hasValue() ? (this.budgets.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'active')
      .reduce((total, one) => total + (one.spent?.amount ?? 0), 0),
  );
  protected readonly target = computed(() =>
    this.all().reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
}
