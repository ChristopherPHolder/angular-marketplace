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
  STORAGE_PLACE_STATUSES,
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlaceStatus,
} from '@marketplace/entities/storage-place/model';
import { StoragePlaceWays } from '@marketplace/entities/storage-place/ui';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { StoragePlacesPageTable } from '../storage-places-page-table/storage-places-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'code', label: 'From A to Z' },
  { value: '-capacity', label: 'Holds: highest first' },
  { value: '-used', label: 'In it: highest first' },
  { value: '-column', label: 'Column on the plan: highest first' },
  { value: '-row', label: 'Row on the plan: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: STORAGE_PLACE_STATUSES,
    isMain: true,
  },
  { name: 'zone', label: 'Zone', options: STORAGE_PLACE_ZONE_OPTIONS },
];

/** Every shelf, bay and locked cabinet, and how full it is. */
@Component({
  selector: 'warehouse-storage-places-page',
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
    StoragePlaceWays,
    StoragePlacesPageTable,
    TextPipe,
  ],
  templateUrl: './storage-places-page.html',
})
export class StoragePlacesPage {
  private readonly store = inject(PlacesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('warehouse.places.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'code',
    filters: ['status', 'zone'],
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
      title: 'Storage places',
      description: 'Every shelf, bay and locked cabinet, and how full it is.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: StoragePlaceStatus): Promise<void> {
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
    status: StoragePlaceStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
