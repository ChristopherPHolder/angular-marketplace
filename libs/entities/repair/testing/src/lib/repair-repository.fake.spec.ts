import { TestBed } from '@angular/core/testing';
import { RepairRepository } from '@marketplace/entities/repair/data-access';
import { readRepair } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  provideRepairRepositoryFake,
} from './repair-repository.fake';
import { repairMother } from './repair.mother';

describe(RepairRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRepairRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRepairRepositoryFake();

    const created = await repository.create(repairMother.build());

    expect(fake.getRepairs()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRepairRepositoryFake();
    fake.setRepairs([repairMother.build({ status: 'received' })]);

    await expect(
      repository.change('demo:1', { status: 'working' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'diagnosed' }),
    ).toMatchObject({ status: 'diagnosed' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createRepairRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRepairRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('repairMother', () => {
  it('makes complete ones that all differ', () => {
    const all = repairMother.list(12);

    expect(all.map(readRepair)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRepairRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideRepairRepositoryFake()],
  });
  const fake = TestBed.inject(RepairRepositoryFake);
  fake.setRepairs(repairMother.list(5));
  return { fake, repository: TestBed.inject(RepairRepository) };
}
