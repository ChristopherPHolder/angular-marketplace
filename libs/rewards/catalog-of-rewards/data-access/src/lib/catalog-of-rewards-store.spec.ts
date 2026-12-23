import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  RewardRepositoryFake,
  provideRewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { CatalogOfRewardsStore } from './catalog-of-rewards-store';

describe(CatalogOfRewardsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, rewardFake } = createStore();
    rewardFake.setRewards(rewardMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.rewards(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.rewards(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRewardRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CatalogOfRewardsStore),
      rewardFake: TestBed.inject(RewardRepositoryFake),
    };
  }
});
