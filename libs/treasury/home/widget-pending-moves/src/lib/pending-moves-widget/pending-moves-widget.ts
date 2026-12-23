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
import { BANK_TRANSACTION_METHOD_OPTIONS } from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionLabel,
  BankTransactionTitlePipe,
} from '@marketplace/entities/bank-transaction/ui';
import { HomeStore } from '@marketplace/treasury/home/data-access';
import {
  PendingMovesOptions,
  readPendingMovesOptions,
} from '../pending-moves-options';

/** Bookings not yet matched. */
@Component({
  selector: 'treasury-pending-moves-widget',
  imports: [
    BankTransactionLabel,
    BankTransactionTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './pending-moves-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bankTransactions.hasValue() && !bankTransactions.value().items.length))`,
  },
})
export class PendingMovesWidget {
  private readonly widget = injectWidget<PendingMovesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readPendingMovesOptions(this.widget.options);
  protected readonly bankTransactions = this.store.list(() => ({
    sort: '-bookedAt',
    filters: { status: 'new' },
    pageSize: this.options.count,
  }));
  protected readonly methodOptions = BANK_TRANSACTION_METHOD_OPTIONS;
}
