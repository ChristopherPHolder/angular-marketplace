import { TestBed } from '@angular/core/testing';
import { CreativesStore } from '@marketplace/advertising/creatives/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { provideCreativesFakes } from './provide-creatives-fakes';

describe(provideCreativesFakes, () => {
  it('starts with a few campaigns', async () => {
    TestBed.configureTestingModule({
      providers: [provideCreativesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CreativesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCreativesFakes({
          campaigns: [campaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CampaignRepositoryFake).getCampaigns()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCreativesFakes()] });
    TestBed.inject(CampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
