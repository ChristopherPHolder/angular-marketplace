import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { PurchaseOrderLoader } from './purchase-order-loader';
import { PurchaseOrderRepository } from './purchase-order-repository';

// Not the mother: that one is built on this library.
const purchaseOrder: PurchaseOrder = {
  id: 'demo:1',
  status: 'draft',
  number: 'B-6001',
  supplierId: 'demo:1',
  supplierName: 'Somebody',
  orderedById: 'demo:1',
  orderedByName: 'Somebody',
  lines: [
    {
      itemId: 'demo:1',
      itemName: 'Somebody',
      quantity: 5,
      received: 0,
      price: { amount: 4, currency: 'EUR' },
    },
  ],
  total: { amount: 80, currency: 'EUR' },
  expectedAt: '2026-03-09T12:00:00Z',
  createdAt: '2026-03-09T12:00:00Z',
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...purchaseOrder,
    id: `demo:${index + 1}`,
  }));

describe(PurchaseOrderRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createPurchaseOrderRepository();
    api.onGet('markets/orbit/purchase-orders', {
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
    const { repository, api } = createPurchaseOrderRepository();
    const items = [{ id: 'demo:7' }, purchaseOrder];
    api.onGet('markets/orbit/purchase-orders', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([purchaseOrder]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createPurchaseOrderRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/purchase-orders', ({ params }) => {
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
    const { repository, api } = createPurchaseOrderRepository();
    api.onPut('markets/orbit/purchase-orders/demo%3A1', ({ body }) => ({
      ...purchaseOrder,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      supplierId: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.supplierId).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { supplierId: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/purchase-orders/demo%3A1' },
    ]);
  });
});

describe(PurchaseOrderLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createPurchaseOrderRepository();
    api.onGet('markets/orbit/purchase-orders/demo%3A1', purchaseOrder);
    api.onGet('markets/orbit/purchase-orders/demo%3A2', {
      ...purchaseOrder,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(PurchaseOrderLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createPurchaseOrderRepository();
    api.onGet('markets/orbit/purchase-orders', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(PurchaseOrderLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createPurchaseOrderRepository();
    api.fail('GET', 'markets/orbit/purchase-orders', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(PurchaseOrderLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createPurchaseOrderRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(PurchaseOrderRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
