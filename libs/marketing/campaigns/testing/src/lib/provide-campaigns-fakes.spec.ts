import { TestBed } from '@angular/core/testing';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';
import { provideCampaignsFakes } from './provide-campaigns-fakes';

describe(provideCampaignsFakes, () => {
  it('starts with a few marketing campaigns', async () => {
    TestBed.configureTestingModule({ providers: [provideCampaignsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CampaignsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCampaignsFakes({
          marketingCampaigns: [marketingCampaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MarketingCampaignRepositoryFake).getMarketingCampaigns(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCampaignsFakes()] });
    TestBed.inject(MarketingCampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketingCampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
