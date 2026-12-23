import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';
import {
  BudgetUsedOptions,
  readBudgetUsedOptions,
} from '../budget-used-options';

/** How much of the stock went to people. */
@Component({
  selector: 'rewards-budget-used-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (rewards.hasValue()) {
      @if (!rewards.value().items.length) {
        <ds-empty-state [heading]="'No gifts yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="options.target"
          reached="given"
          open="left"
        />
      }
    } @else if (rewards.error()) {
      <core-error-message
        message="We couldn’t load the rewards"
        (retry)="rewards.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rewards.value().items.length))`,
  },
})
export class BudgetUsedWidget {
  private readonly widget = injectWidget<BudgetUsedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GiftProgramsStore);
  protected readonly options = readBudgetUsedOptions(this.widget.options);
  protected readonly rewards = this.store.rewards(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.rewards.hasValue() ? (this.rewards.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'offered')
      .reduce((total, one) => total + (one.redeemed ?? 0), 0),
  );
}
