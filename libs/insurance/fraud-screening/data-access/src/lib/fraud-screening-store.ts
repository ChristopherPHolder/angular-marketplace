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
import { ClaimLoader } from '@marketplace/entities/claim/data-access';

/** Claims that don’t add up. */
@Service()
export class FraudScreeningStore extends KindStore<
  AbuseReport,
  AbuseReportDraft
> {
  protected readonly domain = 'insurance/fraud-screening';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = [
    'investigating',
    'action-taken',
    'dismissed',
  ] as const;
  readonly claims = moreOf(ClaimLoader);
  readonly claim = oneOf(ClaimLoader);
}
