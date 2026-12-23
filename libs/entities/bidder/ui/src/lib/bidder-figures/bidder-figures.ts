import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bidder } from '@marketplace/entities/bidder/model';

/** The numbers of all bidders together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-bidder-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bidder-figures.html',
  styleUrl: './bidder-figures.scss',
})
export class BidderFigures {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly limit = computed(() =>
    this.figure(
      this.bidders().map((one) => one.limit?.amount),
      this.bidders().find((one) => one.limit)?.limit?.currency,
    ),
  );
  protected readonly bids = computed(() =>
    this.figure(
      this.bidders().map((one) => one.bids),
      undefined,
    ),
  );
  protected readonly won = computed(() =>
    this.figure(
      this.bidders().map((one) => one.won),
      undefined,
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
