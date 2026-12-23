import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ContestsStore } from './contests-store';

describe(ContestsStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('take-part', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'marketing/contests/take-part',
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
        provideMarketingCampaignRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ContestsStore),
      api: TestBed.inject(ApiClientFake),
      marketingCampaignFake: TestBed.inject(MarketingCampaignRepositoryFake),
    };
  }
});
