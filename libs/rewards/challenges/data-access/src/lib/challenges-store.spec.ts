import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { provideRewardRepositoryFake } from '@marketplace/entities/reward/testing';
import { ChallengesStore } from './challenges-store';

describe(ChallengesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, campaignFake } = createStore();
    campaignFake.setCampaigns(campaignMother.list(3));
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
      store.steps(campaignMother.build({ status: 'review' })),
    ).toContainEqual({ value: 'running', label: 'Start' });
    expect(store.steps(campaignMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, campaignFake } = createStore();
    const campaign = campaignMother.build({ status: 'review' });
    campaignFake.setCampaigns([campaign]);

    await expect(store.move(campaign, 'running')).resolves.toMatchObject({
      status: 'running',
    });

    expect(campaignFake.getCampaigns()).toMatchObject([{ status: 'running' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'launch-a-challenge',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rewards/challenges/launch-a-challenge',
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
        provideCampaignRepositoryFake(),
        provideRewardRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ChallengesStore),
      api: TestBed.inject(ApiClientFake),
      campaignFake: TestBed.inject(CampaignRepositoryFake),
    };
  }
});
