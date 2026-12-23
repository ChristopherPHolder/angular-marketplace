import { TestBed } from '@angular/core/testing';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import { CustomerJourneysStore } from '@marketplace/marketing/customer-journeys/data-access';
import { provideCustomerJourneysFakes } from './provide-customer-journeys-fakes';

describe(provideCustomerJourneysFakes, () => {
  it('starts with a few marketing campaigns', async () => {
    TestBed.configureTestingModule({
      providers: [provideCustomerJourneysFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CustomerJourneysStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerJourneysFakes({
          marketingCampaigns: [marketingCampaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MarketingCampaignRepositoryFake).getMarketingCampaigns(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCustomerJourneysFakes()],
    });
    TestBed.inject(MarketingCampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketingCampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
