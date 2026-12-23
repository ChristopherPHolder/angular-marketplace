import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Promotion } from '@marketplace/entities/promotion/model';

/** The numbers of all promotions together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-promotion-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './promotion-figures.html',
  styleUrl: './promotion-figures.scss',
})
export class PromotionFigures {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly percentage = computed(() =>
    this.figure(
      this.promotions().map((one) => one.percentage),
      undefined,
    ),
  );
  protected readonly amount = computed(() =>
    this.figure(
      this.promotions().map((one) => one.amount?.amount),
      this.promotions().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly minimum = computed(() =>
    this.figure(
      this.promotions().map((one) => one.minimum?.amount),
      this.promotions().find((one) => one.minimum)?.minimum?.currency,
    ),
  );
  protected readonly used = computed(() =>
    this.figure(
      this.promotions().map((one) => one.used),
      undefined,
    ),
  );
  protected readonly limit = computed(() =>
    this.figure(
      this.promotions().map((one) => one.limit),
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
