import { Component, computed, inject, signal } from '@angular/core';
import { SchedulesStore } from '@marketplace/commissions/schedules/data-access';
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
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
  RateCardStatus,
} from '@marketplace/entities/rate-card/model';
import { RateCardWays } from '@marketplace/entities/rate-card/ui';
import { CommissionSchedulesPageTable } from '../commission-schedules-page-table/commission-schedules-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: 'base', label: 'Cheapest first' },
  { value: '-leadDays', label: 'Takes: highest first' },
  { value: '-validFrom', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: RATE_CARD_STATUSES,
    isMain: true,
  },
  { name: 'zone', label: 'Zone', options: RATE_CARD_ZONE_OPTIONS },
];

/** The rate tables and when each applies. */
@Component({
  selector: 'commissions-commission-schedules-page',
  imports: [
    Alert,
    BulkActions,
    CommissionSchedulesPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RateCardWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './commission-schedules-page.html',
})
export class CommissionSchedulesPage {
  private readonly store = inject(SchedulesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('commissions.schedules.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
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
      title: 'Commission schedules',
      description: 'The rate tables and when each applies.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: RateCardStatus): Promise<void> {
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
    status: RateCardStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
