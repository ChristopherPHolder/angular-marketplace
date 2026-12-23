import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

/** The numbers of all suppliers together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-supplier-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './supplier-figures.html',
  styleUrl: './supplier-figures.scss',
})
export class SupplierFigures {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly minimumOrder = computed(() =>
    this.figure(
      this.suppliers().map((one) => one.minimumOrder?.amount),
      this.suppliers().find((one) => one.minimumOrder)?.minimumOrder?.currency,
    ),
  );
  protected readonly deliveryDays = computed(() =>
    this.figure(
      this.suppliers().map((one) => one.deliveryDays),
      undefined,
    ),
  );
  protected readonly paymentDays = computed(() =>
    this.figure(
      this.suppliers().map((one) => one.paymentDays),
      undefined,
    ),
  );
  protected readonly onTime = computed(() =>
    this.figure(
      this.suppliers().map((one) => one.onTime),
      undefined,
    ),
  );
  protected readonly faulty = computed(() =>
    this.figure(
      this.suppliers().map((one) => one.faulty),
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
