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
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import { HostedCatalogsPageTable } from '../hosted-catalogs-page-table/hosted-catalogs-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATALOG_STATUSES, isMain: true },
  { name: 'language', label: 'Language', options: CATALOG_LANGUAGE_OPTIONS },
];

/** Every uploaded catalog, its age and its state. */
@Component({
  selector: 'procurement-hosted-catalogs-page',
  imports: [
    CatalogWays,
    ErrorMessage,
    HostedCatalogsPageTable,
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
  templateUrl: './hosted-catalogs-page.html',
})
export class HostedCatalogsPage {
  private readonly store = inject(HostedCatalogsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'language'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Hosted catalogs',
      description: 'Every uploaded catalog, its age and its state.',
      isPrivate: true,
    }));
  }
}
