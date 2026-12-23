import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidTitlePipe } from '../bid-title-pipe';

/** Bids in the order of placed, month by month. */
@Component({
  selector: 'entity-bid-timeline',
  imports: [
    BidTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bid-timeline.html',
  styleUrl: './bid-timeline.scss',
})
export class BidTimeline {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.bids()
      .filter((one) => one.placedAt)
      .sort((a, b) => (a.placedAt ?? '').localeCompare(b.placedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Bid[]>();
    for (const one of dated) {
      const month = (one.placedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
