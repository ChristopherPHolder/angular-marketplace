import { Component, computed, inject } from '@angular/core';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { budgetShare } from '@marketplace/advertising/budgets/util';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  BudgetLeftOptions,
  readBudgetLeftOptions,
} from '../budget-left-options';

/** How much of its budget the running campaign has used. */
@Component({
  selector: 'advertising-budget-left-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (campaigns.hasValue()) {
      @if (!campaigns.value().items.length) {
        <ds-empty-state
          [heading]="'No campaign is running' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value() ?? 0"
          [target]="options.target"
          reached="used"
          open="left"
        />
      }
    } @else if (campaigns.error()) {
      <core-error-message
        message="We couldn’t load the campaigns"
        (retry)="campaigns.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((campaigns.hasValue() && !campaigns.value().items.length))`,
  },
})
export class BudgetLeftWidget {
  private readonly widget = injectWidget<BudgetLeftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BudgetsStore);
  protected readonly options = readBudgetLeftOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({
    sort: '-startsAt',
    filters: { status: 'running' },
    pageSize: 1,
  }));
  protected readonly value = computed(() => {
    const campaign = this.campaigns.hasValue()
      ? this.campaigns.value()?.items[0]
      : undefined;
    return campaign && budgetShare(campaign);
  });
}
