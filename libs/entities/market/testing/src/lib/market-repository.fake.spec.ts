import { TestBed } from '@angular/core/testing';
import { MarketRepository } from '@marketplace/entities/market/data-access';
import { readMarket } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  provideMarketRepositoryFake,
} from './market-repository.fake';
import { marketMother } from './market.mother';

describe(MarketRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createMarketRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createMarketRepositoryFake();

    const created = await repository.create(marketMother.build());

    expect(fake.getMarkets()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createMarketRepositoryFake();
    fake.setMarkets([marketMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'maintenance' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'live' })).toMatchObject(
      { status: 'live' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createMarketRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createMarketRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('marketMother', () => {
  it('makes complete ones that all differ', () => {
    const all = marketMother.list(12);

    expect(all.map(readMarket)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createMarketRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideMarketRepositoryFake()],
  });
  const fake = TestBed.inject(MarketRepositoryFake);
  fake.setMarkets(marketMother.list(5));
  return { fake, repository: TestBed.inject(MarketRepository) };
}
