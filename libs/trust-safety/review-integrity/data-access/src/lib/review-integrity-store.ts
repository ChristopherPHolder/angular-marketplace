import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Review, ReviewDraft } from '@marketplace/entities/review/model';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import { AbuseReportLoader } from '@marketplace/entities/abuse-report/data-access';

/** Reviews that may not be honest. */
@Service()
export class ReviewIntegrityStore extends KindStore<Review, ReviewDraft> {
  protected readonly domain = 'trust-safety/review-integrity';
  protected readonly loader = inject(ReviewLoader);
  protected readonly repository = inject(ReviewRepository);
  protected override readonly moves = [
    'published',
    'hidden',
    'rejected',
  ] as const;
  readonly abuseReports = moreOf(AbuseReportLoader);
  readonly abuseReport = oneOf(AbuseReportLoader);
}
