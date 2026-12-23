import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanRow } from '@marketplace/entities/plan/ui';
import { PreventiveStore } from '@marketplace/facilities/preventive/data-access';
import { OverdueOptions, readOverdueOptions } from '../overdue-options';

/** Service plans still in draft. */
@Component({
  selector: 'facilities-overdue-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PlanRow,
    TextPipe,
  ],
  templateUrl: './overdue-widget.html',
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
export class OverdueWidget {
  private readonly widget = injectWidget<OverdueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreventiveStore);
  protected readonly options = readOverdueOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
