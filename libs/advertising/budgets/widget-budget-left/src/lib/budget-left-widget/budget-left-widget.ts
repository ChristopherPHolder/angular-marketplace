import { Component, computed, inject } from '@angular/core';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { budgetShare } from '@marketplace/advertising/budgets/util';
import { Goal } from '@marketplace/core/charts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  BudgetLeftOptions,
  readBudgetLeftOptions,
} from '../budget-left-options';

/** How much of its budget the running campaign has used. */
@Component({
  selector: 'advertising-budget-left-widget',
  imports: [Goal, TextPipe, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="campaigns"
      [heading]="label ? '' : options.title"
      [isEmpty]="campaigns.hasValue() && !campaigns.value().items.length"
      empty="No campaign is running"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the campaigns"
      like="bar"
    >
      <ng-template>
        <core-goal
          [label]="options.title | text"
          [value]="value() ?? 0"
          [target]="options.target"
          reached="used"
          open="left"
        />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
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
