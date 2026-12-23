import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountLabel,
  LedgerAccountTitlePipe,
} from '@marketplace/entities/ledger-account/ui';
import { AccountBalanceOptions } from '../account-balance-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'finance-account-balance-table',
  imports: [
    ChoicePipe,
    LedgerAccountLabel,
    LedgerAccountTitlePipe,
    Link,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './account-balance-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class AccountBalanceTable {
  readonly options = input.required<AccountBalanceOptions>();
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();

  protected readonly kindOptions = LEDGER_ACCOUNT_KIND_OPTIONS;
}
