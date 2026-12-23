import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

/** The numbers of all live shows together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-live-show-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './live-show-figures.html',
  styleUrl: './live-show-figures.scss',
})
export class LiveShowFigures {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly minutes = computed(() =>
    this.figure(
      this.liveShows().map((one) => one.minutes),
      undefined,
    ),
  );
  protected readonly viewers = computed(() =>
    this.figure(
      this.liveShows().map((one) => one.viewers),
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
