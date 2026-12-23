import { TestBed } from '@angular/core/testing';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { provideBudgetsFakes } from './provide-budgets-fakes';

describe(provideBudgetsFakes, () => {
  it('starts with a few campaigns', async () => {
    TestBed.configureTestingModule({ providers: [provideBudgetsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BudgetsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBudgetsFakes({
          campaigns: [campaignMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CampaignRepositoryFake).getCampaigns()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBudgetsFakes()] });
    TestBed.inject(CampaignRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CampaignRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
