import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

/** The numbers of all stock together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-stock-item-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './stock-item-figures.html',
  styleUrl: './stock-item-figures.scss',
})
export class StockItemFigures {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly quantity = computed(() =>
    this.figure(
      this.stockItems().map((one) => one.quantity),
      undefined,
    ),
  );
  protected readonly reserved = computed(() =>
    this.figure(
      this.stockItems().map((one) => one.reserved),
      undefined,
    ),
  );
  protected readonly onOrder = computed(() =>
    this.figure(
      this.stockItems().map((one) => one.onOrder),
      undefined,
    ),
  );
  protected readonly reorderAt = computed(() =>
    this.figure(
      this.stockItems().map((one) => one.reorderAt),
      undefined,
    ),
  );
  protected readonly reorderTo = computed(() =>
    this.figure(
      this.stockItems().map((one) => one.reorderTo),
      undefined,
    ),
  );
  protected readonly unitCost = computed(() =>
    this.figure(
      this.stockItems().map((one) => one.unitCost?.amount),
      this.stockItems().find((one) => one.unitCost)?.unitCost?.currency,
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
