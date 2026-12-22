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
import { DealsStore } from '@marketplace/discovery/deals/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { DealsPageCards } from '../deals-page-cards/deals-page-cards';
import { DealsPageFilterBar } from '../deals-page-filter-bar/deals-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];

/** Prices that really dropped, checked against the last thirty days. */
@Component({
  selector: 'discovery-deals-page',
  imports: [
    DealsPageCards,
    DealsPageFilterBar,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './deals-page.html',
})
export class DealsPage {
  private readonly store = inject(DealsStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'saleMode'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Deals',
      description:
        'Prices that really dropped, checked against the last thirty days.',
    }));
  }
}
