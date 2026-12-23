import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

/** The numbers of all rentals together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-rental-figures',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './rental-figures.html',
  styleUrl: './rental-figures.scss',
})
export class RentalFigures {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.rentals().map((one) => one.price?.amount),
      this.rentals().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly deposit = computed(() =>
    this.figure(
      this.rentals().map((one) => one.deposit?.amount),
      this.rentals().find((one) => one.deposit)?.deposit?.currency,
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
