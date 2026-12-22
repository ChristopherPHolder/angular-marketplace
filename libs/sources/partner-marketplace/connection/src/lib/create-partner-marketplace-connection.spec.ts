import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceConnection } from './create-partner-marketplace-connection';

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

describe(createPartnerMarketplaceConnection, () => {
  it('collects every page', async () => {
    const all = await createPartnerMarketplaceConnection({ now })
      .account(harbour)
      .all('ads');

    expect(all.length).toBeGreaterThan(60);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ results: [], total: 0 }),
    );

    await account.all('ads');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: 'Bearer token-1',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createPartnerMarketplaceConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('ads')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '1' } }),
      Response.json({ results: [], total: 0 }),
    );

    expect(await account.all('ads')).toEqual([]);
    expect(waits).toEqual([1000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json(
        { error: 'refused', errorDescription: 'Not today' },
        { status: 400 },
      ),
    );

    await expect(account.all('ads')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('knows every one of shops that ads mention', async () => {
    const account = createPartnerMarketplaceConnection({ now }).account(
      harbour,
    );
    const known = new Set((await account.all('shops')).map(({ id }) => id));

    const mentioned = (await account.all('ads')).map((one) => one.shopId);

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('knows every one of departments that ads mention', async () => {
    const account = createPartnerMarketplaceConnection({ now }).account(
      harbour,
    );
    const known = new Set(
      (await account.all('departments')).map(({ id }) => id),
    );

    const mentioned = (await account.all('ads')).map((one) => one.departmentId);

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('knows every one of departments that departments mention', async () => {
    const account = createPartnerMarketplaceConnection({ now }).account(
      harbour,
    );
    const known = new Set(
      (await account.all('departments')).map(({ id }) => id),
    );

    const mentioned = (await account.all('departments')).map(
      (one) => one.parentId,
    );

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('knows every one of ads that bids mention', async () => {
    const account = createPartnerMarketplaceConnection({ now }).account(
      harbour,
    );
    const known = new Set((await account.all('ads')).map(({ id }) => id));

    const mentioned = (await account.all('bids')).map((one) => one.adId);

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

  it('says so when nobody answers', async () => {
    const account = createPartnerMarketplaceConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('ads')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['ads', 'shops', 'departments', 'bids', 'chats'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createPartnerMarketplaceConnection({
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

  it('fetches a new token when the old one ran out', async () => {
    let time = now().getTime();
    const account = createPartnerMarketplaceConnection({
      now: () => new Date(time),
    }).account(harbour);
    const before = await account.all('shops');

    time += 2 * 3_600_000;

    expect(await account.all('shops')).toEqual(before);
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createPartnerMarketplaceConnection({
    fetch: async (input, init) => {
      if (new URL(String(input)).pathname.endsWith('/token'))
        return Response.json({ accessToken: 'token-1' });
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: 'secret',
    now,
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  return { account: connection.account(harbour), requests, waits };
}
