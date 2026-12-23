import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { LiveShow } from '@marketplace/entities/live-show/model';
import { LiveShowLoader } from './live-show-loader';
import { LiveShowRepository } from './live-show-repository';

// Not the mother: that one is built on this library.
const liveShow: LiveShow = {
  id: 'demo:1',
  status: 'scheduled',
  title: 'Lamps from the attic',
  userId: 'demo:1',
  userName: 'Somebody',
  startsAt: '2026-03-09T12:00:00Z',
  minutes: 15,
  listingIds: ['demo:1'],
  chat: false,
  viewers: 0,
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...liveShow,
    id: `demo:${index + 1}`,
  }));

describe(LiveShowRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createLiveShowRepository();
    api.onGet('markets/orbit/live-shows', {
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
    const { repository, api } = createLiveShowRepository();
    const items = [{ id: 'demo:7' }, liveShow];
    api.onGet('markets/orbit/live-shows', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([liveShow]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createLiveShowRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/live-shows', ({ params }) => {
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
    const { repository, api } = createLiveShowRepository();
    api.onPut('markets/orbit/live-shows/demo%3A1', ({ body }) => ({
      ...liveShow,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      title: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.title).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { title: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/live-shows/demo%3A1' },
    ]);
  });
});

describe(LiveShowLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createLiveShowRepository();
    api.onGet('markets/orbit/live-shows/demo%3A1', liveShow);
    api.onGet('markets/orbit/live-shows/demo%3A2', {
      ...liveShow,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(LiveShowLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createLiveShowRepository();
    api.onGet('markets/orbit/live-shows', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(LiveShowLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createLiveShowRepository();
    api.fail('GET', 'markets/orbit/live-shows', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(LiveShowLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createLiveShowRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(LiveShowRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
