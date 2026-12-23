import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

/** The numbers of all supplier prices together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-supplier-price-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './supplier-price-figures.html',
  styleUrl: './supplier-price-figures.scss',
})
export class SupplierPriceFigures {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.supplierPrices().map((one) => one.price?.amount),
      this.supplierPrices().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly minimumQuantity = computed(() =>
    this.figure(
      this.supplierPrices().map((one) => one.minimumQuantity),
      undefined,
    ),
  );
  protected readonly deliveryDays = computed(() =>
    this.figure(
      this.supplierPrices().map((one) => one.deliveryDays),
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
