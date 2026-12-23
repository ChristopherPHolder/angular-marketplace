import { TestBed } from '@angular/core/testing';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { provideBoostsFakes } from './provide-boosts-fakes';

describe(provideBoostsFakes, () => {
  it('starts with a few campaigns', async () => {
    TestBed.configureTestingModule({
      providers: [provideBoostsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BoostsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBoostsFakes({
          campaigns: [campaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CampaignRepositoryFake).getCampaigns()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBoostsFakes()] });
    TestBed.inject(CampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
