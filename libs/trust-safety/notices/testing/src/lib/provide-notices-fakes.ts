import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { Document } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface NoticesSeed {
  readonly abuseReports?: readonly AbuseReport[];
  readonly documents?: readonly Document[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideNoticesFakes({ abuseReports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AbuseReportRepositoryFake).refuse(500)`.
 */
export function provideNoticesFakes(
  seed: NoticesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['trust-safety.notices.view', 'trust-safety.notices.manage'],
    }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideAbuseReportRepositoryFake(),
    provideDocumentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AbuseReportRepositoryFake).setAbuseReports(
        seed.abuseReports ?? abuseReportMother.list(5),
      );
      inject(DocumentRepositoryFake).setDocuments(
        seed.documents ?? documentMother.list(5),
      );
    }),
  ]);
}
