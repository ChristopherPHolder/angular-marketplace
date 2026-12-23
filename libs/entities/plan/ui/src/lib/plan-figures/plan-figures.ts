import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Plan } from '@marketplace/entities/plan/model';

/** The numbers of all plans together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-plan-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './plan-figures.html',
  styleUrl: './plan-figures.scss',
})
export class PlanFigures {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.plans().map((one) => one.price?.amount),
      this.plans().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly trialDays = computed(() =>
    this.figure(
      this.plans().map((one) => one.trialDays),
      undefined,
    ),
  );
  protected readonly subscribers = computed(() =>
    this.figure(
      this.plans().map((one) => one.subscribers),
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
