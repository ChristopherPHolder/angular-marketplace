import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import {
  StaleReviewsOptions,
  readStaleReviewsOptions,
} from '../stale-reviews-options';

/** Rules that have been in testing for long. */
@Component({
  selector: 'rules-engine-stale-reviews-widget',
  imports: [
    Arrangement,
    BusinessRuleRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './stale-reviews-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class StaleReviewsWidget {
  private readonly widget = injectWidget<StaleReviewsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleApprovalsStore);
  protected readonly options = readStaleReviewsOptions(this.widget.options);
  protected readonly businessRules = this.store.businessRules(() => ({
    sort: 'validFrom',
    filters: { status: 'testing' },
    pageSize: this.options.count,
  }));
}
