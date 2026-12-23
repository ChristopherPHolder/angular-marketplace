import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { PlanStore } from './plan-store';

describe(PlanStore, () => {
  it('lists again after something was removed', async () => {
    const { store, marketingCampaignFake } = createStore();
    marketingCampaignFake.setMarketingCampaigns(
      marketingCampaignMother.list(3),
    );
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, marketingCampaignFake } = createStore();
    marketingCampaignFake.setMarketingCampaigns(
      marketingCampaignMother.list(4),
    );

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMarketingCampaignRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PlanStore),
      marketingCampaignFake: TestBed.inject(MarketingCampaignRepositoryFake),
    };
  }
});
