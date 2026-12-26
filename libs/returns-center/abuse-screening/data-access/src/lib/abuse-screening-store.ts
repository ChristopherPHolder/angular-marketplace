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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Returns that look like a habit, not bad luck. */
@Service()
export class AbuseScreeningStore extends KindStore<
  AbuseReport,
  AbuseReportDraft
> {
  protected readonly domain = 'returns-center/abuse-screening';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = [
    'investigating',
    'action-taken',
    'dismissed',
  ] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
