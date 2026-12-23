import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_KIND_OPTIONS,
  AuctionSale,
} from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Auctions in the order of starts, month by month. */
@Component({
  selector: 'entity-auction-sale-timeline',
  imports: [
    AuctionSaleTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './auction-sale-timeline.html',
  styleUrl: './auction-sale-timeline.scss',
})
export class AuctionSaleTimeline {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.auctionSales()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, AuctionSale[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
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
  protected readonly AUCTION_SALE_KIND_OPTIONS = AUCTION_SALE_KIND_OPTIONS;
}
