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
import { WantedStore } from '@marketplace/search/wanted/data-access';
import { WantedAdsPageCards } from '../wanted-ads-page-cards/wanted-ads-page-cards';
import { WantedAdsPageFilterBar } from '../wanted-ads-page-filter-bar/wanted-ads-page-filter-bar';

const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: 'publishedAt', label: 'Oldest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'Available: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];

/** People looking for something. Maybe you have it in the attic. */
@Component({
  selector: 'search-wanted-ads-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    Slot,
    WantedAdsPageCards,
    WantedAdsPageFilterBar,
  ],
  templateUrl: './wanted-ads-page.html',
})
export class WantedAdsPage {
  private readonly store = inject(WantedStore);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status'],
    always: { saleMode: 'contact' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Wanted ads',
      description:
        'People looking for something. Maybe you have it in the attic.',
    }));
  }
}
