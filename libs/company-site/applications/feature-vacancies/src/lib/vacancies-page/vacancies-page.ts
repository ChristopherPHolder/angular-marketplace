import { Component, inject } from '@angular/core';
import { Hiring } from '@marketplace/company-site/applications/data-access';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Job,
  JOB_KIND,
  JOB_STATUSES,
  JOB_TEAM_OPTIONS,
  JobStatus,
} from '@marketplace/entities/job/model';

const FIELDS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: JOB_STATUSES, isMain: true },
  { name: 'team', label: 'Team', options: JOB_TEAM_OPTIONS },
];
const MOVES: Readonly<Partial<Record<JobStatus, string>>> = {
  open: 'Publish',
  paused: 'Pause',
  filled: 'Somebody has it',
  closed: 'Stop looking',
};

/** Every job of the company, also the ones nobody can see yet. */
@Component({
  selector: 'company-site-vacancies-page',
  imports: [
    Button,
    ChoicePipe,
    DatePipe,
    ErrorMessage,
    KindLabel,
    Link,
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
  templateUrl: './vacancies-page.html',
  styleUrl: './vacancies-page.scss',
})
export class VacanciesPage {
  protected readonly jobKind = JOB_KIND;
  private readonly hiring = inject(Hiring);

  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status', 'team'],
  });
  protected readonly jobs = keepShowing(this.hiring.jobs(this.address.request));
  protected readonly moving = new Attempt();
  protected readonly canChange = inject(Permissions).can(
    'company-site.applications.manage',
  );
  protected readonly fields = FIELDS;
  protected readonly teams = JOB_TEAM_OPTIONS;

  constructor() {
    describePage(() => ({ title: 'Jobs', isPrivate: true }));
  }

  protected movesOf(job: Job) {
    return JOB_KIND.nextOf(job).map((value) => ({
      value,
      label: MOVES[value] ?? value,
    }));
  }

  protected async move(job: Job, status: JobStatus): Promise<void> {
    await this.moving.run(() => this.hiring.moveJob(job, status));
  }
}
