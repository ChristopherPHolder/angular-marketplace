import { Component, inject } from '@angular/core';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { MarketLabel, MarketTitlePipe } from '@marketplace/entities/market/ui';
import {
  NextRefreshOptions,
  readNextRefreshOptions,
} from '../next-refresh-options';

/** Where each currency is used. */
@Component({
  selector: 'contract-pricing-next-refresh-widget',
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
  templateUrl: './next-refresh-widget.html',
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
export class NextRefreshWidget {
  private readonly widget = injectWidget<NextRefreshOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CurrenciesStore);
  protected readonly options = readNextRefreshOptions(this.widget.options);
  protected readonly markets = this.store.markets(() => ({
    sort: 'name',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
