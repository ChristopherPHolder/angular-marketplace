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
  SUPPLIER_PRICE_STATUSES,
  SupplierPriceStatus,
} from '@marketplace/entities/supplier-price/model';
import { SupplierPriceWays } from '@marketplace/entities/supplier-price/ui';
import { SupplierPricesStore } from '@marketplace/purchasing/supplier-prices/data-access';
import { SupplierPricesPageTable } from '../supplier-prices-page-table/supplier-prices-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'price', label: 'Cheapest first' },
  { value: '-minimumQuantity', label: 'From this many: highest first' },
  { value: '-deliveryDays', label: 'Delivers within: highest first' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: SUPPLIER_PRICE_STATUSES,
    isMain: true,
  },
];

/** Every offer, with minimum amounts and delivery times. */
@Component({
  selector: 'purchasing-supplier-prices-page',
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
    SupplierPriceWays,
    SupplierPricesPageTable,
    TextPipe,
  ],
  templateUrl: './supplier-prices-page.html',
})
export class SupplierPricesPage {
  private readonly store = inject(SupplierPricesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('purchasing.supplier-prices.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'price',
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
      title: 'Supplier prices',
      description: 'Every offer, with minimum amounts and delivery times.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: SupplierPriceStatus): Promise<void> {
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
    status: SupplierPriceStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
