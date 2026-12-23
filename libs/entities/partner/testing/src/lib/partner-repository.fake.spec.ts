import { TestBed } from '@angular/core/testing';
import { PartnerRepository } from '@marketplace/entities/partner/data-access';
import { readPartner } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  providePartnerRepositoryFake,
} from './partner-repository.fake';
import { partnerMother } from './partner.mother';

describe(PartnerRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPartnerRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPartnerRepositoryFake();

    const created = await repository.create(partnerMother.build());

    expect(fake.getPartners()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPartnerRepositoryFake();
    fake.setPartners([partnerMother.build({ status: 'applied' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPartnerRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPartnerRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('partnerMother', () => {
  it('makes complete ones that all differ', () => {
    const all = partnerMother.list(12);

    expect(all.map(readPartner)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPartnerRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePartnerRepositoryFake()],
  });
  const fake = TestBed.inject(PartnerRepositoryFake);
  fake.setPartners(partnerMother.list(5));
  return { fake, repository: TestBed.inject(PartnerRepository) };
}
