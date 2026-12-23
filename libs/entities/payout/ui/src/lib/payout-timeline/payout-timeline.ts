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

/** Payouts in the order of arrives, month by month. */
@Component({
  selector: 'entity-payout-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-timeline.html',
  styleUrl: './payout-timeline.scss',
})
export class PayoutTimeline {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.payouts()
      .filter((one) => one.arrivesAt)
      .sort((a, b) => (a.arrivesAt ?? '').localeCompare(b.arrivesAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Payout[]>();
    for (const one of dated) {
      const month = (one.arrivesAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PAYOUT_SPEED_OPTIONS = PAYOUT_SPEED_OPTIONS;
}
