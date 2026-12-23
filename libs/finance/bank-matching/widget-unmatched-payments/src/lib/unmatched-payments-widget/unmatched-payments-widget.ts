import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BankTransactionRow } from '@marketplace/entities/bank-transaction/ui';
import { BankMatchingStore } from '@marketplace/finance/bank-matching/data-access';
import {
  UnmatchedPaymentsOptions,
  readUnmatchedPaymentsOptions,
} from '../unmatched-payments-options';

/** Money that waits to be matched with a bill. */
@Component({
  selector: 'finance-unmatched-payments-widget',
  imports: [
    Arrangement,
    BankTransactionRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unmatched-payments-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((bankTransactions.hasValue() && !bankTransactions.value().items.length))`,
  },
})
export class UnmatchedPaymentsWidget {
  private readonly widget = injectWidget<UnmatchedPaymentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BankMatchingStore);
  protected readonly options = readUnmatchedPaymentsOptions(
    this.widget.options,
  );
  protected readonly bankTransactions = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
