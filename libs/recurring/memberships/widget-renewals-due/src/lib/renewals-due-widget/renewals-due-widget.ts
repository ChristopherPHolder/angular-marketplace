import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanRow } from '@marketplace/entities/plan/ui';
import { MembershipsStore } from '@marketplace/recurring/memberships/data-access';
import {
  RenewalsDueOptions,
  readRenewalsDueOptions,
} from '../renewals-due-options';

/** Offered plans and what they cost. */
@Component({
  selector: 'recurring-renewals-due-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PlanRow,
    TextPipe,
  ],
  templateUrl: './renewals-due-widget.html',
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
export class RenewalsDueWidget {
  private readonly widget = injectWidget<RenewalsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MembershipsStore);
  protected readonly options = readRenewalsDueOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
