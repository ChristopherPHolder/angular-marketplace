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
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
  PartnerStatus,
} from '@marketplace/entities/partner/model';
import { PartnerWays } from '@marketplace/entities/partner/ui';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import { ServiceProvidersForSellersPageTable } from '../service-providers-for-sellers-page-table/service-providers-for-sellers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-commission', label: 'Share of a sale: highest first' },
  { value: '-orders', label: 'Orders: highest first' },
  { value: 'earned', label: 'Cheapest first' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: PARTNER_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: PARTNER_KIND_OPTIONS },
  { name: 'level', label: 'Level', options: PARTNER_LEVEL_OPTIONS },
];

/** Photographers, agencies and others we recommend. */
@Component({
  selector: 'seller-relations-service-providers-for-sellers-page',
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
    PartnerWays,
    ServiceProvidersForSellersPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './service-providers-for-sellers-page.html',
})
export class ServiceProvidersForSellersPage {
  private readonly store = inject(ManagedServicesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('seller-relations.managed-services.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'kind', 'level'],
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
      title: 'Service providers for sellers',
      description: 'Photographers, agencies and others we recommend.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: PartnerStatus): Promise<void> {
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
    status: PartnerStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
