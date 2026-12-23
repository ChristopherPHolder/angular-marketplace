import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

/** The numbers of all reviews together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-review-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './review-figures.html',
  styleUrl: './review-figures.scss',
})
export class ReviewFigures {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly rating = computed(() =>
    this.figure(
      this.reviews().map((one) => one.rating),
      undefined,
    ),
  );
  protected readonly helpful = computed(() =>
    this.figure(
      this.reviews().map((one) => one.helpful),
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
