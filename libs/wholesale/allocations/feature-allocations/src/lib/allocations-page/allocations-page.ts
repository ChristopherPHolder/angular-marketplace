import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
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
import {
  STOCK_ITEM_STATUSES,
  StockItemStatus,
} from '@marketplace/entities/stock-item/model';
import { StockItemWays } from '@marketplace/entities/stock-item/ui';
import { AllocationsStore } from '@marketplace/wholesale/allocations/data-access';
import { AllocationsPageTable } from '../allocations-page-table/allocations-page-table';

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

/** Scarce stock and the share held for each dealer. */
@Component({
  selector: 'wholesale-allocations-page',
  imports: [
    Alert,
    AllocationsPageTable,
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
    StockItemWays,
    TextPipe,
  ],
  templateUrl: './allocations-page.html',
})
export class AllocationsPage {
  private readonly store = inject(AllocationsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('wholesale.allocations.manage'),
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
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Allocations',
      description: 'Scarce stock and the share held for each dealer.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: StockItemStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: StockItemStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
