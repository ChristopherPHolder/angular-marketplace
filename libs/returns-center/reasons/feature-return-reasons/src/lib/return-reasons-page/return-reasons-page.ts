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
  ITEM_KIND_OPTIONS,
  ITEM_STATUSES,
} from '@marketplace/entities/item/model';
import { ItemWays } from '@marketplace/entities/item/ui';
import { ReasonsStore } from '@marketplace/returns-center/reasons/data-access';
import { ReturnReasonsPageTable } from '../return-reasons-page-table/return-reasons-page-table';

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

/** The choices a buyer picks from, and how often. */
@Component({
  selector: 'returns-center-return-reasons-page',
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
    ReturnReasonsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './return-reasons-page.html',
})
export class ReturnReasonsPage {
  private readonly store = inject(ReasonsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'kind'],
  });
  protected readonly items = this.store.items(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Return reasons',
      description: 'The choices a buyer picks from, and how often.',
      isPrivate: true,
    }));
  }
}
