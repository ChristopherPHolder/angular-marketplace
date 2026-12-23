import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LISTING_SALE_MODE_OPTIONS } from '@marketplace/entities/listing/model';
import {
  ListingCollection,
  ListingWays,
} from '@marketplace/entities/listing/ui';
import { SetsStore } from '@marketplace/product/sets/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'saleMode', label: 'Sold by', options: LISTING_SALE_MODE_OPTIONS },
];

/** What you have of a set, and what is still missing. */
@Component({
  selector: 'product-my-collection-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    ListingCollection,
    ListingWays,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-collection-page.html',
})
export class MyCollectionPage {
  private readonly store = inject(SetsStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['saleMode'],
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'My collection',
      description: 'What you have of a set, and what is still missing.',
    }));
  }
}
