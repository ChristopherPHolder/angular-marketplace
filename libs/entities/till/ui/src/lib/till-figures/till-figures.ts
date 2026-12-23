import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

/** The numbers of all tills together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-till-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './till-figures.html',
  styleUrl: './till-figures.scss',
})
export class TillFigures {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly float = computed(() =>
    this.figure(
      this.tills().map((one) => one.float?.amount),
      this.tills().find((one) => one.float)?.float?.currency,
    ),
  );
  protected readonly expected = computed(() =>
    this.figure(
      this.tills().map((one) => one.expected?.amount),
      this.tills().find((one) => one.expected)?.expected?.currency,
    ),
  );
  protected readonly counted = computed(() =>
    this.figure(
      this.tills().map((one) => one.counted?.amount),
      this.tills().find((one) => one.counted)?.counted?.currency,
    ),
  );
  protected readonly sales = computed(() =>
    this.figure(
      this.tills().map((one) => one.sales),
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
