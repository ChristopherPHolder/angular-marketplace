import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  JobLoader,
  JobRepository,
} from '@marketplace/entities/job/data-access';
import { Job, JobDraft } from '@marketplace/entities/job/model';
import {
  JobCard,
  JobHighlight,
  JobInspector,
  JobLabel,
  JobTitlePipe,
} from '@marketplace/entities/job/ui';

/** One record: job, the way it looks across the market. */
@Component({
  selector: 'records-job-record-page',
  imports: [
    Alert,
    ErrorMessage,
    JobCard,
    JobHighlight,
    JobInspector,
    JobLabel,
    JobTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './job-record-page.html',
  styleUrl: './job-record-page.scss',
})
export class JobRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(JobRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(JobLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Job',
      description: 'One record: job.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Job>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<JobDraft>),
    );
    this.record.reload();
  }
}
