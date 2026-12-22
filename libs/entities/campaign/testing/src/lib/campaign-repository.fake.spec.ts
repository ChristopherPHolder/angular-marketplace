import { TestBed } from '@angular/core/testing';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import { readCampaign } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  provideCampaignRepositoryFake,
} from './campaign-repository.fake';
import { campaignMother } from './campaign.mother';

describe(CampaignRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCampaignRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCampaignRepositoryFake();

    const created = await repository.create(campaignMother.build());

    expect(fake.getCampaigns()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCampaignRepositoryFake();
    fake.setCampaigns([campaignMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'running' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCampaignRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCampaignRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('campaignMother', () => {
  it('makes complete ones that all differ', () => {
    const all = campaignMother.list(12);

    expect(all.map(readCampaign)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCampaignRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCampaignRepositoryFake()],
  });
  const fake = TestBed.inject(CampaignRepositoryFake);
  fake.setCampaigns(campaignMother.list(5));
  return { fake, repository: TestBed.inject(CampaignRepository) };
}
