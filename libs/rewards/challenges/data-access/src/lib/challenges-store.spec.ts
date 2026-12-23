import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { provideRewardRepositoryFake } from '@marketplace/entities/reward/testing';
import { ChallengesStore } from './challenges-store';

describe(ChallengesStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, campaignFake } = createStore();
    campaignFake.setCampaigns(campaignMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.campaigns(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.campaigns(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCampaignRepositoryFake(),
        provideRewardRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ChallengesStore),
      campaignFake: TestBed.inject(CampaignRepositoryFake),
    };
  }
});
