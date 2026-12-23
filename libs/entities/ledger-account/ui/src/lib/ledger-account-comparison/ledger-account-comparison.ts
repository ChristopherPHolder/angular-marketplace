import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** Up to four accounts in the books next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-ledger-account-comparison',
  imports: [
    LedgerAccountTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-account-comparison.html',
  styleUrl: './ledger-account-comparison.scss',
})
export class LedgerAccountComparison {
  readonly ledgerAccounts = input.required<readonly LedgerAccount[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.ledgerAccounts()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.ledgerAccounts().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    balance: [...this.compared()].sort(
      (a, b) => (b.balance?.amount ?? 0) - (a.balance?.amount ?? 0),
    )[0]?.id,
    entries: [...this.compared()].sort(
      (a, b) => (b.entries ?? 0) - (a.entries ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof LedgerAccount): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ACCOUNT_KIND_OPTIONS = LEDGER_ACCOUNT_KIND_OPTIONS;
}
