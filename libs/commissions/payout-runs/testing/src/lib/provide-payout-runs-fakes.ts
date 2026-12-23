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
import { Payout } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PayoutRunsSeed {
  readonly payouts?: readonly Payout[];
  readonly sellers?: readonly Seller[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePayoutRunsFakes({ payouts: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PayoutRepositoryFake).refuse(500)`.
 */
export function providePayoutRunsFakes(
  seed: PayoutRunsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'commissions.payout-runs.view',
        'commissions.payout-runs.manage',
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
    providePayoutRepositoryFake(),
    provideSellerRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PayoutRepositoryFake).setPayouts(
        seed.payouts ?? payoutMother.list(5),
      );
      inject(SellerRepositoryFake).setSellers(
        seed.sellers ?? sellerMother.list(5),
      );
    }),
  ]);
}
