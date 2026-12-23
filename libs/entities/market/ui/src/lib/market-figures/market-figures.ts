import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

/** The numbers of all markets together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-market-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './market-figures.html',
  styleUrl: './market-figures.scss',
})
export class MarketFigures {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly listings = computed(() =>
    this.figure(
      this.markets().map((one) => one.listings),
      undefined,
    ),
  );
  protected readonly version = computed(() =>
    this.figure(
      this.markets().map((one) => one.version),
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
      currency,
    };
  }
}
