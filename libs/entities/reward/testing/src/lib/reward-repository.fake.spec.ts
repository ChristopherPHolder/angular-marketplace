import { TestBed } from '@angular/core/testing';
import { RewardRepository } from '@marketplace/entities/reward/data-access';
import { readReward } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  provideRewardRepositoryFake,
} from './reward-repository.fake';
import { rewardMother } from './reward.mother';

describe(RewardRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRewardRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRewardRepositoryFake();

    const created = await repository.create(rewardMother.build());

    expect(fake.getRewards()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRewardRepositoryFake();
    fake.setRewards([rewardMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'offered' }),
    ).toMatchObject({ status: 'offered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createRewardRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRewardRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('rewardMother', () => {
  it('makes complete ones that all differ', () => {
    const all = rewardMother.list(12);

    expect(all.map(readReward)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRewardRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideRewardRepositoryFake()],
  });
  const fake = TestBed.inject(RewardRepositoryFake);
  fake.setRewards(rewardMother.list(5));
  return { fake, repository: TestBed.inject(RewardRepository) };
}
