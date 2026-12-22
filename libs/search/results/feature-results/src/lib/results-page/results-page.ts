import { Component, computed, inject } from '@angular/core';
import { FilterValues } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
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
import { Listing } from '@marketplace/entities/listing/model';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { ResultsPageCards } from '../results-page-cards/results-page-cards';
import { ResultsPageCounts } from '../results-page-counts/results-page-counts';
import { ResultsPageFilters } from '../results-page-filters/results-page-filters';

const ORDERS: readonly ListOrder[] = [
  { value: '', label: 'Best match' },
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-price', label: 'Most expensive first' },
];

/** Everything that matches your search. */
@Component({
  selector: 'search-results-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    ResultsPageCards,
    ResultsPageCounts,
    ResultsPageFilters,
    Slot,
    TextPipe,
  ],
  providers: [
    provideSearch(() => ({
      path: `markets/${inject(MarketStore).configuration().market}/search`,
    })),
  ],
  templateUrl: './results-page.html',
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
export class ResultsPage {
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
      title: 'Results',
      description: 'Everything that matches your search.',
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
