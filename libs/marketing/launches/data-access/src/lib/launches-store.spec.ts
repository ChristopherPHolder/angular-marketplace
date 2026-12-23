import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { LaunchesStore } from './launches-store';

describe(LaunchesStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(marketingCampaignMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'scheduled', label: 'Schedule again' });
    expect(
      store.steps(marketingCampaignMother.build({ status: 'done' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, marketingCampaignFake } = createStore();
    const marketingCampaign = marketingCampaignMother.build({
      status: 'draft',
    });
    marketingCampaignFake.setMarketingCampaigns([marketingCampaign]);

    await expect(
      store.move(marketingCampaign, 'scheduled'),
    ).resolves.toMatchObject({ status: 'scheduled' });

    expect(marketingCampaignFake.getMarketingCampaigns()).toMatchObject([
      { status: 'scheduled' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMarketingCampaignRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LaunchesStore),
      marketingCampaignFake: TestBed.inject(MarketingCampaignRepositoryFake),
    };
  }
});
