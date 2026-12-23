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
import { ApiKeysStore } from '@marketplace/developers/api-keys/data-access';
import {
  API_KEY_MODE_OPTIONS,
  API_KEY_STATUSES,
  ApiKeyStatus,
} from '@marketplace/entities/api-key/model';
import { ApiKeyWays } from '@marketplace/entities/api-key/ui';
import { ApiKeysPageTable } from '../api-keys-page-table/api-keys-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-createdAt', label: 'Newest first' },
  { value: 'createdAt', label: 'Oldest first' },
  {
    value: '-requestsPerMinute',
    label: 'Most requests in a minute: highest first',
  },
  { value: '-requests', label: 'Requests this month: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: API_KEY_STATUSES, isMain: true },
  { name: 'mode', label: 'For', options: API_KEY_MODE_OPTIONS },
];

/** Which keys there are, what they may do, and when each was last used. */
@Component({
  selector: 'developers-api-keys-page',
  imports: [
    Alert,
    ApiKeyWays,
    ApiKeysPageTable,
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
    TextPipe,
  ],
  templateUrl: './api-keys-page.html',
})
export class ApiKeysPage {
  private readonly store = inject(ApiKeysStore);

  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status', 'mode'],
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
      title: 'Api keys',
      description:
        'Which keys there are, what they may do, and when each was last used.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: ApiKeyStatus): Promise<void> {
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
    status: ApiKeyStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}
