import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import {
  Hiring,
  HiringDecision,
} from '@marketplace/company-site/applications/data-access';
import {
  emailTo,
  hiringChoices,
} from '@marketplace/company-site/applications/util';
import { RecordHistory } from '@marketplace/core/activity/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  PageLayout,
  RecordHeading,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import {
  Decision,
  DecisionForm,
  StatusWay,
} from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ApplicationInterview,
  ApplicationScore,
  JOB_APPLICATION_KIND,
  JOB_APPLICATION_STATUSES,
  JobApplication,
  JobApplicationStatus,
} from '@marketplace/entities/job-application/model';
import { InterviewPlan } from '../interview-plan/interview-plan';
import { Opinions } from '../opinions/opinions';

/** What changes are called in the history. */
const FIELDS = {
  status: { label: 'Status', options: JOB_APPLICATION_STATUSES },
  reason: 'Why not',
};

/** One applicant: what they wrote, what we think, and what happens next. */
@Component({
  selector: 'company-site-applicant-page',
  imports: [
    Button,
    DatePipe,
    DecisionForm,
    ErrorMessage,
    InterviewPlan,
    KindLabel,
    Link,
    LoadingState,
    Opinions,
    PageLayout,
    RecordHeading,
    RecordHistory,
    Slot,
    StatusWay,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './applicant-page.html',
  styleUrl: './applicant-page.scss',
})
export class ApplicantPage {
  protected readonly jobApplicationKind = JOB_APPLICATION_KIND;
  readonly id = input<string>();

  private readonly hiring = inject(Hiring);

  protected readonly loaded = this.hiring.applicant(this.id);
  /** What was changed here is newer than what was loaded. */
  protected readonly applicant = linkedSignal(() =>
    this.loaded.hasValue() ? this.loaded.value() : undefined,
  );
  protected readonly canChange = inject(Permissions).can(
    'company-site.applications.manage',
  );
  protected readonly choices = computed(() => {
    const applicant = this.applicant();
    return applicant ? hiringChoices(applicant) : [];
  });
  protected readonly deciding = new Attempt();
  protected readonly saving = new Attempt();
  /** Somebody still has to send the words that were just written. */
  protected readonly toSend = signal<string | undefined>(undefined);
  protected readonly fields = FIELDS;
  protected readonly statuses = JOB_APPLICATION_STATUSES;
  protected readonly way = ['new', 'screening', 'interview', 'offer', 'hired'];

  constructor() {
    describePage(() => ({
      title: this.applicant()?.name ?? 'Applicant',
      isPrivate: true,
    }));
  }

  protected emailTo(applicant: JobApplication, words?: string): string {
    return emailTo(applicant, applicant.jobName, words);
  }

  protected async decide(
    applicant: JobApplication,
    decision: Decision<JobApplicationStatus>,
  ): Promise<void> {
    await this.deciding.run(async () => {
      this.applicant.set(await this.hiring.decide(applicant, decision));
      this.toSend.set((decision as HiringDecision).words);
    });
  }

  protected score(
    applicant: JobApplication,
    mine: readonly ApplicationScore[],
  ): Promise<boolean> {
    return this.save(() => this.hiring.score(applicant, mine));
  }

  protected plan(
    applicant: JobApplication,
    interview: ApplicationInterview,
  ): Promise<boolean> {
    return this.save(() => this.hiring.plan(applicant, interview));
  }

  protected cancel(
    applicant: JobApplication,
    interview: ApplicationInterview,
  ): Promise<boolean> {
    return this.save(() => this.hiring.cancel(applicant, interview));
  }

  private save(does: () => Promise<JobApplication>): Promise<boolean> {
    return this.saving.run(async () => this.applicant.set(await does()));
  }
}
