import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Shipment } from '@marketplace/entities/shipment/model';
import { ShipmentLoader } from './shipment-loader';
import { ShipmentRepository } from './shipment-repository';

// Not the mother: that one is built on this library.
const shipment: Shipment = {
  id: 'demo:1',
  status: 'preparing',
  trackingNumber: 'TR 4410 220',
  orderId: 'demo:1',
  orderName: 'Somebody',
  carrier: 'Swift Parcel',
  direction: 'outbound',
  fromAddressId: 'demo:1',
  fromAddressName: 'Somebody',
  toAddressId: 'demo:1',
  toAddressName: 'Somebody',
  weight: 1,
  parcels: 1,
  events: [
    { at: '2026-03-09T12:00:00Z', place: 'Eastmere', text: 'Picked up' },
  ],
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...shipment,
    id: `demo:${index + 1}`,
  }));

describe(ShipmentRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createShipmentRepository();
    api.onGet('markets/orbit/shipments', {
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
    const { repository, api } = createShipmentRepository();
    const items = [{ id: 'demo:7' }, shipment];
    api.onGet('markets/orbit/shipments', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([shipment]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createShipmentRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/shipments', ({ params }) => {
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
    const { repository, api } = createShipmentRepository();
    api.onPut('markets/orbit/shipments/demo%3A1', ({ body }) => ({
      ...shipment,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      trackingNumber: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.trackingNumber).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { trackingNumber: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/shipments/demo%3A1' },
    ]);
  });
});

describe(ShipmentLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createShipmentRepository();
    api.onGet('markets/orbit/shipments/demo%3A1', shipment);
    api.onGet('markets/orbit/shipments/demo%3A2', {
      ...shipment,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(ShipmentLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createShipmentRepository();
    api.onGet('markets/orbit/shipments', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(ShipmentLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createShipmentRepository();
    api.fail('GET', 'markets/orbit/shipments', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(ShipmentLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createShipmentRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(ShipmentRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
