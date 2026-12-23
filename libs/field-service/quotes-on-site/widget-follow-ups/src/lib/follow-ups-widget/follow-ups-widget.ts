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
import { QuotesOnSiteStore } from '@marketplace/field-service/quotes-on-site/data-access';
import { FollowUpsOptions, readFollowUpsOptions } from '../follow-ups-options';

/** Offers that have not been answered. */
@Component({
  selector: 'field-service-follow-ups-widget',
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
  templateUrl: './follow-ups-widget.html',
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
export class FollowUpsWidget {
  private readonly widget = injectWidget<FollowUpsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuotesOnSiteStore);
  protected readonly options = readFollowUpsOptions(this.widget.options);
  protected readonly quotes = this.store.list(() => ({
    sort: 'validUntil',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = QUOTE_KIND_OPTIONS;
}
