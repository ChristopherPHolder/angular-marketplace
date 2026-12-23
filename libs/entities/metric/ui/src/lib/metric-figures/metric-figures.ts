import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Metric } from '@marketplace/entities/metric/model';

/** The numbers of all numbers together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-metric-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './metric-figures.html',
  styleUrl: './metric-figures.scss',
})
export class MetricFigures {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly value = computed(() =>
    this.figure(
      this.metrics().map((one) => one.value),
      undefined,
    ),
  );
  protected readonly before = computed(() =>
    this.figure(
      this.metrics().map((one) => one.before),
      undefined,
    ),
  );
  protected readonly target = computed(() =>
    this.figure(
      this.metrics().map((one) => one.target),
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
