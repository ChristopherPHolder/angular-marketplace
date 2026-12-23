import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { QUOTE_KIND_OPTIONS } from '@marketplace/entities/quote/model';
import { QuoteLabel, QuoteTitlePipe } from '@marketplace/entities/quote/ui';
import { DealDeskStore } from '@marketplace/quoting/deal-desk/data-access';
import {
  DealsWaitingOptions,
  readDealsWaitingOptions,
} from '../deals-waiting-options';

/** Offers asked for that nobody has answered. */
@Component({
  selector: 'quoting-deals-waiting-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    QuoteLabel,
    QuoteTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './deals-waiting-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class DealsWaitingWidget {
  private readonly widget = injectWidget<DealsWaitingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DealDeskStore);
  protected readonly options = readDealsWaitingOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'requested' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = QUOTE_KIND_OPTIONS;
}
