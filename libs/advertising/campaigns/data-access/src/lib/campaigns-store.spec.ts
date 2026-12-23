import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { CampaignsStore } from './campaigns-store';

describe(CampaignsStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCampaignRepositoryFake(),
        provideMediaAssetRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CampaignsStore),
      campaignFake: TestBed.inject(CampaignRepositoryFake),
    };
  }
});
