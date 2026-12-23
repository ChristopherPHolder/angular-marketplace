import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

/** The numbers of all lots together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-lot-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './lot-figures.html',
  styleUrl: './lot-figures.scss',
})
export class LotFigures {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly number = computed(() =>
    this.figure(
      this.lots().map((one) => one.number),
      undefined,
    ),
  );
  protected readonly estimate = computed(() =>
    this.figure(
      this.lots().map((one) => one.estimate?.amount),
      this.lots().find((one) => one.estimate)?.estimate?.currency,
    ),
  );
  protected readonly startingPrice = computed(() =>
    this.figure(
      this.lots().map((one) => one.startingPrice?.amount),
      this.lots().find((one) => one.startingPrice)?.startingPrice?.currency,
    ),
  );
  protected readonly reserve = computed(() =>
    this.figure(
      this.lots().map((one) => one.reserve?.amount),
      this.lots().find((one) => one.reserve)?.reserve?.currency,
    ),
  );
  protected readonly highest = computed(() =>
    this.figure(
      this.lots().map((one) => one.highest?.amount),
      this.lots().find((one) => one.highest)?.highest?.currency,
    ),
  );
  protected readonly bids = computed(() =>
    this.figure(
      this.lots().map((one) => one.bids),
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
