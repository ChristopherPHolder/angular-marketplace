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
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
  CaseStatus,
} from '@marketplace/entities/case/model';
import { CaseWays } from '@marketplace/entities/case/ui';
import { InterventionsStore } from '@marketplace/seller-relations/interventions/data-access';
import { SellerWarningsPageTable } from '../seller-warnings-page-table/seller-warnings-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CASE_STATUSES, isMain: true },
  { name: 'topic', label: 'Topic', options: CASE_TOPIC_OPTIONS },
  { name: 'priority', label: 'Priority', options: CASE_PRIORITY_OPTIONS },
];

/** Open warnings and follow-ups. */
@Component({
  selector: 'seller-relations-seller-warnings-page',
  imports: [
    Alert,
    BulkActions,
    CaseWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SellerWarningsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-warnings-page.html',
})
export class SellerWarningsPage {
  private readonly store = inject(InterventionsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('seller-relations.interventions.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'topic', 'priority'],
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
      title: 'Seller warnings',
      description: 'Open warnings and follow-ups.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: CaseStatus): Promise<void> {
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
    status: CaseStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
