import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
} from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';

/** Saying that something is wrong. */
@Service()
export class AbuseReportsStore extends KindStore<
  AbuseReport,
  AbuseReportDraft
> {
  protected readonly domain = 'communication/abuse-reports';
  protected readonly loader = inject(AbuseReportLoader);
  protected readonly repository = inject(AbuseReportRepository);
  protected override readonly moves = ['dismissed'] as const;
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'listing.reported',
      text: 'Somebody reported {what}',
      value: 'subjectText',
      tone: 'warning',
    },
  ] as const;
}
