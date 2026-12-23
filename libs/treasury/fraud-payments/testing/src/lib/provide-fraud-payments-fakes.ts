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
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface FraudPaymentsSeed {
  readonly abuseReports?: readonly AbuseReport[];
  readonly payments?: readonly Payment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideFraudPaymentsFakes({ abuseReports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AbuseReportRepositoryFake).refuse(500)`.
 */
export function provideFraudPaymentsFakes(
  seed: FraudPaymentsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'treasury.fraud-payments.view',
        'treasury.fraud-payments.manage',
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
    providePaymentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AbuseReportRepositoryFake).setAbuseReports(
        seed.abuseReports ?? abuseReportMother.list(5),
      );
      inject(PaymentRepositoryFake).setPayments(
        seed.payments ?? paymentMother.list(5),
      );
    }),
  ]);
}
