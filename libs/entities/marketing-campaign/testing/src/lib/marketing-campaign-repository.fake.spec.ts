import { TestBed } from '@angular/core/testing';
import { MarketingCampaignRepository } from '@marketplace/entities/marketing-campaign/data-access';
import { readMarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  provideMarketingCampaignRepositoryFake,
} from './marketing-campaign-repository.fake';
import { marketingCampaignMother } from './marketing-campaign.mother';

describe(MarketingCampaignRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createMarketingCampaignRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createMarketingCampaignRepositoryFake();

    const created = await repository.create(marketingCampaignMother.build());

    expect(fake.getMarketingCampaigns()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createMarketingCampaignRepositoryFake();
    fake.setMarketingCampaigns([
      marketingCampaignMother.build({ status: 'draft' }),
    ]);

    await expect(
      repository.change('demo:1', { status: 'running' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'scheduled' }),
    ).toMatchObject({ status: 'scheduled' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createMarketingCampaignRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createMarketingCampaignRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('marketingCampaignMother', () => {
  it('makes complete ones that all differ', () => {
    const all = marketingCampaignMother.list(12);

    expect(all.map(readMarketingCampaign)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createMarketingCampaignRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideMarketingCampaignRepositoryFake()],
  });
  const fake = TestBed.inject(MarketingCampaignRepositoryFake);
  fake.setMarketingCampaigns(marketingCampaignMother.list(5));
  return { fake, repository: TestBed.inject(MarketingCampaignRepository) };
}
