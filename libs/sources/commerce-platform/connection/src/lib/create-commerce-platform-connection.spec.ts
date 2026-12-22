import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createCommercePlatformConnection } from './create-commerce-platform-connection';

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

describe(createCommercePlatformConnection, () => {
  it('collects every page', async () => {
    const all = await createCommercePlatformConnection({ now })
      .account(harbour)
      .all('products');

    expect(all.length).toBeGreaterThan(50);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ data: [], page_info: { next_cursor: null } }),
    );

    await account.all('products');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      'x-shop-token': 'secret',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createCommercePlatformConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('products')).rejects.toMatchObject({
      status: 502,
    });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '2' } }),
      Response.json({ data: [], page_info: { next_cursor: null } }),
    );

    expect(await account.all('products')).toEqual([]);
    expect(waits).toEqual([2000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json(
        { errors: [{ code: 400, message: 'Not today' }] },
        { status: 400 },
      ),
    );

    await expect(account.all('products')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('knows every one of collections that products mention', async () => {
    const account = createCommercePlatformConnection({ now }).account(harbour);
    const known = new Set(
      (await account.all('collections')).map(({ id }) => id),
    );

    const mentioned = (await account.all('products')).map(
      (one) => one.category_id,
    );

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('knows every one of collections that collections mention', async () => {
    const account = createCommercePlatformConnection({ now }).account(harbour);
    const known = new Set(
      (await account.all('collections')).map(({ id }) => id),
    );

    const mentioned = (await account.all('collections')).map(
      (one) => one.parent_id,
    );

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('knows every one of customers that files mention', async () => {
    const account = createCommercePlatformConnection({ now }).account(harbour);
    const known = new Set((await account.all('customers')).map(({ id }) => id));

    const mentioned = (await account.all('files')).map(
      (one) => one.uploaded_by,
    );

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('knows every one of customers that orders mention', async () => {
    const account = createCommercePlatformConnection({ now }).account(harbour);
    const known = new Set((await account.all('customers')).map(({ id }) => id));

    const mentioned = (await account.all('orders')).map(
      (one) => one.customer_id,
    );

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('says so when nobody answers', async () => {
    const account = createCommercePlatformConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('products')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = [
      'products',
      'collections',
      'lookbooks',
      'files',
      'orders',
      'discounts',
      'customers',
    ] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createCommercePlatformConnection({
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

  const connection = createCommercePlatformConnection({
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
