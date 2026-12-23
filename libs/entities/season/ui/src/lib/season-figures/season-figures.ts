import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

/** The numbers of all season tickets together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-season-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './season-figures.html',
  styleUrl: './season-figures.scss',
})
export class SeasonFigures {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly discount = computed(() =>
    this.figure(
      this.seasons().map((one) => one.discount),
      undefined,
    ),
  );
  protected readonly atMost = computed(() =>
    this.figure(
      this.seasons().map((one) => one.atMost),
      undefined,
    ),
  );
  protected readonly sold = computed(() =>
    this.figure(
      this.seasons().map((one) => one.sold),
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
