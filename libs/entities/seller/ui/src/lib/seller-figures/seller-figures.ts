import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Seller } from '@marketplace/entities/seller/model';

/** The numbers of all sellers together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-seller-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './seller-figures.html',
  styleUrl: './seller-figures.scss',
})
export class SellerFigures {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly rating = computed(() =>
    this.figure(
      this.sellers().map((one) => one.rating),
      undefined,
    ),
  );
  protected readonly reviews = computed(() =>
    this.figure(
      this.sellers().map((one) => one.reviews),
      undefined,
    ),
  );
  protected readonly sales = computed(() =>
    this.figure(
      this.sellers().map((one) => one.sales),
      undefined,
    ),
  );
  protected readonly answersWithin = computed(() =>
    this.figure(
      this.sellers().map((one) => one.answersWithin),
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
