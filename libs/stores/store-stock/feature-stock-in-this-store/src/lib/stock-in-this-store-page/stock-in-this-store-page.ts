import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STOCK_ITEM_STATUSES } from '@marketplace/entities/stock-item/model';
import { StockItemWays } from '@marketplace/entities/stock-item/ui';
import { StoreStockStore } from '@marketplace/stores/store-stock/data-access';
import { StockInThisStorePageTable } from '../stock-in-this-store-page-table/stock-in-this-store-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-quantity', label: 'In stock: highest first' },
  { value: '-reserved', label: 'Promised: highest first' },
  { value: '-onOrder', label: 'On its way: highest first' },
  { value: '-reorderAt', label: 'Reorder at: highest first' },
  { value: '-reorderTo', label: 'Fill up to: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: STOCK_ITEM_STATUSES,
    isMain: true,
  },
];

/** What is on the floor and in the back room. */
@Component({
  selector: 'stores-stock-in-this-store-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    StockInThisStorePageTable,
    StockItemWays,
    TextPipe,
  ],
  templateUrl: './stock-in-this-store-page.html',
})
export class StockInThisStorePage {
  private readonly store = inject(StoreStockStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('stores.store-stock.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-quantity',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Stock in this store',
      description: 'What is on the floor and in the back room.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
