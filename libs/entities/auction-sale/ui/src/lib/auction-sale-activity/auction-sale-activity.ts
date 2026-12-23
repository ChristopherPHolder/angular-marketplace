import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** What happened to one auction and what is still ahead, from its dates. */
@Component({
  selector: 'entity-auction-sale-activity',
  imports: [AuctionSaleTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './auction-sale-activity.html',
  styleUrl: './auction-sale-activity.scss',
})
export class AuctionSaleActivity {
  readonly auctionSale = input.required<AuctionSale>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.auctionSale().startsAt },
      { label: 'Ends', at: this.auctionSale().endsAt },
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
