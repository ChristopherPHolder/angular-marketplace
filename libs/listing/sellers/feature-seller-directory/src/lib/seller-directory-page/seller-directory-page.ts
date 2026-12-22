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
import { SellerSkeleton } from '@marketplace/entities/seller/ui';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerDirectoryPageCards } from '../seller-directory-page-cards/seller-directory-page-cards';
import { SellerDirectoryPageFilterBar } from '../seller-directory-page-filter-bar/seller-directory-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-rating', label: 'Rating: highest first' },
  { value: 'rating', label: 'Rating: lowest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
  { value: '-sales', label: 'Sales: highest first' },
  { value: '-answersWithin', label: 'Usually answers within: highest first' },
];

/** Everyone who sells here, with the best rated first. */
@Component({
  selector: 'listing-seller-directory-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    SellerDirectoryPageCards,
    SellerDirectoryPageFilterBar,
    SellerSkeleton,
    Slot,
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

  constructor() {
    describePage(() => ({
      title: 'Seller directory',
      description: 'Everyone who sells here, with the best rated first.',
    }));
  }
}
