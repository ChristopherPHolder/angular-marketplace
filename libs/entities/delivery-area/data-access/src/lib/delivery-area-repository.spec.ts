import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { DeliveryArea } from '@marketplace/entities/delivery-area/model';
import { DeliveryAreaLoader } from './delivery-area-loader';
import { DeliveryAreaRepository } from './delivery-area-repository';

// Not the mother: that one is built on this library.
const deliveryArea: DeliveryArea = {
  id: 'demo:1',
  status: 'active',
  name: 'Old town',
  postalCodes: ['10200'],
  fee: { amount: 3, currency: 'EUR' },
  leadDays: 1,
  weekdays: ['Monday'],
  sameDay: false,
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...deliveryArea,
    id: `demo:${index + 1}`,
  }));

describe(DeliveryAreaRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createDeliveryAreaRepository();
    api.onGet('markets/orbit/delivery-areas', {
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
    const { repository, api } = createDeliveryAreaRepository();
    const items = [{ id: 'demo:7' }, deliveryArea];
    api.onGet('markets/orbit/delivery-areas', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([deliveryArea]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createDeliveryAreaRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/delivery-areas', ({ params }) => {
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
    const { repository, api } = createDeliveryAreaRepository();
    api.onPut('markets/orbit/delivery-areas/demo%3A1', ({ body }) => ({
      ...deliveryArea,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      name: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.name).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { name: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/delivery-areas/demo%3A1' },
    ]);
  });
});

describe(DeliveryAreaLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createDeliveryAreaRepository();
    api.onGet('markets/orbit/delivery-areas/demo%3A1', deliveryArea);
    api.onGet('markets/orbit/delivery-areas/demo%3A2', {
      ...deliveryArea,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliveryAreaLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createDeliveryAreaRepository();
    api.onGet('markets/orbit/delivery-areas', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliveryAreaLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createDeliveryAreaRepository();
    api.fail('GET', 'markets/orbit/delivery-areas', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(DeliveryAreaLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createDeliveryAreaRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(DeliveryAreaRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
