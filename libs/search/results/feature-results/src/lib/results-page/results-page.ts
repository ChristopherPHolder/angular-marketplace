import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { ResultsStore } from '@marketplace/search/results/data-access';
import { ResultsPageCards } from '../results-page-cards/results-page-cards';
import { ResultsPageFilterBar } from '../results-page-filter-bar/results-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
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
    ResultsPageFilterBar,
    Slot,
  ],
  templateUrl: './results-page.html',
})
export class ResultsPage {
  private readonly store = inject(ResultsStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'saleMode'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Results',
      description: 'Everything that matches your search.',
    }));
  }
}
