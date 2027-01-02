// @vitest-environment node
import { keptFor, marketOfShared } from './kept-answers';

const ask = (path: string, headers?: Record<string, string>, method = 'GET') =>
  marketOfShared(new Request(`http://localhost${path}`, { headers, method }));

describe(marketOfShared, () => {
  it.each(['/boats', '/boats/search/results?q=a', '/api/markets/boats/search'])(
    'knows whose kept answer does for %s',
    (path) => {
      expect(ask(path)).toBe('boats');
      expect(ask(path, { cookie: 'visitor=1; XSRF-TOKEN=2' })).toBe('boats');
    },
  );

  it('has an answer made for whoever is signed in, chose something or writes', () => {
    expect(ask('/boats', { cookie: 'visitor=1; session=2' })).toBeUndefined();
    expect(ask('/boats', { cookie: 'language=de' })).toBeUndefined();
    expect(ask('/boats', { authorization: 'Bearer 1' })).toBeUndefined();
    expect(ask('/saved', { 'x-market': 'boats' })).toBeUndefined();
    expect(ask('/boats', {}, 'POST')).toBeUndefined();
  });

  it('leaves the rest of the API alone', () => {
    expect(ask('/api/session')).toBeUndefined();
    expect(ask('/api/markets/boats/orders/demo:1')).toBeUndefined();
  });
});

describe(keptFor, () => {
  const LONG = 'cloudflare-cdn-cache-control';

  it('lets only what went well be kept, and nothing that gives a cookie', () => {
    const cookie = { headers: { 'set-cookie': 'a=b' } };

    expect(keptFor(10, new Response('page')).headers.get(LONG)).toBe(
      'public, max-age=60, stale-while-revalidate=600',
    );
    expect(keptFor(0, new Response('page')).headers.get(LONG)).toBe('no-store');
    expect(
      [new Response(null, { status: 404 }), new Response('a', cookie)].map(
        (response) => keptFor(10, response).headers.get(LONG),
      ),
    ).toEqual(['no-store', 'no-store']);
  });
});
