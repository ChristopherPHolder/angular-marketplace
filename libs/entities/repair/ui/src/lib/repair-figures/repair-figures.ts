import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

/** The numbers of all repairs together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-repair-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './repair-figures.html',
  styleUrl: './repair-figures.scss',
})
export class RepairFigures {
  readonly repairs = input.required<readonly Repair[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly estimate = computed(() =>
    this.figure(
      this.repairs().map((one) => one.estimate?.amount),
      this.repairs().find((one) => one.estimate)?.estimate?.currency,
    ),
  );
  protected readonly cost = computed(() =>
    this.figure(
      this.repairs().map((one) => one.cost?.amount),
      this.repairs().find((one) => one.cost)?.cost?.currency,
    ),
  );
  protected readonly minutesWorked = computed(() =>
    this.figure(
      this.repairs().map((one) => one.minutesWorked),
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
      currency: currency ?? 'EUR',
    };
  }
}
