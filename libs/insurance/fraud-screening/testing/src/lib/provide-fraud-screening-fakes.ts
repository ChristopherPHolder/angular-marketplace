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
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface FraudScreeningSeed {
  readonly abuseReports?: readonly AbuseReport[];
  readonly claims?: readonly Claim[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideFraudScreeningFakes({ abuseReports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AbuseReportRepositoryFake).refuse(500)`.
 */
export function provideFraudScreeningFakes(
  seed: FraudScreeningSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'insurance.fraud-screening.view',
        'insurance.fraud-screening.manage',
      ],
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
    provideClaimRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AbuseReportRepositoryFake).setAbuseReports(
        seed.abuseReports ?? abuseReportMother.list(5),
      );
      inject(ClaimRepositoryFake).setClaims(seed.claims ?? claimMother.list(5));
    }),
  ]);
}
