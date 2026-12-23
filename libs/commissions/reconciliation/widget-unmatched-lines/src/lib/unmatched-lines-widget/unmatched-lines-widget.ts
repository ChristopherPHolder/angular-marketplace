import { Component, inject } from '@angular/core';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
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
import {
  UnmatchedLinesOptions,
  readUnmatchedLinesOptions,
} from '../unmatched-lines-options';

/** Bank lines that no payment explains. */
@Component({
  selector: 'commissions-unmatched-lines-widget',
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
  templateUrl: './unmatched-lines-widget.html',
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
export class UnmatchedLinesWidget {
  private readonly widget = injectWidget<UnmatchedLinesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReconciliationStore);
  protected readonly options = readUnmatchedLinesOptions(this.widget.options);
  protected readonly bankTransactions = this.store.list(() => ({
    sort: '-bookedAt',
    filters: { status: 'new' },
    pageSize: this.options.count,
  }));
  protected readonly methodOptions = BANK_TRANSACTION_METHOD_OPTIONS;
}
