import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createMapProviderConnection } from './create-map-provider-connection';

const harbour = mergeConfiguration({
  market: 'harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
      ],
    },
  },
});
const { now } = fixedClock();

describe(createMapProviderConnection, () => {
  it('collects every page', async () => {
    const all = await createMapProviderConnection({ now })
      .account(harbour)
      .all('places');

    expect(all.length).toBeGreaterThan(50);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ results: [], next: null }),
    );

    await account.all('places');

    expect(new URL(requests[0].url).searchParams.get('key')).toBe('secret');
  });

  it('is refused with a key they don’t know', async () => {
    const account = createMapProviderConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('places')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', {
        status: 429,
        headers: { 'Retry-After': 'Mon, 09 Mar 2026 12:00:20 GMT' },
      }),
      Response.json({ results: [], next: null }),
    );

    expect(await account.all('places')).toEqual([]);
    expect(waits).toEqual([20000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ error_message: 'Not today' }, { status: 400 }),
    );

    await expect(account.all('places')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createMapProviderConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('places')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['places'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createMapProviderConnection({ now: clock.now }).account(
        harbour,
      );
      const found = new Map<string, readonly object[]>();
      for (const list of order) {
        found.set(list, await account.all(list));
        clock.advance({ minutes: 50 });
      }
      return lists.map((list) => found.get(list));
    };

    expect(await read(lists.toReversed())).toEqual(await read(lists));
  });

  it('never sees its own key in an answer', async () => {
    const next = 'https://maps.invalid/v3/harbour/places?from=50';
    const { account, requests } = setup(
      Response.json({ results: [], next }),
      Response.json({ results: [], next: null }),
    );

    await account.all('places');

    expect(requests[1].url).toBe(`${next}&key=secret`);
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createMapProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: 'secret',
    now,
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  return { account: connection.account(harbour), requests, waits };
}
