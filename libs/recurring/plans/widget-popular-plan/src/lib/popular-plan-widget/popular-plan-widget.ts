import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanCard } from '@marketplace/entities/plan/ui';
import { PlansStore } from '@marketplace/recurring/plans/data-access';
import {
  PopularPlanOptions,
  readPopularPlanOptions,
} from '../popular-plan-options';

/** The plans with the most subscribers. */
@Component({
  selector: 'recurring-popular-plan-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PlanCard,
    TextPipe,
  ],
  templateUrl: './popular-plan-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class PopularPlanWidget {
  private readonly widget = injectWidget<PopularPlanOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlansStore);
  protected readonly options = readPopularPlanOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: '-subscribers',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
