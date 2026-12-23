import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import { ContestsStore } from '@marketplace/marketing/contests/data-access';
import { provideContestsFakes } from './provide-contests-fakes';

describe(provideContestsFakes, () => {
  it('starts with a few marketing campaigns', async () => {
    TestBed.configureTestingModule({
      providers: [provideContestsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ContestsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideContestsFakes({
          marketingCampaigns: [marketingCampaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MarketingCampaignRepositoryFake).getMarketingCampaigns(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideContestsFakes()] });
    TestBed.inject(MarketingCampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketingCampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
