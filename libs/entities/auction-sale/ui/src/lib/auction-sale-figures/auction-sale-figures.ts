import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';

/** The numbers of all auctions together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-auction-sale-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './auction-sale-figures.html',
  styleUrl: './auction-sale-figures.scss',
})
export class AuctionSaleFigures {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly premium = computed(() =>
    this.figure(
      this.auctionSales().map((one) => one.premium),
      undefined,
    ),
  );
  protected readonly lots = computed(() =>
    this.figure(
      this.auctionSales().map((one) => one.lots),
      undefined,
    ),
  );
  protected readonly total = computed(() =>
    this.figure(
      this.auctionSales().map((one) => one.total?.amount),
      this.auctionSales().find((one) => one.total)?.total?.currency,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}
