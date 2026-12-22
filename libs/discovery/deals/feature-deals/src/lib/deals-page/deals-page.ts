import { Component, computed } from '@angular/core';
import { FilterValues } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  CardGrid,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSearch,
} from '@marketplace/core/search/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { DealsPageCounts } from '../deals-page-counts/deals-page-counts';
import { DealsPageFilters } from '../deals-page-filters/deals-page-filters';

const ORDERS: readonly ListOrder[] = [
  { value: '', label: 'Best match' },
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-price', label: 'Most expensive first' },
];

/** Prices that really dropped, checked against the last thirty days. */
@Component({
  selector: 'discovery-deals-page',
  imports: [
    CardGrid,
    DealsPageCounts,
    DealsPageFilters,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingMinimalCard,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  providers: [provideSearch({ always: { previousPrice: { min: 0 } } })],
  templateUrl: './deals-page.html',
})
export class DealsPage {
  protected readonly search = injectSearch<Listing>();
  protected readonly orders = ORDERS;
  protected readonly filters = computed(() => this.search.query().filters);
  protected readonly isNarrowed = computed(
    () =>
      Boolean(this.search.query().text) ||
      Object.keys(this.filters()).length > 0,
  );

  constructor() {
    describePage(() => ({
      title: 'Deals',
      description:
        'Prices that really dropped, checked against the last thirty days.',
    }));
  }

  protected show(filters: FilterValues): void {
    void this.search.filter(filters);
  }

  protected async clear(): Promise<void> {
    await this.search.search('');
    this.show({});
  }
}
