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
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { Payout } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PayoutsSeed {
  readonly payouts?: readonly Payout[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePayoutsFakes({ payouts: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PayoutRepositoryFake).refuse(500)`.
 */
export function providePayoutsFakes(
  seed: PayoutsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['earnings.payouts.view', 'earnings.payouts.manage'],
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
    providePayoutRepositoryFake(),
    providePaymentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PayoutRepositoryFake).setPayouts(
        seed.payouts ?? payoutMother.list(5),
      );
    }),
  ]);
}
