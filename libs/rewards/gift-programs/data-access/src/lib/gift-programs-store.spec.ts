import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import {
  RewardRepositoryFake,
  provideRewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { GiftProgramsStore } from './gift-programs-store';

describe(GiftProgramsStore, () => {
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
        provideCompanyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(GiftProgramsStore),
      rewardFake: TestBed.inject(RewardRepositoryFake),
    };
  }
});
