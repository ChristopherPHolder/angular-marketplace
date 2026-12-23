import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Supplier } from '@marketplace/entities/supplier/model';
import { SupplierLoader } from './supplier-loader';
import { SupplierRepository } from './supplier-repository';

// Not the mother: that one is built on this library.
const supplier: Supplier = {
  id: 'demo:1',
  status: 'proposed',
  name: 'Alderway Wholesale',
  number: 'L-701',
  contactName: 'Ada Field',
  email: 'ada@mail.invalid',
  street: '12 Harbour Street',
  city: 'Eastmere',
  country: 'AT',
  goods: ['Lamps'],
  minimumOrder: { amount: 50, currency: 'EUR' },
  deliveryDays: 2,
  paymentDays: 7,
  onTime: 70,
  faulty: 0,
  since: '2026-03-09T12:00:00Z',
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...supplier,
    id: `demo:${index + 1}`,
  }));

describe(SupplierRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createSupplierRepository();
    api.onGet('markets/orbit/suppliers', {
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
    const { repository, api } = createSupplierRepository();
    const items = [{ id: 'demo:7' }, supplier];
    api.onGet('markets/orbit/suppliers', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([supplier]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createSupplierRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/suppliers', ({ params }) => {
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
    const { repository, api } = createSupplierRepository();
    api.onPut('markets/orbit/suppliers/demo%3A1', ({ body }) => ({
      ...supplier,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      name: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.name).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { name: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/suppliers/demo%3A1' },
    ]);
  });
});

describe(SupplierLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createSupplierRepository();
    api.onGet('markets/orbit/suppliers/demo%3A1', supplier);
    api.onGet('markets/orbit/suppliers/demo%3A2', {
      ...supplier,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createSupplierRepository();
    api.onGet('markets/orbit/suppliers', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createSupplierRepository();
    api.fail('GET', 'markets/orbit/suppliers', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(SupplierLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createSupplierRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(SupplierRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
