import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';

import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** All accounts in the books as one table for paper, with sums below. */
@Component({
  selector: 'entity-ledger-account-list-sheet',
  imports: [LedgerAccountTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-account-list-sheet.html',
  styleUrl: './ledger-account-list-sheet.scss',
})
export class LedgerAccountListSheet {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.ledgerAccounts();
    return {
      balance: all.reduce(
        (total, one) => total + (one.balance?.amount ?? 0),
        0,
      ),
      entries: all.reduce((total, one) => total + (one.entries ?? 0), 0),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
