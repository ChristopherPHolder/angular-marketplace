import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Payment } from '@marketplace/entities/payment/model';

/** The numbers of all payments together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-payment-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './payment-figures.html',
  styleUrl: './payment-figures.scss',
})
export class PaymentFigures {
  readonly payments = input.required<readonly Payment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() =>
    this.figure(
      this.payments().map((one) => one.amount?.amount),
      this.payments().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly refunded = computed(() =>
    this.figure(
      this.payments().map((one) => one.refunded?.amount),
      this.payments().find((one) => one.refunded)?.refunded?.currency,
    ),
  );
  protected readonly risk = computed(() =>
    this.figure(
      this.payments().map((one) => one.risk),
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
