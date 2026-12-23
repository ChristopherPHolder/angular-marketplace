import { Component, computed, inject, signal } from '@angular/core';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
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
  CONTRACT_KIND_OPTIONS,
  CONTRACT_STATUSES,
  ContractStatus,
} from '@marketplace/entities/contract/model';
import { ContractWays } from '@marketplace/entities/contract/ui';
import { DiscountAgreementsPageTable } from '../discount-agreements-page-table/discount-agreements-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'endsAt', label: 'Oldest first' },
  { value: '-endsAt', label: 'Newest first' },
  { value: 'value', label: 'Cheapest first' },
  { value: '-noticeDays', label: 'Notice: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CONTRACT_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: CONTRACT_KIND_OPTIONS },
];

/** Every agreement, its rate and end date. */
@Component({
  selector: 'contract-pricing-discount-agreements-page',
  imports: [
    Alert,
    BulkActions,
    ContractWays,
    DiscountAgreementsPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './discount-agreements-page.html',
})
export class DiscountAgreementsPage {
  private readonly store = inject(DiscountAgreementsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('contract-pricing.discount-agreements.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'endsAt',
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
      title: 'Discount agreements',
      description: 'Every agreement, its rate and end date.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ContractStatus): Promise<void> {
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
    status: ContractStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
