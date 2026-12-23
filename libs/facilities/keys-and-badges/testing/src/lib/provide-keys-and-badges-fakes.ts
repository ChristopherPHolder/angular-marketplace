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
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface KeysAndBadgesSeed {
  readonly assets?: readonly Asset[];
  readonly users?: readonly User[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideKeysAndBadgesFakes({ assets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AssetRepositoryFake).refuse(500)`.
 */
export function provideKeysAndBadgesFakes(
  seed: KeysAndBadgesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'facilities.keys-and-badges.view',
        'facilities.keys-and-badges.manage',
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
    provideAssetRepositoryFake(),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AssetRepositoryFake).setAssets(seed.assets ?? assetMother.list(5));
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
    }),
  ]);
}
