import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Order } from '@marketplace/entities/order/model';

/** The numbers of all orders together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-order-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './order-figures.html',
  styleUrl: './order-figures.scss',
})
export class OrderFigures {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly subtotal = computed(() =>
    this.figure(
      this.orders().map((one) => one.subtotal?.amount),
      this.orders().find((one) => one.subtotal)?.subtotal?.currency,
    ),
  );
  protected readonly delivery = computed(() =>
    this.figure(
      this.orders().map((one) => one.delivery?.amount),
      this.orders().find((one) => one.delivery)?.delivery?.currency,
    ),
  );
  protected readonly tax = computed(() =>
    this.figure(
      this.orders().map((one) => one.tax?.amount),
      this.orders().find((one) => one.tax)?.tax?.currency,
    ),
  );
  protected readonly total = computed(() =>
    this.figure(
      this.orders().map((one) => one.total?.amount),
      this.orders().find((one) => one.total)?.total?.currency,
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
