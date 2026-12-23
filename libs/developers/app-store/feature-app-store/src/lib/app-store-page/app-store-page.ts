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
import { AppStoreStore } from '@marketplace/developers/app-store/data-access';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  APP_STATUSES,
} from '@marketplace/entities/app/model';
import { AppWays } from '@marketplace/entities/app/ui';
import { AppStorePageTable } from '../app-store-page-table/app-store-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-version', label: 'Version: highest first' },
  { value: '-installs', label: 'Installed by: highest first' },
  { value: '-rating', label: 'Rating: highest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: APP_STATUSES, isMain: true },
  { name: 'category', label: 'Category', options: APP_CATEGORY_OPTIONS },
  { name: 'pricing', label: 'Price', options: APP_PRICING_OPTIONS },
];

/** Apps that save you work, by what they are for. */
@Component({
  selector: 'developers-app-store-page',
  imports: [
    AppStorePageTable,
    AppWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './app-store-page.html',
})
export class AppStorePage {
  private readonly store = inject(AppStoreStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'category', 'pricing'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'App store',
      description: 'Apps that save you work, by what they are for.',
      isPrivate: true,
    }));
  }
}
