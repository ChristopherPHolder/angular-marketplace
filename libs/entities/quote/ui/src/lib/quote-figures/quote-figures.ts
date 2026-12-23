import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Quote } from '@marketplace/entities/quote/model';

/** The numbers of all quotes together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-quote-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './quote-figures.html',
  styleUrl: './quote-figures.scss',
})
export class QuoteFigures {
  readonly quotes = input.required<readonly Quote[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly total = computed(() =>
    this.figure(
      this.quotes().map((one) => one.total?.amount),
      this.quotes().find((one) => one.total)?.total?.currency,
    ),
  );
  protected readonly monthly = computed(() =>
    this.figure(
      this.quotes().map((one) => one.monthly?.amount),
      this.quotes().find((one) => one.monthly)?.monthly?.currency,
    ),
  );
  protected readonly interest = computed(() =>
    this.figure(
      this.quotes().map((one) => one.interest),
      undefined,
    ),
  );
  protected readonly months = computed(() =>
    this.figure(
      this.quotes().map((one) => one.months),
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
