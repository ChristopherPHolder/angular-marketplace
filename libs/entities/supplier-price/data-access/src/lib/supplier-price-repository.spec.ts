import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { SupplierPriceLoader } from './supplier-price-loader';
import { SupplierPriceRepository } from './supplier-price-repository';

// Not the mother: that one is built on this library.
const supplierPrice: SupplierPrice = {
  id: 'demo:1',
  status: 'asked',
  supplierId: 'demo:1',
  supplierName: 'Somebody',
  itemId: 'demo:1',
  itemName: 'Somebody',
  price: { amount: 4, currency: 'EUR' },
  minimumQuantity: 1,
  deliveryDays: 2,
  preferred: false,
  updatedAt: '2026-03-09T12:00:00Z',
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...supplierPrice,
    id: `demo:${index + 1}`,
  }));

describe(SupplierPriceRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createSupplierPriceRepository();
    api.onGet('markets/orbit/supplier-prices', {
      items: createMany(2),
      total: 9,
      page: 2,
      pageSize: 2,
    });

    const page = await repository.list({
      text: 'comet',
      sort: '-id',
      page: 2,
      filters: { id: 'demo:1' },
    });

    expect(page).toMatchObject({
      items: [{ id: 'demo:1' }, { id: 'demo:2' }],
      total: 9,
    });
    expect(api.reads[0].params).toMatchObject({
      text: 'comet',
      sort: '-id',
      page: 2,
      'filter.id': 'demo:1',
    });
  });

  it('leaves out what came in broken', async () => {
    const { repository, api } = createSupplierPriceRepository();
    const items = [{ id: 'demo:7' }, supplierPrice];
    api.onGet('markets/orbit/supplier-prices', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([supplierPrice]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createSupplierPriceRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/supplier-prices', ({ params }) => {
      const ids = String(params['ids']).split(',');
      return {
        items: all.filter(({ id }) => ids.includes(id)),
        total: 0,
        page: 1,
        pageSize: 50,
      };
    });

    const found = await repository.find([
      'demo:60',
      'demo:99',
      ...all.map(({ id }) => id),
    ]);

    expect(found.slice(0, 2).map(({ id }) => id)).toEqual([
      'demo:60',
      'demo:1',
    ]);
    expect(found).toHaveLength(61);
    expect(api.reads).toHaveLength(2);
  });

  it('sends changes to where it came from', async () => {
    const { repository, api } = createSupplierPriceRepository();
    api.onPut('markets/orbit/supplier-prices/demo%3A1', ({ body }) => ({
      ...supplierPrice,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      supplierId: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.supplierId).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { supplierId: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/supplier-prices/demo%3A1' },
    ]);
  });
});

describe(SupplierPriceLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createSupplierPriceRepository();
    api.onGet('markets/orbit/supplier-prices/demo%3A1', supplierPrice);
    api.onGet('markets/orbit/supplier-prices/demo%3A2', {
      ...supplierPrice,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierPriceLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createSupplierPriceRepository();
    api.onGet('markets/orbit/supplier-prices', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierPriceLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createSupplierPriceRepository();
    api.fail('GET', 'markets/orbit/supplier-prices', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierPriceLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createSupplierPriceRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(SupplierPriceRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
