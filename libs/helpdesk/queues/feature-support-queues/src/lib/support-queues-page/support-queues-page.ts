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
import { ROLE_STATUSES } from '@marketplace/entities/role/model';
import { RoleWays } from '@marketplace/entities/role/ui';
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';
import { SupportQueuesPageTable } from '../support-queues-page-table/support-queues-page-table';

const ORDERS: readonly ListOrder[] = [{ value: 'name', label: 'From A to Z' }];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ROLE_STATUSES, isMain: true },
];

/** The queues, and how much waits in each. */
@Component({
  selector: 'helpdesk-support-queues-page',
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
    RoleWays,
    Slot,
    SupportQueuesPageTable,
    TextPipe,
  ],
  templateUrl: './support-queues-page.html',
})
export class SupportQueuesPage {
  private readonly store = inject(QueuesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('helpdesk.queues.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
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
      title: 'Support queues',
      description: 'The queues, and how much waits in each.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}
