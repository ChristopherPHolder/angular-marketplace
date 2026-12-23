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
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { Payment } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
  providePaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { Payout } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PaymentAdminSeed {
  readonly payments?: readonly Payment[];
  readonly payouts?: readonly Payout[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePaymentAdminFakes({ payments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PaymentRepositoryFake).refuse(500)`.
 */
export function providePaymentAdminFakes(
  seed: PaymentAdminSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'operations.payment-admin.view',
        'operations.payment-admin.manage',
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
    providePayoutRepositoryFake(),
    provideOrderRepositoryFake(),
    provideShipmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PaymentRepositoryFake).setPayments(
        seed.payments ?? paymentMother.list(5),
      );
      inject(PayoutRepositoryFake).setPayouts(
        seed.payouts ?? payoutMother.list(5),
      );
    }),
  ]);
}
