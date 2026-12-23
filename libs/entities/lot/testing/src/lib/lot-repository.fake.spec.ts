import { TestBed } from '@angular/core/testing';
import { LotRepository } from '@marketplace/entities/lot/data-access';
import { readLot } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  provideLotRepositoryFake,
} from './lot-repository.fake';
import { lotMother } from './lot.mother';

describe(LotRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createLotRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createLotRepositoryFake();

    const created = await repository.create(lotMother.build());

    expect(fake.getLots()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createLotRepositoryFake();
    fake.setLots([lotMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'sold' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createLotRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createLotRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('lotMother', () => {
  it('makes complete ones that all differ', () => {
    const all = lotMother.list(12);

    expect(all.map(readLot)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createLotRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideLotRepositoryFake()] });
  const fake = TestBed.inject(LotRepositoryFake);
  fake.setLots(lotMother.list(5));
  return { fake, repository: TestBed.inject(LotRepository) };
}
