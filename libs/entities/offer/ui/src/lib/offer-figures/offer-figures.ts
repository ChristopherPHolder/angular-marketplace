import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

/** The numbers of all offers together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-offer-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './offer-figures.html',
  styleUrl: './offer-figures.scss',
})
export class OfferFigures {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() =>
    this.figure(
      this.offers().map((one) => one.amount?.amount),
      this.offers().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly askingPrice = computed(() =>
    this.figure(
      this.offers().map((one) => one.askingPrice?.amount),
      this.offers().find((one) => one.askingPrice)?.askingPrice?.currency,
    ),
  );
  protected readonly counterAmount = computed(() =>
    this.figure(
      this.offers().map((one) => one.counterAmount?.amount),
      this.offers().find((one) => one.counterAmount)?.counterAmount?.currency,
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
