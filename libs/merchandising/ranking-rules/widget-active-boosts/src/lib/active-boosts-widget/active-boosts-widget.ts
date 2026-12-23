import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { RankingRulesStore } from '@marketplace/merchandising/ranking-rules/data-access';
import {
  ActiveBoostsOptions,
  readActiveBoostsOptions,
} from '../active-boosts-options';

/** Rules that move things up right now. */
@Component({
  selector: 'merchandising-active-boosts-widget',
  imports: [
    Arrangement,
    BusinessRuleRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './active-boosts-widget.html',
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
export class ActiveBoostsWidget {
  private readonly widget = injectWidget<ActiveBoostsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RankingRulesStore);
  protected readonly options = readActiveBoostsOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: 'priority',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
