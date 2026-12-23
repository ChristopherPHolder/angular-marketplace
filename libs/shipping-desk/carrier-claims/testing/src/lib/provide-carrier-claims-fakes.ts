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
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CarrierClaimsSeed {
  readonly claims?: readonly Claim[];
  readonly carriers?: readonly Carrier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCarrierClaimsFakes({ claims: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ClaimRepositoryFake).refuse(500)`.
 */
export function provideCarrierClaimsFakes(
  seed: CarrierClaimsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'shipping-desk.carrier-claims.view',
        'shipping-desk.carrier-claims.manage',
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
    provideCarrierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ClaimRepositoryFake).setClaims(seed.claims ?? claimMother.list(5));
      inject(CarrierRepositoryFake).setCarriers(
        seed.carriers ?? carrierMother.list(5),
      );
    }),
  ]);
}
