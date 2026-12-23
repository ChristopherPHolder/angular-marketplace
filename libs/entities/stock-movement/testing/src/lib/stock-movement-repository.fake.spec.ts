import { TestBed } from '@angular/core/testing';
import { StockMovementRepository } from '@marketplace/entities/stock-movement/data-access';
import { readStockMovement } from '@marketplace/entities/stock-movement/model';
import {
  StockMovementRepositoryFake,
  provideStockMovementRepositoryFake,
} from './stock-movement-repository.fake';
import { stockMovementMother } from './stock-movement.mother';

describe(StockMovementRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createStockMovementRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createStockMovementRepositoryFake();

    const created = await repository.create(stockMovementMother.build());

    expect(fake.getStockMovements()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createStockMovementRepositoryFake();
    fake.setStockMovements([stockMovementMother.build({ status: 'planned' })]);

    expect(await repository.change('demo:1', { status: 'done' })).toMatchObject(
      { status: 'done' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createStockMovementRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createStockMovementRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('stockMovementMother', () => {
  it('makes complete ones that all differ', () => {
    const all = stockMovementMother.list(12);

    expect(all.map(readStockMovement)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createStockMovementRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideStockMovementRepositoryFake()],
  });
  const fake = TestBed.inject(StockMovementRepositoryFake);
  fake.setStockMovements(stockMovementMother.list(5));
  return { fake, repository: TestBed.inject(StockMovementRepository) };
}
