import { Component, computed, input, model } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { Link } from '@marketplace/design-system/link';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  averageScore,
  daysWaiting,
  isAnswerLate,
  JOB_APPLICATION_KIND,
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';

/** One row for each applicant, with how long they have been waiting. */
@Component({
  selector: 'company-site-applicants-table',
  imports: [
    ChoicePipe,
    DatePipe,
    KindLabel,
    Link,
    MarketLink,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './applicants-table.html',
  styleUrl: './applicants-table.scss',
})
export class ApplicantsTable {
  protected readonly jobApplicationKind = JOB_APPLICATION_KIND;
  readonly items = input.required<readonly JobApplication[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');

  protected readonly sources = JOB_APPLICATION_SOURCE_OPTIONS;
  protected readonly rows = computed(() =>
    this.items().map((one) => ({
      one,
      waits: daysWaiting(one),
      isLate: isAnswerLate(one),
      score: averageScore(one.scores),
    })),
  );
}
