import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Item } from '@marketplace/entities/item/model';

/** The numbers of all items together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-item-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './item-figures.html',
  styleUrl: './item-figures.scss',
})
export class ItemFigures {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.items().map((one) => one.price?.amount),
      this.items().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly weight = computed(() =>
    this.figure(
      this.items().map((one) => one.weight),
      undefined,
    ),
  );
  protected readonly completeness = computed(() =>
    this.figure(
      this.items().map((one) => one.completeness),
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
