import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Training } from '@marketplace/entities/training/model';

/** The numbers of all trainings together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-training-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './training-figures.html',
  styleUrl: './training-figures.scss',
})
export class TrainingFigures {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly hours = computed(() =>
    this.figure(
      this.trainings().map((one) => one.hours),
      undefined,
    ),
  );
  protected readonly validMonths = computed(() =>
    this.figure(
      this.trainings().map((one) => one.validMonths),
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
