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
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
  PromotionStatus,
} from '@marketplace/entities/promotion/model';
import { PromotionWays } from '@marketplace/entities/promotion/ui';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';
import { PromotionalSlotsPageTable } from '../promotional-slots-page-table/promotional-slots-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'endsAt', label: 'Oldest first' },
  { value: '-endsAt', label: 'Newest first' },
  { value: '-used', label: 'Used: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: PROMOTION_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: PROMOTION_KIND_OPTIONS },
];

/** What is booked, what is free, and until when. */
@Component({
  selector: 'merchandising-promotional-slots-page',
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
    PromotionWays,
    PromotionalSlotsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './promotional-slots-page.html',
})
export class PromotionalSlotsPage {
  private readonly store = inject(SlotsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('merchandising.slots.manage'),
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
      title: 'Promotional slots',
      description: 'What is booked, what is free, and until when.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: PromotionStatus): Promise<void> {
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
    status: PromotionStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
