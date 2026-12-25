import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
} from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** What was reported and still needs a decision. */
@Service()
export class HomeStore extends KindStore<AbuseReport, AbuseReportDraft> {
  protected readonly domain = 'trust-safety/home';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = [
    'investigating',
    'action-taken',
    'dismissed',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
