import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  Listing,
} from '@marketplace/entities/listing/model';

import { ListingTitlePipe } from '../listing-title-pipe';

/** All listings as one table for paper, with sums below. */
@Component({
  selector: 'entity-listing-list-sheet',
  imports: [DatePipe, ListingTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './listing-list-sheet.html',
  styleUrl: './listing-list-sheet.scss',
})
export class ListingListSheet {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.listings();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      previousPrice: all.reduce(
        (total, one) => total + (one.previousPrice?.amount ?? 0),
        0,
      ),
      quantity: all.reduce((total, one) => total + (one.quantity ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.listings().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LISTING_PER_OPTIONS = LISTING_PER_OPTIONS;
  protected readonly LISTING_SALE_MODE_OPTIONS = LISTING_SALE_MODE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
