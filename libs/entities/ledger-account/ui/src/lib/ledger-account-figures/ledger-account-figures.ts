import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LedgerAccount } from '@marketplace/entities/ledger-account/model';

/** The numbers of all accounts in the books together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-ledger-account-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-account-figures.html',
  styleUrl: './ledger-account-figures.scss',
})
export class LedgerAccountFigures {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly balance = computed(() =>
    this.figure(
      this.ledgerAccounts().map((one) => one.balance?.amount),
      this.ledgerAccounts().find((one) => one.balance)?.balance?.currency,
    ),
  );
  protected readonly entries = computed(() =>
    this.figure(
      this.ledgerAccounts().map((one) => one.entries),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}
