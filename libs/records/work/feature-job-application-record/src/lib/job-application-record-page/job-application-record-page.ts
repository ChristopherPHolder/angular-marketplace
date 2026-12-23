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
  JobApplicationLoader,
  JobApplicationRepository,
} from '@marketplace/entities/job-application/data-access';
import {
  JobApplication,
  JobApplicationDraft,
} from '@marketplace/entities/job-application/model';
import {
  JobApplicationCard,
  JobApplicationHighlight,
  JobApplicationInspector,
  JobApplicationLabel,
  JobApplicationTitlePipe,
} from '@marketplace/entities/job-application/ui';

/** One record: applicant, the way it looks across the market. */
@Component({
  selector: 'records-job-application-record-page',
  imports: [
    Alert,
    ErrorMessage,
    JobApplicationCard,
    JobApplicationHighlight,
    JobApplicationInspector,
    JobApplicationLabel,
    JobApplicationTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './job-application-record-page.html',
  styleUrl: './job-application-record-page.scss',
})
export class JobApplicationRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(JobApplicationRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(JobApplicationLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Applicant',
      description: 'One record: applicant.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<JobApplication>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(
        this.id(),
        changes as Partial<JobApplicationDraft>,
      ),
    );
    this.record.reload();
  }
}
