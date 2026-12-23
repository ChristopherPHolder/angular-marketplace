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
  JobLoader,
  JobRepository,
} from '@marketplace/entities/job/data-access';
import { JOB_STATUSES, JobDraft } from '@marketplace/entities/job/model';
import { JobWays, JobRow } from '@marketplace/entities/job/ui';

/** Every record of this kind: jobs. */
@Component({
  selector: 'records-jobs-page',
  imports: [
    Alert,
    ErrorMessage,
    JobRow,
    JobWays,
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
  ],
  templateUrl: './jobs-page.html',
  styleUrl: './jobs-page.scss',
})
export class JobsPage {
  private readonly repository = inject(JobRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status'],
  });
  protected readonly list = inject(JobLoader).list(this.address.request);
  protected readonly orders = [{ value: '-publishedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: JOB_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Jobs',
      description: 'Every record of this kind: jobs.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<JobDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
