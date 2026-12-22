import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createReviewProviderConnection } from './create-review-provider-connection';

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

describe(createReviewProviderConnection, () => {
  it('collects every page', async () => {
    const all = await createReviewProviderConnection({ now })
      .account(harbour)
      .all('reviews');

    expect(all.length).toBeGreaterThan(50);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ results: [], page: 1, pages: 0 }),
    );

    await account.all('reviews');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: 'Token secret',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createReviewProviderConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('reviews')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '5' } }),
      Response.json({ results: [], page: 1, pages: 0 }),
    );

    expect(await account.all('reviews')).toEqual([]);
    expect(waits).toEqual([5000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ message: 'Not today' }, { status: 400 }),
    );

    await expect(account.all('reviews')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createReviewProviderConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('reviews')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['reviews', 'questions'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createReviewProviderConnection({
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

  const connection = createReviewProviderConnection({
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
