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
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
  SubscriptionStatus,
} from '@marketplace/entities/subscription/model';
import { SubscriptionWays } from '@marketplace/entities/subscription/ui';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';
import { SubscriptionBoxesPageTable } from '../subscription-boxes-page-table/subscription-boxes-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'nextAt', label: 'Oldest first' },
  { value: '-nextAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'How many: highest first' },
  { value: '-payments', label: 'Payments so far: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: SUBSCRIPTION_STATUSES,
    isMain: true,
  },
  { name: 'period', label: 'Paid', options: SUBSCRIPTION_PERIOD_OPTIONS },
];

/** Box subscriptions and their state. */
@Component({
  selector: 'recurring-subscription-boxes-page',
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
    SubscriptionBoxesPageTable,
    SubscriptionWays,
    TextPipe,
  ],
  templateUrl: './subscription-boxes-page.html',
})
export class SubscriptionBoxesPage {
  private readonly store = inject(BoxesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('recurring.boxes.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'nextAt',
    filters: ['status', 'period'],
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
      title: 'Subscription boxes',
      description: 'Box subscriptions and their state.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: SubscriptionStatus): Promise<void> {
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
    status: SubscriptionStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
