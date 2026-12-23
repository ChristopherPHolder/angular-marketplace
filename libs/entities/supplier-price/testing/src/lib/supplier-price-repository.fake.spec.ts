import { TestBed } from '@angular/core/testing';
import { SupplierPriceRepository } from '@marketplace/entities/supplier-price/data-access';
import { readSupplierPrice } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceRepositoryFake,
  provideSupplierPriceRepositoryFake,
} from './supplier-price-repository.fake';
import { supplierPriceMother } from './supplier-price.mother';

describe(SupplierPriceRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSupplierPriceRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSupplierPriceRepositoryFake();

    const created = await repository.create(supplierPriceMother.build());

    expect(fake.getSupplierPrices()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSupplierPriceRepositoryFake();
    fake.setSupplierPrices([supplierPriceMother.build({ status: 'asked' })]);

    await expect(
      repository.change('demo:1', { status: 'agreed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'offered' }),
    ).toMatchObject({ status: 'offered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSupplierPriceRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSupplierPriceRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('supplierPriceMother', () => {
  it('makes complete ones that all differ', () => {
    const all = supplierPriceMother.list(12);

    expect(all.map(readSupplierPrice)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSupplierPriceRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSupplierPriceRepositoryFake()],
  });
  const fake = TestBed.inject(SupplierPriceRepositoryFake);
  fake.setSupplierPrices(supplierPriceMother.list(5));
  return { fake, repository: TestBed.inject(SupplierPriceRepository) };
}
