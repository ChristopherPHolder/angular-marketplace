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
import { STORE_STATUSES } from '@marketplace/entities/store/model';
import { StoreWays } from '@marketplace/entities/store/ui';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';
import { SourcingRulesPageTable } from '../sourcing-rules-page-table/sourcing-rules-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-area', label: 'Square meters: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: STORE_STATUSES, isMain: true },
];

/** Priorities for choosing a location. */
@Component({
  selector: 'fulfilment-sourcing-rules-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    SourcingRulesPageTable,
    StoreWays,
    TextPipe,
  ],
  templateUrl: './sourcing-rules-page.html',
})
export class SourcingRulesPage {
  private readonly store = inject(SourcingRulesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly stores = this.store.stores(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Sourcing rules',
      description: 'Priorities for choosing a location.',
      isPrivate: true,
    }));
  }
}
