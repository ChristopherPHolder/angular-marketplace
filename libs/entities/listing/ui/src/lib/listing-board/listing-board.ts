import { Component, computed, input } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ListingTitlePipe } from '../listing-title-pipe';

/** Listings in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-listing-board',
  imports: [ListingTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './listing-board.html',
  styleUrl: './listing-board.scss',
})
export class ListingBoard {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    LISTING_STATUSES.map((status) => {
      const all = this.listings().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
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
}
