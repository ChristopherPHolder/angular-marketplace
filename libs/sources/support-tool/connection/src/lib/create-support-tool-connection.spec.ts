import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createSupportToolConnection } from './create-support-tool-connection';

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

describe(createSupportToolConnection, () => {
  it('collects every page', async () => {
    const all = await createSupportToolConnection({ now })
      .account(harbour)
      .all('tickets');

    expect(all.length).toBeGreaterThan(40);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(Response.json([]));

    await account.all('tickets');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: `Basic ${btoa('secret:x')}`,
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createSupportToolConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('tickets')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '10' } }),
      Response.json([]),
    );

    expect(await account.all('tickets')).toEqual([]);
    expect(waits).toEqual([10000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ description: 'Not today' }, { status: 400 }),
    );

    await expect(account.all('tickets')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('knows every one of threads that tickets mention', async () => {
    const account = createSupportToolConnection({ now }).account(harbour);
    const known = new Set((await account.all('threads')).map(({ id }) => id));

    const mentioned = (await account.all('tickets')).map(
      (one) => one.thread_id,
    );

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('says so when nobody answers', async () => {
    const account = createSupportToolConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('tickets')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['tickets', 'threads'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createSupportToolConnection({ now: clock.now }).account(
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
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createSupportToolConnection({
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
