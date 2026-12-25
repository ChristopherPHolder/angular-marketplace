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
import { LiveShowLoader } from '@marketplace/entities/live-show/data-access';

/** Keeping the chat friendly. */
@Service()
export class ModerationStore extends KindStore<AbuseReport, AbuseReportDraft> {
  protected readonly domain = 'live/moderation';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = ['action-taken', 'dismissed'] as const;
  readonly liveShows = moreOf(LiveShowLoader);
  readonly liveShow = oneOf(LiveShowLoader);
}
