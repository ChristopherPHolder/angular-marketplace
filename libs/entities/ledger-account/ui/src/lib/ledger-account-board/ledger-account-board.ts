import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** Accounts in the books in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-ledger-account-board',
  imports: [
    LedgerAccountTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-account-board.html',
  styleUrl: './ledger-account-board.scss',
})
export class LedgerAccountBoard {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    LEDGER_ACCOUNT_STATUSES.map((status) => {
      const all = this.ledgerAccounts().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.balance?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.ledgerAccounts().find((one) => one.balance)?.balance?.currency ??
      'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ACCOUNT_KIND_OPTIONS = LEDGER_ACCOUNT_KIND_OPTIONS;
}
