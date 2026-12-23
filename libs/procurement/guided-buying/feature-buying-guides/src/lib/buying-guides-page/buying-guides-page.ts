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
  CATALOG_LANGUAGE_OPTIONS,
  CATALOG_STATUSES,
} from '@marketplace/entities/catalog/model';
import { CatalogWays } from '@marketplace/entities/catalog/ui';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';
import { BuyingGuidesPageTable } from '../buying-guides-page-table/buying-guides-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATALOG_STATUSES, isMain: true },
  { name: 'language', label: 'Language', options: CATALOG_LANGUAGE_OPTIONS },
];

/** Where to buy the usual things, and what to avoid. */
@Component({
  selector: 'procurement-buying-guides-page',
  imports: [
    BuyingGuidesPageTable,
    CatalogWays,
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
  templateUrl: './buying-guides-page.html',
})
export class BuyingGuidesPage {
  private readonly store = inject(GuidedBuyingStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'language'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Buying guides',
      description: 'Where to buy the usual things, and what to avoid.',
      isPrivate: true,
    }));
  }
}
