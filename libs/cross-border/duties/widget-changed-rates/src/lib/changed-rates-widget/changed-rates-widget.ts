import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DutiesStore } from '@marketplace/cross-border/duties/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BUSINESS_RULE_AREA_OPTIONS } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLabel,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import {
  ChangedRatesOptions,
  readChangedRatesOptions,
} from '../changed-rates-options';

/** Rates that start or were changed lately. */
@Component({
  selector: 'cross-border-changed-rates-widget',
  imports: [
    BusinessRuleLabel,
    BusinessRuleTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './changed-rates-widget.html',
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
export class ChangedRatesWidget {
  private readonly widget = injectWidget<ChangedRatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DutiesStore);
  protected readonly options = readChangedRatesOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({
    sort: '-validFrom',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly areaOptions = BUSINESS_RULE_AREA_OPTIONS;
}
