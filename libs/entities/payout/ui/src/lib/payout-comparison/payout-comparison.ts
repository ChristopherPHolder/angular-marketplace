import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PAYOUT_SPEED_OPTIONS,
  Payout,
} from '@marketplace/entities/payout/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PayoutTitlePipe } from '../payout-title-pipe';

/** Up to four payouts next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-payout-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-comparison.html',
  styleUrl: './payout-comparison.scss',
})
export class PayoutComparison {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.payouts()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.payouts().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    gross: [...this.compared()].sort(
      (a, b) => (b.gross?.amount ?? 0) - (a.gross?.amount ?? 0),
    )[0]?.id,
    fees: [...this.compared()].sort(
      (a, b) => (b.fees?.amount ?? 0) - (a.fees?.amount ?? 0),
    )[0]?.id,
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    orders: [...this.compared()].sort(
      (a, b) => (b.orders ?? 0) - (a.orders ?? 0),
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

  protected differs(field: keyof Payout): boolean {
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
  protected readonly PAYOUT_SPEED_OPTIONS = PAYOUT_SPEED_OPTIONS;
}
