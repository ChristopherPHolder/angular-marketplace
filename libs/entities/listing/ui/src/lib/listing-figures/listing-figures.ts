import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Listing } from '@marketplace/entities/listing/model';

/** The numbers of all listings together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-listing-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './listing-figures.html',
  styleUrl: './listing-figures.scss',
})
export class ListingFigures {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly price = computed(() =>
    this.figure(
      this.listings().map((one) => one.price?.amount),
      this.listings().find((one) => one.price)?.price?.currency,
    ),
  );
  protected readonly previousPrice = computed(() =>
    this.figure(
      this.listings().map((one) => one.previousPrice?.amount),
      this.listings().find((one) => one.previousPrice)?.previousPrice?.currency,
    ),
  );
  protected readonly quantity = computed(() =>
    this.figure(
      this.listings().map((one) => one.quantity),
      undefined,
    ),
  );
  protected readonly rating = computed(() =>
    this.figure(
      this.listings().map((one) => one.rating),
      undefined,
    ),
  );
  protected readonly reviews = computed(() =>
    this.figure(
      this.listings().map((one) => one.reviews),
      undefined,
    ),
  );
  protected readonly views = computed(() =>
    this.figure(
      this.listings().map((one) => one.views),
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
