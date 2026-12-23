import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { RateCard } from '@marketplace/entities/rate-card/model';

/** The numbers of all rate cards together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-rate-card-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './rate-card-figures.html',
  styleUrl: './rate-card-figures.scss',
})
export class RateCardFigures {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly base = computed(() =>
    this.figure(
      this.rateCards().map((one) => one.base?.amount),
      this.rateCards().find((one) => one.base)?.base?.currency,
    ),
  );
  protected readonly perKilo = computed(() =>
    this.figure(
      this.rateCards().map((one) => one.perKilo?.amount),
      this.rateCards().find((one) => one.perKilo)?.perKilo?.currency,
    ),
  );
  protected readonly leadDays = computed(() =>
    this.figure(
      this.rateCards().map((one) => one.leadDays),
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
