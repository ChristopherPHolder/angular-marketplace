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
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Formal notices that content breaks the law. */
@Service()
export class NoticesStore extends KindStore<AbuseReport, AbuseReportDraft> {
  protected readonly domain = 'trust-safety/notices';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = [
    'investigating',
    'action-taken',
    'dismissed',
  ] as const;
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}
