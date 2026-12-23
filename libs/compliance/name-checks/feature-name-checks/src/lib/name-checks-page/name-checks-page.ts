import { Component, computed, inject, signal } from '@angular/core';
import { NameChecksStore } from '@marketplace/compliance/name-checks/data-access';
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
  CaseStatus,
} from '@marketplace/entities/case/model';
import { CaseWays } from '@marketplace/entities/case/ui';
import { NameChecksPageTable } from '../name-checks-page-table/name-checks-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-updatedAt', label: 'Newest first' },
  { value: 'updatedAt', label: 'Oldest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CASE_STATUSES, isMain: true },
  { name: 'priority', label: 'Priority', options: CASE_PRIORITY_OPTIONS },
];

/** Names that looked like a hit, and need a person. */
@Component({
  selector: 'compliance-name-checks-page',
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
    NameChecksPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './name-checks-page.html',
})
export class NameChecksPage {
  private readonly store = inject(NameChecksStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('compliance.name-checks.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status', 'priority'],
    always: { topic: 'account' },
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
      title: 'Name checks',
      description: 'Names that looked like a hit, and need a person.',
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
