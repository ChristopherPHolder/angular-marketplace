import { TestBed } from '@angular/core/testing';
import { RewardRepository } from '@marketplace/entities/reward/data-access';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { provideCatalogOfRewardsFakes } from './provide-catalog-of-rewards-fakes';

describe(provideCatalogOfRewardsFakes, () => {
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
