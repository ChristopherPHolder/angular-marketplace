import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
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
import { SELLER_KIND_OPTIONS } from '@marketplace/entities/seller/model';
import { SellerCard, SellerWays } from '@marketplace/entities/seller/ui';
import { SellersStore } from '@marketplace/listing/sellers/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: '-rating', label: 'Rating: highest first' },
  { value: 'rating', label: 'Rating: lowest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
  { value: '-sales', label: 'Sales: highest first' },
  { value: '-answersWithin', label: 'Usually answers within: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Kind', options: SELLER_KIND_OPTIONS },
];

/** Everyone who sells here, with the best rated first. */
@Component({
  selector: 'listing-seller-directory-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SellerCard,
    SellerWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-directory-page.html',
})
export class SellerDirectoryPage {
  private readonly store = inject(SellersStore);

  protected readonly address = injectListAddress({
    sort: '-rating',
    filters: ['kind'],
    always: { status: 'active' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Seller directory',
      description: 'Everyone who sells here, with the best rated first.',
    }));
  }
}
