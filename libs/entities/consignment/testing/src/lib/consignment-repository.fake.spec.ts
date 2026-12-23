import { TestBed } from '@angular/core/testing';
import { ConsignmentRepository } from '@marketplace/entities/consignment/data-access';
import { readConsignment } from '@marketplace/entities/consignment/model';
import {
  ConsignmentRepositoryFake,
  provideConsignmentRepositoryFake,
} from './consignment-repository.fake';
import { consignmentMother } from './consignment.mother';

describe(ConsignmentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createConsignmentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createConsignmentRepositoryFake();

    const created = await repository.create(consignmentMother.build());

    expect(fake.getConsignments()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createConsignmentRepositoryFake();
    fake.setConsignments([consignmentMother.build({ status: 'offered' })]);

    await expect(
      repository.change('demo:1', { status: 'listed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'accepted' }),
    ).toMatchObject({ status: 'accepted' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createConsignmentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createConsignmentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('consignmentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = consignmentMother.list(12);

    expect(all.map(readConsignment)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createConsignmentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideConsignmentRepositoryFake()],
  });
  const fake = TestBed.inject(ConsignmentRepositoryFake);
  fake.setConsignments(consignmentMother.list(5));
  return { fake, repository: TestBed.inject(ConsignmentRepository) };
}
