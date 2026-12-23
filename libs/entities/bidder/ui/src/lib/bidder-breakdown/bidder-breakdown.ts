import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BIDDER_STATUSES,
  BIDDER_WAY_OPTIONS,
  Bidder,
} from '@marketplace/entities/bidder/model';

/** How many bidders there are of each kind and what they add up to. */
@Component({
  selector: 'entity-bidder-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bidder-breakdown.html',
  styleUrl: './bidder-breakdown.scss',
})
export class BidderBreakdown {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'way'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? BIDDER_STATUSES : BIDDER_WAY_OPTIONS;
    const all = this.bidders();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.limit?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.bidders().find((one) => one.limit)?.limit?.currency ?? 'EUR',
  );
}
