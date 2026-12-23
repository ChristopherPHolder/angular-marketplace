import { TestBed } from '@angular/core/testing';
import { PriceListRepository } from '@marketplace/entities/price-list/data-access';
import { readPriceList } from '@marketplace/entities/price-list/model';
import {
  PriceListRepositoryFake,
  providePriceListRepositoryFake,
} from './price-list-repository.fake';
import { priceListMother } from './price-list.mother';

describe(PriceListRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPriceListRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPriceListRepositoryFake();

    const created = await repository.create(priceListMother.build());

    expect(fake.getPriceLists()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPriceListRepositoryFake();
    fake.setPriceLists([priceListMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'expired' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPriceListRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPriceListRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('priceListMother', () => {
  it('makes complete ones that all differ', () => {
    const all = priceListMother.list(12);

    expect(all.map(readPriceList)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPriceListRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePriceListRepositoryFake()],
  });
  const fake = TestBed.inject(PriceListRepositoryFake);
  fake.setPriceLists(priceListMother.list(5));
  return { fake, repository: TestBed.inject(PriceListRepository) };
}
