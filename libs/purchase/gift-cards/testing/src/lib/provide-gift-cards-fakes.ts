import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface GiftCardsSeed {
  readonly payments?: readonly Payment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideGiftCardsFakes({ payments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PaymentRepositoryFake).refuse(500)`.
 */
export function provideGiftCardsFakes(
  seed: GiftCardsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PaymentRepositoryFake).setPayments(
        seed.payments ?? paymentMother.list(5),
      );
    }),
  ]);
}
