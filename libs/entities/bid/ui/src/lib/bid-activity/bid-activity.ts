import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

import { BidTitlePipe } from '../bid-title-pipe';

/** What happened to one bid and what is still ahead, from its dates. */
@Component({
  selector: 'entity-bid-activity',
  imports: [BidTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './bid-activity.html',
  styleUrl: './bid-activity.scss',
})
export class BidActivity {
  readonly bid = input.required<Bid>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Placed', at: this.bid().placedAt },
      { label: 'Auction ends', at: this.bid().endsAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
