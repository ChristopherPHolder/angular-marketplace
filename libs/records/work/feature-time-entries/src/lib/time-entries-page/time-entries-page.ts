import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  TimeEntryLoader,
  TimeEntryRepository,
} from '@marketplace/entities/time-entry/data-access';
import {
  TIME_ENTRY_STATUSES,
  TimeEntryDraft,
} from '@marketplace/entities/time-entry/model';
import {
  TimeEntryWays,
  TimeEntryRow,
} from '@marketplace/entities/time-entry/ui';

/** Every record of this kind: time entries. */
@Component({
  selector: 'records-time-entries-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TimeEntryRow,
    TimeEntryWays,
  ],
  templateUrl: './time-entries-page.html',
  styleUrl: './time-entries-page.scss',
})
export class TimeEntriesPage {
  private readonly repository = inject(TimeEntryRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status'],
  });
  protected readonly list = inject(TimeEntryLoader).list(this.address.request);
  protected readonly orders = [{ value: '-startedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: TIME_ENTRY_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Time entries',
      description: 'Every record of this kind: time entries.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<TimeEntryDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
