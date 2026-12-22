import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Address } from '@marketplace/entities/address/model';
import { AddressLoader } from './address-loader';
import { AddressRepository } from './address-repository';

// Not the mother: that one is built on this library.
const address: Address = {
  id: 'demo:1',
  label: 'Home',
  userId: 'demo:1',
  userName: 'Somebody',
  recipient: 'Ada Field',
  street: '12 Harbour Street',
  postalCode: '10200',
  city: 'Eastmere',
  country: 'AT',
  use: 'delivery',
  preferred: false,
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...address,
    id: `demo:${index + 1}`,
  }));

describe(AddressRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createAddressRepository();
    api.onGet('markets/orbit/addresses', {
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
    const { repository, api } = createAddressRepository();
    const items = [{ id: 'demo:7' }, address];
    api.onGet('markets/orbit/addresses', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([address]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createAddressRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/addresses', ({ params }) => {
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
    const { repository, api } = createAddressRepository();
    api.onPut('markets/orbit/addresses/demo%3A1', ({ body }) => ({
      ...address,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      street: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.street).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { street: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/addresses/demo%3A1' },
    ]);
  });
});

describe(AddressLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createAddressRepository();
    api.onGet('markets/orbit/addresses/demo%3A1', address);
    api.onGet('markets/orbit/addresses/demo%3A2', { ...address, id: 'demo:2' });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(AddressLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createAddressRepository();
    api.onGet('markets/orbit/addresses', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(AddressLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createAddressRepository();
    api.fail('GET', 'markets/orbit/addresses', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(AddressLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createAddressRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(AddressRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
