import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_KIND_OPTIONS,
  AUCTION_SALE_STATUSES,
  AuctionSale,
} from '@marketplace/entities/auction-sale/model';

/** How many auctions there are of each kind and what they add up to. */
@Component({
  selector: 'entity-auction-sale-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './auction-sale-breakdown.html',
  styleUrl: './auction-sale-breakdown.scss',
})
export class AuctionSaleBreakdown {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? AUCTION_SALE_STATUSES : AUCTION_SALE_KIND_OPTIONS;
    const all = this.auctionSales();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.auctionSales().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
}
