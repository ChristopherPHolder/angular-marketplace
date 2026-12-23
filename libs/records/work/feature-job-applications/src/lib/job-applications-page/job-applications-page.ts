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
  JobApplicationLoader,
  JobApplicationRepository,
} from '@marketplace/entities/job-application/data-access';
import {
  JOB_APPLICATION_STATUSES,
  JobApplicationDraft,
} from '@marketplace/entities/job-application/model';
import {
  JobApplicationWays,
  JobApplicationRow,
} from '@marketplace/entities/job-application/ui';

/** Every record of this kind: applicants. */
@Component({
  selector: 'records-job-applications-page',
  imports: [
    Alert,
    ErrorMessage,
    JobApplicationRow,
    JobApplicationWays,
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
  templateUrl: './job-applications-page.html',
  styleUrl: './job-applications-page.scss',
})
export class JobApplicationsPage {
  private readonly repository = inject(JobApplicationRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-appliedAt',
    filters: ['status'],
  });
  protected readonly list = inject(JobApplicationLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-appliedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: JOB_APPLICATION_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Applicants',
      description: 'Every record of this kind: applicants.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<JobApplicationDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
