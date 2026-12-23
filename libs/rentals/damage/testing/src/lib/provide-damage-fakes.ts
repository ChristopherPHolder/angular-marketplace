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
import { Asset } from '@marketplace/entities/asset/model';
import {
  AssetRepositoryFake,
  assetMother,
  provideAssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DamageSeed {
  readonly claims?: readonly Claim[];
  readonly assets?: readonly Asset[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDamageFakes({ claims: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ClaimRepositoryFake).refuse(500)`.
 */
export function provideDamageFakes(
  seed: DamageSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ClaimRepositoryFake).setClaims(seed.claims ?? claimMother.list(5));
      inject(AssetRepositoryFake).setAssets(seed.assets ?? assetMother.list(5));
    }),
  ]);
}
