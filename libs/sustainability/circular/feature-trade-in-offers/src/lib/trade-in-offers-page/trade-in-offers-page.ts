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
  ORDER_DELIVERY_MODE_OPTIONS,
  ORDER_STATUSES,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { OrderWays } from '@marketplace/entities/order/ui';
import { CircularStore } from '@marketplace/sustainability/circular/data-access';
import { TradeInOffersPageTable } from '../trade-in-offers-page-table/trade-in-offers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
  { value: 'subtotal', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ORDER_STATUSES, isMain: true },
  {
    name: 'deliveryMode',
    label: 'Handover',
    options: ORDER_DELIVERY_MODE_OPTIONS,
  },
];

/** Trade-ins and the orders that came of them. */
@Component({
  selector: 'sustainability-trade-in-offers-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    OrderWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TradeInOffersPageTable,
  ],
  templateUrl: './trade-in-offers-page.html',
})
export class TradeInOffersPage {
  private readonly store = inject(CircularStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('sustainability.circular.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status', 'deliveryMode'],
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
      title: 'Trade-in offers',
      description: 'Trade-ins and the orders that came of them.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: OrderStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected moveThese(
    ids: readonly string[],
    status: OrderStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
