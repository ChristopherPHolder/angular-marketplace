import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BankTransactionRow } from '@marketplace/entities/bank-transaction/ui';
import { TodayStore } from '@marketplace/finance/today/data-access';
import {
  CashPositionOptions,
  readCashPositionOptions,
} from '../cash-position-options';

/** What moved on the bank accounts last. */
@Component({
  selector: 'finance-cash-position-widget',
  imports: [
    BankTransactionRow,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './cash-position-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((bankTransactions.hasValue() && !bankTransactions.value().items.length))`,
  },
})
export class CashPositionWidget {
  private readonly widget = injectWidget<CashPositionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly options = readCashPositionOptions(this.widget.options);
  protected readonly bankTransactions = this.store.bankTransactions(() => ({
    pageSize: this.options.count,
  }));
}
