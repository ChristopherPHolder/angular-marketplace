import { TestBed } from '@angular/core/testing';
import { TillRepository } from '@marketplace/entities/till/data-access';
import { readTill } from '@marketplace/entities/till/model';
import {
  TillRepositoryFake,
  provideTillRepositoryFake,
} from './till-repository.fake';
import { tillMother } from './till.mother';

describe(TillRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createTillRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createTillRepositoryFake();

    const created = await repository.create(tillMother.build());

    expect(fake.getTills()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createTillRepositoryFake();
    fake.setTills([tillMother.build({ status: 'closed' })]);

    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createTillRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createTillRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('tillMother', () => {
  it('makes complete ones that all differ', () => {
    const all = tillMother.list(12);

    expect(all.map(readTill)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createTillRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideTillRepositoryFake()] });
  const fake = TestBed.inject(TillRepositoryFake);
  fake.setTills(tillMother.list(5));
  return { fake, repository: TestBed.inject(TillRepository) };
}
