import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { COMPANY_INDUSTRY_OPTIONS } from '@marketplace/entities/company/model';
import {
  CompanyLabel,
  CompanyTitlePipe,
} from '@marketplace/entities/company/ui';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import { WatchListOptions, readWatchListOptions } from '../watch-list-options';

/** Customers that are on pause. */
@Component({
  selector: 'treasury-watch-list-widget',
  imports: [
    ChoicePipe,
    CompanyLabel,
    CompanyTitlePipe,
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
  templateUrl: './watch-list-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class WatchListWidget {
  private readonly widget = injectWidget<WatchListOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CreditRiskStore);
  protected readonly options = readWatchListOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
  protected readonly industryOptions = COMPANY_INDUSTRY_OPTIONS;
}
