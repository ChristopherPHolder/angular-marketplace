import { TestBed } from '@angular/core/testing';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
} from '@marketplace/entities/marketing-campaign/testing';
import { PlanStore } from '@marketplace/marketing/plan/data-access';
import { providePlanFakes } from './provide-plan-fakes';

describe(providePlanFakes, () => {
  it('starts with a few marketing campaigns', async () => {
    TestBed.configureTestingModule({ providers: [providePlanFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PlanStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePlanFakes({
          marketingCampaigns: [marketingCampaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MarketingCampaignRepositoryFake).getMarketingCampaigns(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePlanFakes()] });
    TestBed.inject(MarketingCampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MarketingCampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
