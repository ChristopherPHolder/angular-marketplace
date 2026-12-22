import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createContentSystemConnection } from './create-content-system-connection';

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

describe(createContentSystemConnection, () => {
  it('collects every page', async () => {
    const all = await createContentSystemConnection({ now })
      .account(harbour)
      .all('articles');

    expect(all.length).toBeGreaterThan(30);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ data: { items: [], next: null } }),
    );

    await account.all('articles');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: 'Bearer secret',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createContentSystemConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('articles')).rejects.toMatchObject({
      status: 502,
    });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      Response.json({ errors: [{ status: 429, message: 'Busy', retryIn: 4 }] }),
      Response.json({ data: { items: [], next: null } }),
    );

    expect(await account.all('articles')).toEqual([]);
    expect(waits).toEqual([4000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ errors: [{ status: 400, message: 'Not today' }] }),
    );

    await expect(account.all('articles')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createContentSystemConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('articles')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['articles', 'selections'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createContentSystemConnection({ now: clock.now }).account(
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

  it('has the texts of the app, or says that nobody translated them', async () => {
    const account = createContentSystemConnection({ now }).account(harbour);

    expect(await account.texts('de')).toMatchObject({ Search: 'Suchen' });
    expect(await account.texts('tlh')).toBeNull();
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createContentSystemConnection({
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
