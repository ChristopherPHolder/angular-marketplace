import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Venue } from '@marketplace/entities/venue/model';
import { VenueLoader } from './venue-loader';
import { VenueRepository } from './venue-repository';

// Not the mother: that one is built on this library.
const venue: Venue = {
  id: 'demo:1',
  status: 'draft',
  name: 'Tidewater Hall',
  kind: 'theatre',
  city: 'Eastmere',
  plan: {
    width: 12,
    depth: 10,
    parts: [
      {
        id: 'A',
        name: 'Stalls',
        kind: 'rows',
        at: { x: 6, y: 5 },
        rows: [
          { name: '1', seats: 6 },
          { name: '2', seats: 8 },
        ],
      },
      {
        id: 'S',
        name: 'Standing',
        kind: 'standing',
        at: { x: 6, y: 9 },
        outline: [
          { x: -4, y: -1 },
          { x: 4, y: -1 },
          { x: 4, y: 1 },
          { x: -4, y: 1 },
        ],
        capacity: 40,
      },
    ],
    landmarks: [
      {
        id: 'stage',
        kind: 'stage',
        at: { x: 6, y: 2 },
        outline: [
          { x: -3, y: -1 },
          { x: 3, y: -1 },
          { x: 3, y: 1 },
          { x: -3, y: 1 },
        ],
      },
    ],
  },
  rooms: ['Main hall'],
  access: ['Step-free entrance'],
  capacity: 60,
  updatedAt: '2026-03-09T12:00:00Z',
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...venue,
    id: `demo:${index + 1}`,
  }));

describe(VenueRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createVenueRepository();
    api.onGet('markets/orbit/venues', {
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
    const { repository, api } = createVenueRepository();
    const items = [{ id: 'demo:7' }, venue];
    api.onGet('markets/orbit/venues', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([venue]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createVenueRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/venues', ({ params }) => {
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
    const { repository, api } = createVenueRepository();
    api.onPut('markets/orbit/venues/demo%3A1', ({ body }) => ({
      ...venue,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      name: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.name).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { name: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/venues/demo%3A1' },
    ]);
  });
});

describe(VenueLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createVenueRepository();
    api.onGet('markets/orbit/venues/demo%3A1', venue);
    api.onGet('markets/orbit/venues/demo%3A2', { ...venue, id: 'demo:2' });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(VenueLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createVenueRepository();
    api.onGet('markets/orbit/venues', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(VenueLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createVenueRepository();
    api.fail('GET', 'markets/orbit/venues', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(VenueLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createVenueRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(VenueRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
