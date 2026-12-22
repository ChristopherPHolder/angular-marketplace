import { TestBed } from '@angular/core/testing';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import { ApiClientFake, provideApiClientFake } from './api-client-fake';

describe(ApiClientFake, () => {
  it('answers what the test told it', async () => {
    const { api, fake } = createApi();
    fake.onGet('bag', { lines: 2 });

    await expect(api.get('bag')).resolves.toEqual({ lines: 2 });
  });

  it('can answer from the request', async () => {
    const { api, fake } = createApi();
    fake.onGet('listings', ({ params }) => [`Results for ${params['q']}`]);

    await expect(api.get('listings', { q: 'lamp' })).resolves.toEqual([
      'Results for lamp',
    ]);
  });

  it('says what is missing when a test forgot an answer', async () => {
    const { api, fake } = createApi();
    fake.onGet('bag', {});

    await expect(api.get('listings')).rejects.toThrow(
      'no answer for "GET listings". It knows: GET bag.',
    );
  });

  it('fails on purpose, until told otherwise', async () => {
    const { api, fake } = createApi();
    fake.fail('GET', 'bag', 503, 'Busy');
    await expect(api.get('bag')).rejects.toEqual(new ApiError(503, 'Busy'));

    fake.onGet('bag', { lines: 2 });

    await expect(api.get('bag')).resolves.toEqual({ lines: 2 });
  });

  it('remembers what was sent, apart from what was read', async () => {
    const { api, fake } = createApi();
    fake.onGet('bag', {});

    await api.get('bag');
    await api.put('bag/lines/1', { quantity: 2 });
    await api.delete('bag/lines/2');

    expect(fake.writes).toMatchObject([
      { method: 'PUT', path: 'bag/lines/1', body: { quantity: 2 } },
      { method: 'DELETE', path: 'bag/lines/2' },
    ]);
  });

  function createApi() {
    TestBed.configureTestingModule({ providers: [provideApiClientFake()] });
    return {
      api: TestBed.inject(ApiClient),
      fake: TestBed.inject(ApiClientFake),
    };
  }
});
