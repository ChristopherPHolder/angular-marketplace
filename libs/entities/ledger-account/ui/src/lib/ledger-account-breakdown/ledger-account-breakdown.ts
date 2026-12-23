import { Component, computed, input, signal } from '@angular/core';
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

/** How many accounts in the books there are of each kind and what they add up to. */
@Component({
  selector: 'entity-ledger-account-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-account-breakdown.html',
  styleUrl: './ledger-account-breakdown.scss',
})
export class LedgerAccountBreakdown {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? LEDGER_ACCOUNT_STATUSES : LEDGER_ACCOUNT_KIND_OPTIONS;
    const all = this.ledgerAccounts();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.balance?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.ledgerAccounts().find((one) => one.balance)?.balance?.currency ??
      'EUR',
  );
}
