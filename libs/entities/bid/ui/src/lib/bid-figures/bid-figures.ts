import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

/** The numbers of all bids together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-bid-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './bid-figures.html',
  styleUrl: './bid-figures.scss',
})
export class BidFigures {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() =>
    this.figure(
      this.bids().map((one) => one.amount?.amount),
      this.bids().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly maximum = computed(() =>
    this.figure(
      this.bids().map((one) => one.maximum?.amount),
      this.bids().find((one) => one.maximum)?.maximum?.currency,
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
