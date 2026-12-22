import { Component, computed, inject } from '@angular/core';
import { FilterValues } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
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
import { Listing } from '@marketplace/entities/listing/model';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { DealsPageCards } from '../deals-page-cards/deals-page-cards';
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
    DealsPageCards,
    DealsPageCounts,
    DealsPageFilters,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  providers: [
    provideSearch(() => ({
      path: `markets/${inject(MarketStore).configuration().market}/search`,
      always: { previousPrice: { min: 0 } },
    })),
  ],
  templateUrl: './deals-page.html',
  styles: `
    .search {
      display: grid;
      gap: calc(var(--space) * 6);
      container-type: inline-size;
    }
    .found {
      min-inline-size: 0;
    }
    @media (width >= 60rem) {
      .search {
        grid-template-columns: 17rem minmax(0, 1fr);
        align-items: start;
      }
    }
  `,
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
