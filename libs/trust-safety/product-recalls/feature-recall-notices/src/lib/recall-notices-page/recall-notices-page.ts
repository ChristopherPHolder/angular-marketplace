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
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  RECALL_STATUSES,
  RecallStatus,
} from '@marketplace/entities/recall/model';
import { RecallWays } from '@marketplace/entities/recall/ui';
import { ProductRecallsStore } from '@marketplace/trust-safety/product-recalls/data-access';
import { RecallNoticesPageTable } from '../recall-notices-page-table/recall-notices-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startedAt', label: 'Newest first' },
  { value: 'startedAt', label: 'Oldest first' },
  { value: '-sold', label: 'Sold: highest first' },
  { value: '-returned', label: 'Came back: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: RECALL_STATUSES, isMain: true },
  { name: 'risk', label: 'Risk', options: RECALL_RISK_OPTIONS },
  { name: 'remedy', label: 'What people get', options: RECALL_REMEDY_OPTIONS },
];

/** Recalls running now, with the risk of each. */
@Component({
  selector: 'trust-safety-recall-notices-page',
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
    RecallNoticesPageTable,
    RecallWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './recall-notices-page.html',
})
export class RecallNoticesPage {
  private readonly store = inject(ProductRecallsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('trust-safety.product-recalls.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status', 'risk', 'remedy'],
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
      title: 'Recall notices',
      description: 'Recalls running now, with the risk of each.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: RecallStatus): Promise<void> {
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
    status: RecallStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
