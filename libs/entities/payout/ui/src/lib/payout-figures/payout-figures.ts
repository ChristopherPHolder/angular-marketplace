import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Payout } from '@marketplace/entities/payout/model';

/** The numbers of all payouts together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-payout-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './payout-figures.html',
  styleUrl: './payout-figures.scss',
})
export class PayoutFigures {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly gross = computed(() =>
    this.figure(
      this.payouts().map((one) => one.gross?.amount),
      this.payouts().find((one) => one.gross)?.gross?.currency,
    ),
  );
  protected readonly fees = computed(() =>
    this.figure(
      this.payouts().map((one) => one.fees?.amount),
      this.payouts().find((one) => one.fees)?.fees?.currency,
    ),
  );
  protected readonly amount = computed(() =>
    this.figure(
      this.payouts().map((one) => one.amount?.amount),
      this.payouts().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly orders = computed(() =>
    this.figure(
      this.payouts().map((one) => one.orders),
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
