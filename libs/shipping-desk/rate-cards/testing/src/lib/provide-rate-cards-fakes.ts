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
import { Carrier } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
  provideCarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { RateCard } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
  rateCardMother,
} from '@marketplace/entities/rate-card/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RateCardsSeed {
  readonly rateCards?: readonly RateCard[];
  readonly carriers?: readonly Carrier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRateCardsFakes({ rateCards: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RateCardRepositoryFake).refuse(500)`.
 */
export function provideRateCardsFakes(
  seed: RateCardsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'shipping-desk.rate-cards.view',
        'shipping-desk.rate-cards.manage',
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
    provideRateCardRepositoryFake(),
    provideCarrierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RateCardRepositoryFake).setRateCards(
        seed.rateCards ?? rateCardMother.list(5),
      );
      inject(CarrierRepositoryFake).setCarriers(
        seed.carriers ?? carrierMother.list(5),
      );
    }),
  ]);
}
