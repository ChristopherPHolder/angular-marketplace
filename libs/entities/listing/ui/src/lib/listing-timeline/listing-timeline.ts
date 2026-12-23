import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ListingTitlePipe } from '../listing-title-pipe';

/** Listings in the order of ends, month by month. */
@Component({
  selector: 'entity-listing-timeline',
  imports: [
    DatePipe,
    ListingTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './listing-timeline.html',
  styleUrl: './listing-timeline.scss',
})
export class ListingTimeline {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.listings()
      .filter((one) => one.endsAt)
      .sort((a, b) => (a.endsAt ?? '').localeCompare(b.endsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Listing[]>();
    for (const one of dated) {
      const month = (one.endsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LISTING_PER_OPTIONS = LISTING_PER_OPTIONS;
  protected readonly LISTING_SALE_MODE_OPTIONS = LISTING_SALE_MODE_OPTIONS;
}
