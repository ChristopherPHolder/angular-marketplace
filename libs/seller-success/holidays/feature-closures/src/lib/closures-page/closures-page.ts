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
import {
  LISTING_SALE_MODE_OPTIONS,
  LISTING_STATUSES,
} from '@marketplace/entities/listing/model';
import { ListingWays } from '@marketplace/entities/listing/ui';
import { HolidaysStore } from '@marketplace/seller-success/holidays/data-access';
import { ClosuresPageTable } from '../closures-page-table/closures-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: LISTING_STATUSES, isMain: true },
  { name: 'saleMode', label: 'Sold by', options: LISTING_SALE_MODE_OPTIONS },
];

/** Listings affected while you are away. */
@Component({
  selector: 'seller-success-closures-page',
  imports: [
    ClosuresPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    ListingWays,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './closures-page.html',
})
export class ClosuresPage {
  private readonly store = inject(HolidaysStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'saleMode'],
  });
  protected readonly listings = this.store.listings(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Closures',
      description: 'Listings affected while you are away.',
      isPrivate: true,
    }));
  }
}
