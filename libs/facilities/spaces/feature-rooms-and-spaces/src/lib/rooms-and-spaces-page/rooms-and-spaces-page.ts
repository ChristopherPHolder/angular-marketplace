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
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  ASSET_STATUSES,
  AssetStatus,
} from '@marketplace/entities/asset/model';
import { AssetWays } from '@marketplace/entities/asset/ui';
import { SpacesStore } from '@marketplace/facilities/spaces/data-access';
import { RoomsAndSpacesPageTable } from '../rooms-and-spaces-page-table/rooms-and-spaces-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: 'dayRate', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ASSET_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: ASSET_KIND_OPTIONS },
  { name: 'condition', label: 'Condition', options: ASSET_CONDITION_OPTIONS },
];

/** All rooms, with size and state. */
@Component({
  selector: 'facilities-rooms-and-spaces-page',
  imports: [
    Alert,
    AssetWays,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RoomsAndSpacesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './rooms-and-spaces-page.html',
})
export class RoomsAndSpacesPage {
  private readonly store = inject(SpacesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('facilities.spaces.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'kind', 'condition'],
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
      title: 'Rooms and spaces',
      description: 'All rooms, with size and state.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: AssetStatus): Promise<void> {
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
    status: AssetStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
