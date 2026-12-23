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
  EXPERIMENT_STATUSES,
  ExperimentStatus,
} from '@marketplace/entities/experiment/model';
import { ExperimentWays } from '@marketplace/entities/experiment/ui';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { SimulationsPageTable } from '../simulations-page-table/simulations-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startedAt', label: 'Newest first' },
  { value: 'startedAt', label: 'Oldest first' },
  { value: '-share', label: 'Visitors in it: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: EXPERIMENT_STATUSES,
    isMain: true,
  },
];

/** Trial runs, and what each would have changed. */
@Component({
  selector: 'rules-engine-simulations-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ExperimentWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SimulationsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './simulations-page.html',
})
export class SimulationsPage {
  private readonly store = inject(SimulationStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('rules-engine.simulation.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status'],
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
      title: 'Simulations',
      description: 'Trial runs, and what each would have changed.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ExperimentStatus): Promise<void> {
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
    status: ExperimentStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
