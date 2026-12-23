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
import { Partner } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
  providePartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { RateCard } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PaymentProvidersSeed {
  readonly partners?: readonly Partner[];
  readonly rateCards?: readonly RateCard[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePaymentProvidersFakes({ partners: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PartnerRepositoryFake).refuse(500)`.
 */
export function providePaymentProvidersFakes(
  seed: PaymentProvidersSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'treasury.payment-providers.view',
        'treasury.payment-providers.manage',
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
    providePartnerRepositoryFake(),
    provideRateCardRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PartnerRepositoryFake).setPartners(
        seed.partners ?? partnerMother.list(5),
      );
      inject(RateCardRepositoryFake).setRateCards(
        seed.rateCards ?? rateCardMother.list(5),
      );
    }),
  ]);
}
