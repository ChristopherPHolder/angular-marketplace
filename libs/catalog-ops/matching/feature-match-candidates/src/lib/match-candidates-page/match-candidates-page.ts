import { Component, inject } from '@angular/core';
import { MatchingStore } from '@marketplace/catalog-ops/matching/data-access';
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
import { MatchCandidatesPageTable } from '../match-candidates-page-table/match-candidates-page-table';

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

/** Offers that may match an existing product. */
@Component({
  selector: 'catalog-ops-match-candidates-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    ListingWays,
    LoadingState,
    MatchCandidatesPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './match-candidates-page.html',
})
export class MatchCandidatesPage {
  private readonly store = inject(MatchingStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'saleMode'],
  });
  protected readonly listings = this.store.listings(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Match candidates',
      description: 'Offers that may match an existing product.',
      isPrivate: true,
    }));
  }
}
