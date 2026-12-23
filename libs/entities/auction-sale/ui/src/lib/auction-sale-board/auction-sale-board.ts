import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_KIND_OPTIONS,
  AUCTION_SALE_STATUSES,
  AuctionSale,
} from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Auctions in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-auction-sale-board',
  imports: [
    AuctionSaleTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './auction-sale-board.html',
  styleUrl: './auction-sale-board.scss',
})
export class AuctionSaleBoard {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    AUCTION_SALE_STATUSES.map((status) => {
      const all = this.auctionSales().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.auctionSales().find((one) => one.total)?.total?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly AUCTION_SALE_KIND_OPTIONS = AUCTION_SALE_KIND_OPTIONS;
}
