import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  LISTING_STATUSES,
  Listing,
} from '@marketplace/entities/listing/model';

/** How many listings there are of each kind and what they add up to. */
@Component({
  selector: 'entity-listing-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './listing-breakdown.html',
  styleUrl: './listing-breakdown.scss',
})
export class ListingBreakdown {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'per' | 'saleMode'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? LISTING_STATUSES
        : by === 'per'
          ? LISTING_PER_OPTIONS
          : LISTING_SALE_MODE_OPTIONS;
    const all = this.listings();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.listings().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
