import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PAYOUT_SPEED_OPTIONS,
  PAYOUT_STATUSES,
  Payout,
} from '@marketplace/entities/payout/model';

/** How many payouts there are of each kind and what they add up to. */
@Component({
  selector: 'entity-payout-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './payout-breakdown.html',
  styleUrl: './payout-breakdown.scss',
})
export class PayoutBreakdown {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'speed'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? PAYOUT_STATUSES : PAYOUT_SPEED_OPTIONS;
    const all = this.payouts();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.gross?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.payouts().find((one) => one.gross)?.gross?.currency ?? 'EUR',
  );
}
