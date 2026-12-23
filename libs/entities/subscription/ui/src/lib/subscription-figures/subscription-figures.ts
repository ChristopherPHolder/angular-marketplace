import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Subscription } from '@marketplace/entities/subscription/model';

/** The numbers of all subscriptions together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-subscription-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './subscription-figures.html',
  styleUrl: './subscription-figures.scss',
})
export class SubscriptionFigures {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.subscriptions().map((one) => one.price?.amount),
      this.subscriptions().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly quantity = computed(() =>
    this.figure(
      this.subscriptions().map((one) => one.quantity),
      undefined,
    ),
  );
  protected readonly payments = computed(() =>
    this.figure(
      this.subscriptions().map((one) => one.payments),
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
