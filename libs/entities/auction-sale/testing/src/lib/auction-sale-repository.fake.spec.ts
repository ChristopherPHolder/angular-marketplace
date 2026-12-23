import { TestBed } from '@angular/core/testing';
import { AuctionSaleRepository } from '@marketplace/entities/auction-sale/data-access';
import { readAuctionSale } from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleRepositoryFake,
  provideAuctionSaleRepositoryFake,
} from './auction-sale-repository.fake';
import { auctionSaleMother } from './auction-sale.mother';

describe(AuctionSaleRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createAuctionSaleRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createAuctionSaleRepositoryFake();

    const created = await repository.create(auctionSaleMother.build());

    expect(fake.getAuctionSales()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createAuctionSaleRepositoryFake();
    fake.setAuctionSales([auctionSaleMother.build({ status: 'planned' })]);

    await expect(
      repository.change('demo:1', { status: 'closed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createAuctionSaleRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createAuctionSaleRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('auctionSaleMother', () => {
  it('makes complete ones that all differ', () => {
    const all = auctionSaleMother.list(12);

    expect(all.map(readAuctionSale)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createAuctionSaleRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideAuctionSaleRepositoryFake()],
  });
  const fake = TestBed.inject(AuctionSaleRepositoryFake);
  fake.setAuctionSales(auctionSaleMother.list(5));
  return { fake, repository: TestBed.inject(AuctionSaleRepository) };
}
