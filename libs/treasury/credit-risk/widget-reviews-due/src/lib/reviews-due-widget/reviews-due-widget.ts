import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import {
  ReviewsDueOptions,
  readReviewsDueOptions,
} from '../reviews-due-options';

/** New customers not yet looked at. */
@Component({
  selector: 'treasury-reviews-due-widget',
  imports: [
    Arrangement,
    CompanyRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './reviews-due-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class ReviewsDueWidget {
  private readonly widget = injectWidget<ReviewsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CreditRiskStore);
  protected readonly options = readReviewsDueOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'prospect' },
    pageSize: this.options.count,
  }));
}
