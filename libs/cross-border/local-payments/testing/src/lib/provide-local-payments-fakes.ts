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
import { Market } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
  provideMarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LocalPaymentsSeed {
  readonly payments?: readonly Payment[];
  readonly markets?: readonly Market[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLocalPaymentsFakes({ payments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PaymentRepositoryFake).refuse(500)`.
 */
export function provideLocalPaymentsFakes(
  seed: LocalPaymentsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'cross-border.local-payments.view',
        'cross-border.local-payments.manage',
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
    provideMarketRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PaymentRepositoryFake).setPayments(
        seed.payments ?? paymentMother.list(5),
      );
      inject(MarketRepositoryFake).setMarkets(
        seed.markets ?? marketMother.list(5),
      );
    }),
  ]);
}
