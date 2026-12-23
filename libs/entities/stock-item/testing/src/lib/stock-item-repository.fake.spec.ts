import { TestBed } from '@angular/core/testing';
import { StockItemRepository } from '@marketplace/entities/stock-item/data-access';
import { readStockItem } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  provideStockItemRepositoryFake,
} from './stock-item-repository.fake';
import { stockItemMother } from './stock-item.mother';

describe(StockItemRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createStockItemRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createStockItemRepositoryFake();

    const created = await repository.create(stockItemMother.build());

    expect(fake.getStockItems()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createStockItemRepositoryFake();
    fake.setStockItems([stockItemMother.build({ status: 'available' })]);

    await expect(
      repository.change('demo:1', { status: 'written-off' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'checking' }),
    ).toMatchObject({ status: 'checking' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createStockItemRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createStockItemRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('stockItemMother', () => {
  it('makes complete ones that all differ', () => {
    const all = stockItemMother.list(12);

    expect(all.map(readStockItem)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createStockItemRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideStockItemRepositoryFake()],
  });
  const fake = TestBed.inject(StockItemRepositoryFake);
  fake.setStockItems(stockItemMother.list(5));
  return { fake, repository: TestBed.inject(StockItemRepository) };
}
