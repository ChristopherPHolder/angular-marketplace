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
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CategorySkeleton } from '@marketplace/entities/category/ui';
import { CategoryIndexPageCards } from '../category-index-page-cards/category-index-page-cards';
import { CategoryIndexPageFilterBar } from '../category-index-page-filter-bar/category-index-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];

/** All categories, from the broadest to the most particular. */
@Component({
  selector: 'discovery-category-index-page',
  imports: [
    CategoryIndexPageCards,
    CategoryIndexPageFilterBar,
    CategorySkeleton,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './category-index-page.html',
})
export class CategoryIndexPage {
  private readonly store = inject(CategoriesStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Category index',
      description: 'All categories, from the broadest to the most particular.',
    }));
  }
}
