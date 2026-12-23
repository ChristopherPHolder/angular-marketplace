import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BUSINESS_RULE_AREA_OPTIONS } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLabel,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { ConfiguratorStore } from '@marketplace/quoting/configurator/data-access';
import {
  BrokenRulesOptions,
  readBrokenRulesOptions,
} from '../broken-rules-options';

/** Configuration rules that are not live. */
@Component({
  selector: 'quoting-broken-rules-widget',
  imports: [
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './broken-rules-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class BrokenRulesWidget {
  private readonly widget = injectWidget<BrokenRulesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConfiguratorStore);
  protected readonly options = readBrokenRulesOptions(this.widget.options);
  protected readonly businessRules = this.store.businessRules(() => ({
    sort: 'priority',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
  protected readonly areaOptions = BUSINESS_RULE_AREA_OPTIONS;
}
