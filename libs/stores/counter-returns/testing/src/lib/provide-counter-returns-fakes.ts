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
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { provideTillRepositoryFake } from '@marketplace/entities/till/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CounterReturnsSeed {
  readonly claims?: readonly Claim[];
  readonly orders?: readonly Order[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCounterReturnsFakes({ claims: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ClaimRepositoryFake).refuse(500)`.
 */
export function provideCounterReturnsFakes(
  seed: CounterReturnsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'stores.counter-returns.view',
        'stores.counter-returns.manage',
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
    provideClaimRepositoryFake(),
    provideOrderRepositoryFake(),
    provideTillRepositoryFake(),
    provideStoreRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ClaimRepositoryFake).setClaims(seed.claims ?? claimMother.list(5));
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
    }),
  ]);
}
