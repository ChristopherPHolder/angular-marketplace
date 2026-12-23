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
  RELEASE_KIND_OPTIONS,
  RELEASE_STATUSES,
  ReleaseStatus,
} from '@marketplace/entities/release/model';
import { ReleaseWays } from '@marketplace/entities/release/ui';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';
import { IntegrationEnvironmentsPageTable } from '../integration-environments-page-table/integration-environments-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-plannedAt', label: 'Newest first' },
  { value: 'plannedAt', label: 'Oldest first' },
  { value: '-changes', label: 'Changes: highest first' },
  { value: '-rolledOut', label: 'Rolled out: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: RELEASE_STATUSES, isMain: true },
  { name: 'kind', label: 'What', options: RELEASE_KIND_OPTIONS },
];

/** Releases of configuration, by stage. */
@Component({
  selector: 'integrations-integration-environments-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    IntegrationEnvironmentsPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ReleaseWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './integration-environments-page.html',
})
export class IntegrationEnvironmentsPage {
  private readonly store = inject(EnvironmentsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('integrations.environments.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-plannedAt',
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
      title: 'Integration environments',
      description: 'Releases of configuration, by stage.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ReleaseStatus): Promise<void> {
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
    status: ReleaseStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
