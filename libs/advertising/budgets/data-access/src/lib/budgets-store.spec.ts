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

  it('counts the ones that fit', async () => {
    const { store, campaignFake } = createStore();
    campaignFake.setCampaigns(campaignMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('pauses a campaign without money, and says so', async () => {
    const { store, campaignFake } = createStore();
    const campaign = campaignMother.build({
      status: 'running',
      budget: { amount: 100, currency: 'EUR' },
      spent: { amount: 95, currency: 'EUR' },
    });
    campaignFake.setCampaigns([campaign]);

    const running = await store.spend(campaign, 2);
    expect(running.status).toBe('running');
    await store.spend(running, 3);

    expect(campaignFake.getCampaigns()).toMatchObject([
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
