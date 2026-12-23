import { Component, computed, input } from '@angular/core';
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

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** All auctions as one table for paper, with sums below. */
@Component({
  selector: 'entity-auction-sale-list-sheet',
  imports: [AuctionSaleTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './auction-sale-list-sheet.html',
  styleUrl: './auction-sale-list-sheet.scss',
})
export class AuctionSaleListSheet {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.auctionSales();
    return {
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
      lots: all.reduce((total, one) => total + (one.lots ?? 0), 0),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
