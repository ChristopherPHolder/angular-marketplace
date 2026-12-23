import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Segment } from '@marketplace/entities/segment/model';

/** The numbers of all segments together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-segment-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './segment-figures.html',
  styleUrl: './segment-figures.scss',
})
export class SegmentFigures {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly size = computed(() =>
    this.figure(
      this.segments().map((one) => one.size),
      undefined,
    ),
  );
  protected readonly sizeBefore = computed(() =>
    this.figure(
      this.segments().map((one) => one.sizeBefore),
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
