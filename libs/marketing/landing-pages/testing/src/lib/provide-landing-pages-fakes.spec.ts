import { TestBed } from '@angular/core/testing';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import { LandingPagesStore } from '@marketplace/marketing/landing-pages/data-access';
import { provideLandingPagesFakes } from './provide-landing-pages-fakes';

describe(provideLandingPagesFakes, () => {
  it('starts with a few marketing campaigns', async () => {
    TestBed.configureTestingModule({ providers: [provideLandingPagesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LandingPagesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLandingPagesFakes({
          marketingCampaigns: [marketingCampaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MarketingCampaignRepositoryFake).getMarketingCampaigns(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLandingPagesFakes()] });
    TestBed.inject(MarketingCampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketingCampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
