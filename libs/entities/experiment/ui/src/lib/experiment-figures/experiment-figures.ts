import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

/** The numbers of all experiments together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-experiment-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './experiment-figures.html',
  styleUrl: './experiment-figures.scss',
})
export class ExperimentFigures {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly share = computed(() =>
    this.figure(
      this.experiments().map((one) => one.share),
      undefined,
    ),
  );
  protected readonly lift = computed(() =>
    this.figure(
      this.experiments().map((one) => one.lift),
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
