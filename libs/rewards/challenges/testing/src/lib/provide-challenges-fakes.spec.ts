import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';
import { provideChallengesFakes } from './provide-challenges-fakes';

describe(provideChallengesFakes, () => {
  it('starts with a few campaigns', async () => {
    TestBed.configureTestingModule({
      providers: [provideChallengesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ChallengesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideChallengesFakes({
          campaigns: [campaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CampaignRepositoryFake).getCampaigns()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideChallengesFakes()] });
    TestBed.inject(CampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
