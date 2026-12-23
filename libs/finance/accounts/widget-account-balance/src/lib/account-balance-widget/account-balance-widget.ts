import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LedgerAccountCard } from '@marketplace/entities/ledger-account/ui';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';
import {
  AccountBalanceOptions,
  readAccountBalanceOptions,
} from '../account-balance-options';
import { AccountBalanceTable } from '../account-balance-table/account-balance-table';

/** The accounts of the ledger. */
@Component({
  selector: 'finance-account-balance-widget',
  imports: [
    AccountBalanceTable,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LedgerAccountCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './account-balance-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((ledgerAccounts.hasValue() && !ledgerAccounts.value().items.length))`,
  },
})
export class AccountBalanceWidget {
  private readonly widget = injectWidget<AccountBalanceOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountsStore);
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readAccountBalanceOptions(this.widget.options);
  protected readonly ledgerAccounts = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
