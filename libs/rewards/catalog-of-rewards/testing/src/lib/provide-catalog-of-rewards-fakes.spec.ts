import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RewardRepository } from '@marketplace/entities/reward/data-access';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import { provideCatalogOfRewardsFakes } from './provide-catalog-of-rewards-fakes';

describe(provideCatalogOfRewardsFakes, () => {
  it('starts with a few rewards', async () => {
    TestBed.configureTestingModule({
      providers: [provideCatalogOfRewardsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CatalogOfRewardsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogOfRewardsFakes({
          rewards: [rewardMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RewardRepositoryFake).getRewards()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCatalogOfRewardsFakes()],
    });
    TestBed.inject(RewardRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RewardRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
