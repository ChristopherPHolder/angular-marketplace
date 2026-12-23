import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

/** The numbers of all covers together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-cover-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './cover-figures.html',
  styleUrl: './cover-figures.scss',
})
export class CoverFigures {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly premium = computed(() =>
    this.figure(
      this.covers().map((one) => one.premium?.amount),
      this.covers().find((one) => one.premium)?.premium?.currency,
    ),
  );
  protected readonly insured = computed(() =>
    this.figure(
      this.covers().map((one) => one.insured?.amount),
      this.covers().find((one) => one.insured)?.insured?.currency,
    ),
  );
  protected readonly excess = computed(() =>
    this.figure(
      this.covers().map((one) => one.excess?.amount),
      this.covers().find((one) => one.excess)?.excess?.currency,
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
