import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BID_STATUSES, Bid } from '@marketplace/entities/bid/model';

/** How many bids there are of each kind and what they add up to. */
@Component({
  selector: 'entity-bid-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bid-breakdown.html',
  styleUrl: './bid-breakdown.scss',
})
export class BidBreakdown {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = BID_STATUSES;
    const all = this.bids();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.bids().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
