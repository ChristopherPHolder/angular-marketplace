import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { BudgetsStore } from './budgets-store';

describe(BudgetsStore, () => {
  it('pauses a campaign without money, and says so', async () => {
    const { store, campaignFake } = createStore();
    const campaign = campaignMother.build({
      status: 'running',
      budget: { amount: 100, currency: 'EUR' },
      spent: { amount: 95, currency: 'EUR' },
    });
    campaignFake.set([campaign]);

    const running = await store.spend(campaign, 2);
    expect(running.status).toBe('running');
    await store.spend(running, 3);

    expect(campaignFake.all()).toMatchObject([
      { status: 'paused', spent: { amount: 100 } },
    ]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'campaign.budget-spent' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCampaignRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BudgetsStore),
      campaignFake: TestBed.inject(CampaignRepositoryFake),
    };
  }
});
