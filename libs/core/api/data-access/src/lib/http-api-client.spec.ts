import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { DOCUMENT, REQUEST } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import { HttpApiClient } from './http-api-client';
import { provideApi } from './provide-api';

describe(HttpApiClient, () => {
  it('asks our own backend, and leaves out empty parameters', async () => {
    const { api, backend } = createApi();

    const listings = api.get('listings', { q: 'lamp', page: undefined });
    backend.expectOne('/api/listings?q=lamp').flush([{ id: 'demo:1' }]);

    await expect(listings).resolves.toEqual([{ id: 'demo:1' }]);
  });

  it('sends the same request made twice at once only once', async () => {
    const { api, backend } = createApi();

    const both = Promise.all([api.get('bag'), api.get('bag')]);
    backend.expectOne('/api/bag').flush({ lines: 2 });

    await expect(both).resolves.toEqual([{ lines: 2 }, { lines: 2 }]);
  });

  it('asks again after a change, even when an older answer is on its way', async () => {
    const { api, backend } = createApi();
    const before = api.get('bag');
    const stale = backend.expectOne('/api/bag');
    const change = api.put('bag/lines/1', { quantity: 2 });
    backend.expectOne('/api/bag/lines/1').flush(null);
    await change;

    const after = api.get('bag');
    backend.expectOne((request) => request !== stale.request).flush('new');
    stale.flush('old');

    await expect(Promise.all([before, after])).resolves.toEqual(['old', 'new']);
  });

  it('uses what was asked for ahead once, and only for a while', async () => {
    const { api, backend } = createApiWithFakeTime();

    api.ahead('search', { q: 'lamp' });
    backend.expectOne('/api/search?q=lamp').flush('early');
    await vi.advanceTimersByTimeAsync(1000);
    await expect(api.get('search', { q: 'lamp' })).resolves.toBe('early');

    const again = api.get('search', { q: 'lamp' });
    backend.expectOne('/api/search?q=lamp').flush('new');
    await expect(again).resolves.toBe('new');

    api.ahead('search', { q: 'lamp' });
    backend.expectOne('/api/search?q=lamp').flush('early');
    await vi.advanceTimersByTimeAsync(60_000);
    void api.get('search', { q: 'lamp' });
    backend.expectOne('/api/search?q=lamp').flush('new');
  });

  it('asks again when what was asked for ahead failed, or something changed', async () => {
    const { api, backend } = createApi();

    api.ahead('search');
    backend
      .expectOne('/api/search')
      .flush(null, { status: 404, statusText: 'Not Found' });
    await new Promise((resolve) => setTimeout(resolve));
    const search = api.get('search');
    backend.expectOne('/api/search').flush('found');
    await expect(search).resolves.toBe('found');

    api.ahead('bag');
    backend.expectOne('/api/bag').flush('old');
    const change = api.put('bag/lines/1');
    backend.expectOne('/api/bag/lines/1').flush(null);
    await change;
    const bag = api.get('bag');
    backend.expectOne('/api/bag').flush('new');
    await expect(bag).resolves.toBe('new');
  });

  it('passes on why the backend refused', async () => {
    const { api, backend } = createApi();

    const offer = api.post('offers', { amount: 0 });
    backend
      .expectOne('/api/offers')
      .flush(
        { message: 'Offer at least 10 euros' },
        { status: 400, statusText: 'Bad Request' },
      );

    await expect(offer).rejects.toEqual(
      new ApiError(400, 'Offer at least 10 euros'),
    );
  });

  it('tries twice more when the backend is busy', async () => {
    const { api, backend } = createApiWithFakeTime();
    const busy = { status: 503, statusText: 'Unavailable' };

    const bag = api.get('bag');
    backend.expectOne('/api/bag').flush(null, busy);
    await vi.advanceTimersByTimeAsync(310);
    backend.expectOne('/api/bag').flush(null, busy);
    await vi.advanceTimersByTimeAsync(610);
    backend.expectOne('/api/bag').flush({ lines: 2 });

    await expect(bag).resolves.toEqual({ lines: 2 });
  });

  it('never repeats a write', async () => {
    const { api, backend } = createApiWithFakeTime();

    const failed = expect(api.post('offers')).rejects.toMatchObject({
      status: 0,
    });
    backend.expectOne('/api/offers').error(new ProgressEvent('error'));
    await failed;
    await vi.advanceTimersByTimeAsync(5000);

    backend.expectNone('/api/offers');
  });

  it('proves that a write comes from our own page', () => {
    const { api, backend } = createApi();
    TestBed.inject(DOCUMENT).cookie = 'XSRF-TOKEN=random';

    api.post('offers');

    const { request } = backend.expectOne('/api/offers');
    expect(request.headers.get('X-XSRF-TOKEN')).toBe('random');
  });

  it('asks as the visitor while rendering on the server', () => {
    TestBed.overrideProvider(REQUEST, {
      useValue: { headers: new Headers({ cookie: 'session=ada' }) },
    });
    const { api, backend } = createApi();

    api.get('bag');

    const { request } = backend.expectOne('/api/bag');
    expect(request.headers.get('cookie')).toBe('session=ada');
  });

  function createApiWithFakeTime() {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    return createApi();
  }

  function createApi() {
    TestBed.configureTestingModule({
      providers: [provideApi(), provideHttpClientTesting()],
    });
    return {
      api: TestBed.inject(ApiClient),
      backend: TestBed.inject(HttpTestingController),
    };
  }
});
