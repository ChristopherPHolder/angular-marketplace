import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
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
import { API_REQUEST_METHOD_OPTIONS } from '@marketplace/entities/api-request/model';
import { ApiRequestWays } from '@marketplace/entities/api-request/ui';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { ConsumersPageTable } from '../consumers-page-table/consumers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-at', label: 'Newest first' },
  { value: 'at', label: 'Oldest first' },
  { value: '-statusCode', label: 'Answer: highest first' },
  { value: '-milliseconds', label: 'Took: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'method', label: 'Method', options: API_REQUEST_METHOD_OPTIONS },
];

/** Recent calls, with who made them. */
@Component({
  selector: 'integrations-consumers-page',
  imports: [
    Alert,
    ApiRequestWays,
    BulkActions,
    ConsumersPageTable,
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
  templateUrl: './consumers-page.html',
})
export class ConsumersPage {
  private readonly store = inject(ApiUsageStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('integrations.api-usage.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-at',
    filters: ['method'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Consumers',
      description: 'Recent calls, with who made them.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
