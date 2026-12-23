import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BusinessRuleRow } from '@marketplace/entities/business-rule/ui';
import { FeesRulesStore } from '@marketplace/rules-engine/fees-rules/data-access';
import {
  AppliedTodayOptions,
  readAppliedTodayOptions,
} from '../applied-today-options';

/** Fee rules that add something at the moment. */
@Component({
  selector: 'rules-engine-applied-today-widget',
  imports: [
    Arrangement,
    BusinessRuleRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './applied-today-widget.html',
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
export class AppliedTodayWidget {
  private readonly widget = injectWidget<AppliedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FeesRulesStore);
  protected readonly options = readAppliedTodayOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: '-matches',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
