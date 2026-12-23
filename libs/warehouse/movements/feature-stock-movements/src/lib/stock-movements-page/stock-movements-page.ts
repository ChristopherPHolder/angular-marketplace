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
  STOCK_MOVEMENT_KIND_OPTIONS,
  STOCK_MOVEMENT_STATUSES,
  StockMovementStatus,
} from '@marketplace/entities/stock-movement/model';
import { StockMovementWays } from '@marketplace/entities/stock-movement/ui';
import { MovementsStore } from '@marketplace/warehouse/movements/data-access';
import { StockMovementsPageTable } from '../stock-movements-page-table/stock-movements-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-movedAt', label: 'Newest first' },
  { value: 'movedAt', label: 'Oldest first' },
  { value: '-quantity', label: 'How many: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: STOCK_MOVEMENT_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: STOCK_MOVEMENT_KIND_OPTIONS },
];

/** Goods in, sales, moves and write-offs, newest first. */
@Component({
  selector: 'warehouse-stock-movements-page',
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
    StockMovementWays,
    StockMovementsPageTable,
    TextPipe,
  ],
  templateUrl: './stock-movements-page.html',
})
export class StockMovementsPage {
  private readonly store = inject(MovementsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('warehouse.movements.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-movedAt',
    filters: ['status', 'kind'],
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
      title: 'Stock movements',
      description: 'Goods in, sales, moves and write-offs, newest first.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: StockMovementStatus): Promise<void> {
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
    status: StockMovementStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
