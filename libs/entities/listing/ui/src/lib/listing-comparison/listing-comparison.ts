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

import { ListingPricePipe } from '../listing-price-pipe';
import { ListingTitlePipe } from '../listing-title-pipe';

/** Up to four listings next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-listing-comparison',
  imports: [
    DatePipe,
    ListingPricePipe,
    ListingTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './listing-comparison.html',
  styleUrl: './listing-comparison.scss',
})
export class ListingComparison {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.listings()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.listings().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    previousPrice: [...this.compared()].sort(
      (a, b) => (b.previousPrice?.amount ?? 0) - (a.previousPrice?.amount ?? 0),
    )[0]?.id,
    quantity: [...this.compared()].sort(
      (a, b) => (b.quantity ?? 0) - (a.quantity ?? 0),
    )[0]?.id,
    rating: [...this.compared()].sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    )[0]?.id,
    reviews: [...this.compared()].sort(
      (a, b) => (b.reviews ?? 0) - (a.reviews ?? 0),
    )[0]?.id,
    views: [...this.compared()].sort(
      (a, b) => (b.views ?? 0) - (a.views ?? 0),
    )[0]?.id,
    favorites: [...this.compared()].sort(
      (a, b) => (b.favorites ?? 0) - (a.favorites ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Listing): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LISTING_PER_OPTIONS = LISTING_PER_OPTIONS;
  protected readonly LISTING_SALE_MODE_OPTIONS = LISTING_SALE_MODE_OPTIONS;
}
