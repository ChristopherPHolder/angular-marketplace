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
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
  SourceConnectionStatus,
} from '@marketplace/entities/source-connection/model';
import { SourceConnectionWays } from '@marketplace/entities/source-connection/ui';
import { SingleSignOnStore } from '@marketplace/identity/single-sign-on/data-access';
import { IdentityProvidersPageTable } from '../identity-providers-page-table/identity-providers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-items', label: 'Things: highest first' },
  { value: '-successRate', label: 'Answers: highest first' },
  { value: '-milliseconds', label: 'Takes: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: SOURCE_CONNECTION_STATUSES,
    isMain: true,
  },
  {
    name: 'schedule',
    label: 'Asked',
    options: SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  },
];

/** Directories people may sign in through. */
@Component({
  selector: 'identity-identity-providers-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    IdentityProvidersPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    SourceConnectionWays,
    TextPipe,
  ],
  templateUrl: './identity-providers-page.html',
})
export class IdentityProvidersPage {
  private readonly store = inject(SingleSignOnStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('identity.single-sign-on.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'schedule'],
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
      title: 'Identity providers',
      description: 'Directories people may sign in through.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: SourceConnectionStatus): Promise<void> {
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
    status: SourceConnectionStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
