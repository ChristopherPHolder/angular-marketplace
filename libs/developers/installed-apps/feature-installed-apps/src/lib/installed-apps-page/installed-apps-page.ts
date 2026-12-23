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
import { InstalledAppsStore } from '@marketplace/developers/installed-apps/data-access';
import {
  INSTALLED_APP_STATUSES,
  InstalledAppStatus,
} from '@marketplace/entities/installed-app/model';
import { InstalledAppWays } from '@marketplace/entities/installed-app/ui';
import { InstalledAppsPageTable } from '../installed-apps-page-table/installed-apps-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'installedAt', label: 'Oldest first' },
  { value: '-installedAt', label: 'Newest first' },
  { value: '-version', label: 'Version: highest first' },
  { value: '-requests', label: 'Requests this month: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: INSTALLED_APP_STATUSES,
    isMain: true,
  },
];

/** What runs in your account, and which asks for more. */
@Component({
  selector: 'developers-installed-apps-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    InstalledAppWays,
    InstalledAppsPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './installed-apps-page.html',
})
export class InstalledAppsPage {
  private readonly store = inject(InstalledAppsStore);

  protected readonly address = injectListAddress({
    sort: 'installedAt',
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
      title: 'Installed apps',
      description: 'What runs in your account, and which asks for more.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: InstalledAppStatus): Promise<void> {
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
    status: InstalledAppStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
