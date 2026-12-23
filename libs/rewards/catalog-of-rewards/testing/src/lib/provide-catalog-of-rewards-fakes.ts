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
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { Reward } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  provideRewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CatalogOfRewardsSeed {
  readonly rewards?: readonly Reward[];
  readonly items?: readonly Item[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCatalogOfRewardsFakes({ rewards: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RewardRepositoryFake).refuse(500)`.
 */
export function provideCatalogOfRewardsFakes(
  seed: CatalogOfRewardsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'rewards.catalog-of-rewards.view',
        'rewards.catalog-of-rewards.manage',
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
    provideRewardRepositoryFake(),
    provideItemRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RewardRepositoryFake).setRewards(
        seed.rewards ?? rewardMother.list(5),
      );
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
    }),
  ]);
}
