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
import { Certificate } from '@marketplace/entities/certificate/model';
import {
  CertificateRepositoryFake,
  certificateMother,
  provideCertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface OffsetsSeed {
  readonly payments?: readonly Payment[];
  readonly certificates?: readonly Certificate[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideOffsetsFakes({ payments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PaymentRepositoryFake).refuse(500)`.
 */
export function provideOffsetsFakes(
  seed: OffsetsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'sustainability.offsets.view',
        'sustainability.offsets.manage',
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
    providePaymentRepositoryFake(),
    provideCertificateRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PaymentRepositoryFake).setPayments(
        seed.payments ?? paymentMother.list(5),
      );
      inject(CertificateRepositoryFake).setCertificates(
        seed.certificates ?? certificateMother.list(5),
      );
    }),
  ]);
}
