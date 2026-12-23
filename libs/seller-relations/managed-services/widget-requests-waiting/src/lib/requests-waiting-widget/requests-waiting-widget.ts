import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { QUOTE_KIND_OPTIONS } from '@marketplace/entities/quote/model';
import { QuoteLabel, QuoteTitlePipe } from '@marketplace/entities/quote/ui';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import {
  RequestsWaitingOptions,
  readRequestsWaitingOptions,
} from '../requests-waiting-options';

/** Requests for help that have no offer yet. */
@Component({
  selector: 'seller-relations-requests-waiting-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    QuoteLabel,
    QuoteTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './requests-waiting-widget.html',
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
export class RequestsWaitingWidget {
  private readonly widget = injectWidget<RequestsWaitingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ManagedServicesStore);
  protected readonly options = readRequestsWaitingOptions(this.widget.options);
  protected readonly quotes = this.store.quotes(() => ({
    sort: 'createdAt',
    filters: { status: 'requested' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = QUOTE_KIND_OPTIONS;
}
