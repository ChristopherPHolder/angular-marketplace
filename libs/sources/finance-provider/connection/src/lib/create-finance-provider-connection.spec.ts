import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createFinanceProviderConnection } from './create-finance-provider-connection';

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

describe(createFinanceProviderConnection, () => {
  it('collects every page', async () => {
    const all = await createFinanceProviderConnection({ now })
      .account(harbour)
      .all('proposals');

    expect(all.length).toBeGreaterThan(20);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(Response.json({ items: [] }));

    await account.all('proposals');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      'x-partner': 'harbour',
      'x-signature': expect.stringMatching(/^[\da-f]{64}$/),
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createFinanceProviderConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('proposals')).rejects.toMatchObject({
      status: 502,
    });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '4' } }),
      Response.json({ items: [] }),
    );

    expect(await account.all('proposals')).toEqual([]);
    expect(waits).toEqual([4000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json(
        {
          type: 'about:blank',
          title: 'Refused',
          status: 400,
          detail: 'Not today',
        },
        { status: 400 },
      ),
    );

    await expect(account.all('proposals')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createFinanceProviderConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('proposals')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['proposals', 'advances'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createFinanceProviderConnection({
        now: clock.now,
      }).account(harbour);
      const found = new Map<string, readonly object[]>();
      for (const list of order) {
        found.set(list, await account.all(list));
        clock.advance({ minutes: 50 });
      }
      return lists.map((list) => found.get(list));
    };

    expect(await read(lists.toReversed())).toEqual(await read(lists));
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createFinanceProviderConnection({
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
