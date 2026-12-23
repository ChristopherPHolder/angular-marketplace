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
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
  ClaimStatus,
} from '@marketplace/entities/claim/model';
import { ClaimWays } from '@marketplace/entities/claim/ui';
import { HomeStore } from '@marketplace/returns-center/home/data-access';
import { ReturnRequestsPageTable } from '../return-requests-page-table/return-requests-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-openedAt', label: 'Newest first' },
  { value: 'openedAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CLAIM_STATUSES, isMain: true },
  { name: 'reason', label: 'Reason', options: CLAIM_REASON_OPTIONS },
  { name: 'wish', label: 'What they want', options: CLAIM_WISH_OPTIONS },
];

/** Open requests, with the deadline for an answer. */
@Component({
  selector: 'returns-center-return-requests-page',
  imports: [
    Alert,
    BulkActions,
    ClaimWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ReturnRequestsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './return-requests-page.html',
})
export class ReturnRequestsPage {
  private readonly store = inject(HomeStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('returns-center.home.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-openedAt',
    filters: ['status', 'reason', 'wish'],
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
      title: 'Return requests',
      description: 'Open requests, with the deadline for an answer.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ClaimStatus): Promise<void> {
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
    status: ClaimStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
