import { Component, inject } from '@angular/core';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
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
import { CATEGORY_STATUSES } from '@marketplace/entities/category/model';
import { CategoryWays } from '@marketplace/entities/category/ui';
import { AttributeMapsPageTable } from '../attribute-maps-page-table/attribute-maps-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATEGORY_STATUSES, isMain: true },
];

/** Mappings for each category. */
@Component({
  selector: 'catalog-ops-attribute-maps-page',
  imports: [
    AttributeMapsPageTable,
    CategoryWays,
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
  templateUrl: './attribute-maps-page.html',
})
export class AttributeMapsPage {
  private readonly store = inject(AttributeMappingStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
  });
  protected readonly categories = this.store.categories(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Attribute maps',
      description: 'Mappings for each category.',
      isPrivate: true,
    }));
  }
}
