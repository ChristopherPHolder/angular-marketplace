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
import { HistoryStore } from '@marketplace/listing/history/data-access';
import { ListingHistoryPageCards } from '../listing-history-page-cards/listing-history-page-cards';
import { ListingHistoryPageFilterBar } from '../listing-history-page-filter-bar/listing-history-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];

/** Earlier listings like this one, and what they went for. */
@Component({
  selector: 'listing-listing-history-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingHistoryPageCards,
    ListingHistoryPageFilterBar,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './listing-history-page.html',
})
export class ListingHistoryPage {
  private readonly store = inject(HistoryStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['saleMode'],
    always: { status: 'sold' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Listing history',
      description: 'Earlier listings like this one, and what they went for.',
    }));
  }
}
