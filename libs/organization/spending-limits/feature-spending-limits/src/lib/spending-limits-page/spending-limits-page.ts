import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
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
  BUDGET_PERIOD_OPTIONS,
  BUDGET_STATUSES,
  BudgetStatus,
} from '@marketplace/entities/budget/model';
import { BudgetWays } from '@marketplace/entities/budget/ui';
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';
import { SpendingLimitsPageTable } from '../spending-limits-page-table/spending-limits-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'title', label: 'From A to Z' },
  { value: 'amount', label: 'Cheapest first' },
  { value: '-warnAt', label: 'Warn at: highest first' },
  { value: '-startsAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: BUDGET_STATUSES, isMain: true },
  { name: 'period', label: 'Per', options: BUDGET_PERIOD_OPTIONS },
];

/** Limits by person and team, with what is used. */
@Component({
  selector: 'organization-spending-limits-page',
  imports: [
    Alert,
    BudgetWays,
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
    SpendingLimitsPageTable,
    TextPipe,
  ],
  templateUrl: './spending-limits-page.html',
})
export class SpendingLimitsPage {
  private readonly store = inject(SpendingLimitsStore);

  protected readonly address = injectListAddress({
    sort: 'title',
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
      title: 'Spending limits',
      description: 'Limits by person and team, with what is used.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: BudgetStatus): Promise<void> {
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
    status: BudgetStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
