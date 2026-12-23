import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OpenToBuyStore } from '@marketplace/planning/open-to-buy/data-access';
import {
  LeftToSpendOptions,
  readLeftToSpendOptions,
} from '../left-to-spend-options';

/** How many budgets are closed. */
@Component({
  selector: 'planning-left-to-spend-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (budgets.hasValue()) {
      @if (!budgets.value().items.length) {
        <ds-empty-state [heading]="'No budgets are set' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="closed"
          open="active"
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
export class LeftToSpendWidget {
  private readonly widget = injectWidget<LeftToSpendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OpenToBuyStore);
  protected readonly options = readLeftToSpendOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.budgets.hasValue() ? (this.budgets.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'closed')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
