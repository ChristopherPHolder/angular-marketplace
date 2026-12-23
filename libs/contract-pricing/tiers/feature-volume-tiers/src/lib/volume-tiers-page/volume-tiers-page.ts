import { Component, inject } from '@angular/core';
import { TiersStore } from '@marketplace/contract-pricing/tiers/data-access';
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
  ITEM_KIND_OPTIONS,
  ITEM_STATUSES,
} from '@marketplace/entities/item/model';
import { ItemWays } from '@marketplace/entities/item/ui';
import { VolumeTiersPageTable } from '../volume-tiers-page-table/volume-tiers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-completeness', label: 'Complete: highest first' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ITEM_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: ITEM_KIND_OPTIONS },
];

/** Products with tiered prices. */
@Component({
  selector: 'contract-pricing-volume-tiers-page',
  imports: [
    ErrorMessage,
    ItemWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    VolumeTiersPageTable,
  ],
  templateUrl: './volume-tiers-page.html',
})
export class VolumeTiersPage {
  private readonly store = inject(TiersStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'kind'],
  });
  protected readonly items = this.store.items(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Volume tiers',
      description: 'Products with tiered prices.',
      isPrivate: true,
    }));
  }
}
