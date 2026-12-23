import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Guide } from '@marketplace/entities/guide/model';

/** The numbers of all guides together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-guide-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './guide-figures.html',
  styleUrl: './guide-figures.scss',
})
export class GuideFigures {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly minutes = computed(() =>
    this.figure(
      this.guides().map((one) => one.minutes),
      undefined,
    ),
  );
  protected readonly views = computed(() =>
    this.figure(
      this.guides().map((one) => one.views),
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
