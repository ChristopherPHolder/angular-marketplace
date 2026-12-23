import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  RewardRepositoryFake,
  provideRewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { CatalogOfRewardsStore } from './catalog-of-rewards-store';

describe(CatalogOfRewardsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, rewardFake } = createStore();
    rewardFake.setRewards(rewardMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(rewardMother.build({ status: 'offered' })),
    ).toContainEqual({ value: 'paused', label: 'Pause' });
    expect(store.steps(rewardMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, rewardFake } = createStore();
    const reward = rewardMother.build({ status: 'offered' });
    rewardFake.setRewards([reward]);

    await expect(store.move(reward, 'paused')).resolves.toMatchObject({
      status: 'paused',
    });

    expect(rewardFake.getRewards()).toMatchObject([{ status: 'paused' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('add-a-reward', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rewards/catalog-of-rewards/add-a-reward',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRewardRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CatalogOfRewardsStore),
      api: TestBed.inject(ApiClientFake),
      rewardFake: TestBed.inject(RewardRepositoryFake),
    };
  }
});
