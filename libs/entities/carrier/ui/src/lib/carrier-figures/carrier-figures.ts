import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

/** The numbers of all carriers together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-carrier-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './carrier-figures.html',
  styleUrl: './carrier-figures.scss',
})
export class CarrierFigures {
  readonly carriers = input.required<readonly Carrier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly maxWeight = computed(() =>
    this.figure(
      this.carriers().map((one) => one.maxWeight),
      undefined,
    ),
  );
  protected readonly onTime = computed(() =>
    this.figure(
      this.carriers().map((one) => one.onTime),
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
