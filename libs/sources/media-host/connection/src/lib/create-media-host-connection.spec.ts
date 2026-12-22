import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createMediaHostConnection } from './create-media-host-connection';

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

describe(createMediaHostConnection, () => {
  it('collects every page', async () => {
    const all = await createMediaHostConnection({ now })
      .account(harbour)
      .all('assets');

    expect(all.length).toBeGreaterThan(40);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(Response.json({ resources: [] }));

    await account.all('assets');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: `Basic ${btoa('harbour:secret')}`,
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createMediaHostConnection({ now, key: 'guessed' }).account(
      harbour,
    );

    await expect(account.all('assets')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', {
        status: 429,
        headers: { 'Retry-After-Ms': '1500' },
      }),
      Response.json({ resources: [] }),
    );

    expect(await account.all('assets')).toEqual([]);
    expect(waits).toEqual([1500]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ error: { message: 'Not today' } }, { status: 400 }),
    );

    await expect(account.all('assets')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createMediaHostConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('assets')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['assets'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createMediaHostConnection({ now: clock.now }).account(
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

  it('hands out a place for one file, and forgets it again', async () => {
    const account = createMediaHostConnection({ now }).account(harbour);

    const { ticket, expires_ms } = await account.announce({
      filename: 'pier.jpg',
      mime: 'image/jpeg',
      bytes: 5_000,
    });

    expect(expires_ms).toBe(Date.parse('2026-03-09T12:15:00Z'));
    expect(await account.arrival(ticket)).toMatchObject({
      state: 'stored',
      mime: 'image/jpeg',
      bytes: 5_000,
    });
    await account.discard(ticket);
    await expect(account.arrival(ticket)).rejects.toMatchObject({
      status: 404,
    });
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createMediaHostConnection({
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
