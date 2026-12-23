import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { MarketLabel, MarketTitlePipe } from '@marketplace/entities/market/ui';
import {
  RuleOwnersOptions,
  readRuleOwnersOptions,
} from '../rule-owners-options';

/** Which countries have rules to keep. */
@Component({
  selector: 'cross-border-rule-owners-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MarketLabel,
    MarketTitlePipe,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rule-owners-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((markets.hasValue() && !markets.value().items.length))`,
  },
})
export class RuleOwnersWidget {
  private readonly widget = injectWidget<RuleOwnersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LocalRulesStore);
  protected readonly options = readRuleOwnersOptions(this.widget.options);
  protected readonly markets = this.store.markets(() => ({
    sort: 'name',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
