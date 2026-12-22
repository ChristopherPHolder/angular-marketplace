import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDealerFeedConnection } from './create-dealer-feed-connection';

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

describe(createDealerFeedConnection, () => {
  it('collects every page', async () => {
    const all = await createDealerFeedConnection({ now })
      .account(harbour)
      .all('stock');

    expect(all.length).toBeGreaterThan(0);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(new Response('id;NAME'));

    await account.all('stock');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: `Basic ${btoa('harbour:secret')}`,
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createDealerFeedConnection({ now, key: 'guessed' }).account(
      harbour,
    );

    await expect(account.all('stock')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '30' } }),
      new Response('id;NAME'),
    );

    expect(await account.all('stock')).toEqual([]);
    expect(waits).toEqual([30000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ message: 'Not today' }, { status: 400 }),
    );

    await expect(account.all('stock')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('knows every one of dealers that stock mention', async () => {
    const account = createDealerFeedConnection({ now }).account(harbour);
    const known = new Set((await account.all('dealers')).map(({ id }) => id));

    const mentioned = (await account.all('stock')).map((one) => one.DEALER_NO);

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('says so when nobody answers', async () => {
    const account = createDealerFeedConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('stock')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['stock', 'dealers', 'photos'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createDealerFeedConnection({ now: clock.now }).account(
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

  it('only reads the file again after it changed', async () => {
    const file = () =>
      new Response('id;DEALER_NAME\n7;The Pier', {
        headers: { ETag: '"monday"' },
      });
    const { account, requests } = setup(
      file(),
      new Response(null, { status: 304 }),
    );

    const first = await account.all('dealers');
    const second = await account.all('dealers');

    expect(first).toEqual([{ id: '7', DEALER_NAME: 'The Pier' }]);
    expect(second).toBe(first);
    expect(requests.map(({ headers }) => headers.get('If-None-Match'))).toEqual(
      [null, '"monday"'],
    );
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createDealerFeedConnection({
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
