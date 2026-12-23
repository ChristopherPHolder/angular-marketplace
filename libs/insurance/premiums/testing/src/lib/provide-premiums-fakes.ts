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
import { Cover } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
  provideCoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PremiumsSeed {
  readonly payments?: readonly Payment[];
  readonly covers?: readonly Cover[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePremiumsFakes({ payments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PaymentRepositoryFake).refuse(500)`.
 */
export function providePremiumsFakes(
  seed: PremiumsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['insurance.premiums.view', 'insurance.premiums.manage'],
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
    provideCoverRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PaymentRepositoryFake).setPayments(
        seed.payments ?? paymentMother.list(5),
      );
      inject(CoverRepositoryFake).setCovers(seed.covers ?? coverMother.list(5));
    }),
  ]);
}
