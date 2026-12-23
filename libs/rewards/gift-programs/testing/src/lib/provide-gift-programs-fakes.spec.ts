import { TestBed } from '@angular/core/testing';
import { RewardRepository } from '@marketplace/entities/reward/data-access';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import { provideGiftProgramsFakes } from './provide-gift-programs-fakes';

describe(provideGiftProgramsFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGiftProgramsFakes({
          rewards: [rewardMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RewardRepositoryFake).getRewards()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideGiftProgramsFakes()] });
    TestBed.inject(RewardRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RewardRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
