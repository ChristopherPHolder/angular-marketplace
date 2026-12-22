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
import { CategorySkeleton } from '@marketplace/entities/category/ui';
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { AllFiltersPageCards } from '../all-filters-page-cards/all-filters-page-cards';
import { AllFiltersPageFilterBar } from '../all-filters-page-filter-bar/all-filters-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];

/** Everything you can narrow a search down by. */
@Component({
  selector: 'search-all-filters-page',
  imports: [
    AllFiltersPageCards,
    AllFiltersPageFilterBar,
    CategorySkeleton,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './all-filters-page.html',
})
export class AllFiltersPage {
  private readonly store = inject(FiltersStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'All filters',
      description: 'Everything you can narrow a search down by.',
    }));
  }
}
