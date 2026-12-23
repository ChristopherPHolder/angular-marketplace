import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { LandingPagesStore } from './landing-pages-store';

describe(LandingPagesStore, () => {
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
      store.steps(marketingCampaignMother.build({ status: 'scheduled' })),
    ).toContainEqual({ value: 'running', label: 'Start' });
    expect(
      store.steps(marketingCampaignMother.build({ status: 'draft' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, marketingCampaignFake } = createStore();
    const marketingCampaign = marketingCampaignMother.build({
      status: 'scheduled',
    });
    marketingCampaignFake.setMarketingCampaigns([marketingCampaign]);

    await expect(
      store.move(marketingCampaign, 'running'),
    ).resolves.toMatchObject({ status: 'running' });

    expect(marketingCampaignFake.getMarketingCampaigns()).toMatchObject([
      { status: 'running' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMarketingCampaignRepositoryFake(),
        provideArticleRepositoryFake(),
        provideSegmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LandingPagesStore),
      marketingCampaignFake: TestBed.inject(MarketingCampaignRepositoryFake),
    };
  }
});
