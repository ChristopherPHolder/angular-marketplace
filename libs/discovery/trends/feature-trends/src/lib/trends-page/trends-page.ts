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
import { TrendsStore } from '@marketplace/discovery/trends/data-access';
import { CategorySkeleton } from '@marketplace/entities/category/ui';
import { TrendsPageCards } from '../trends-page-cards/trends-page-cards';
import { TrendsPageFilterBar } from '../trends-page-filter-bar/trends-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];

/** The categories that grew the most this week. */
@Component({
  selector: 'discovery-trends-page',
  imports: [
    CategorySkeleton,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    Slot,
    TrendsPageCards,
    TrendsPageFilterBar,
  ],
  templateUrl: './trends-page.html',
})
export class TrendsPage {
  private readonly store = inject(TrendsStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Trends',
      description: 'The categories that grew the most this week.',
    }));
  }
}
