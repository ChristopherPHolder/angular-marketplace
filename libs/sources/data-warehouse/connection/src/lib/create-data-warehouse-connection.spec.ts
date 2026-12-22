import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDataWarehouseConnection } from './create-data-warehouse-connection';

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

describe(createDataWarehouseConnection, () => {
  it('collects every page', async () => {
    const all = await createDataWarehouseConnection({ now })
      .account(harbour)
      .all('metrics');

    expect(all.length).toBeGreaterThan(0);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ id: 'job-1', state: 'DONE', columns: [], rows: [] }),
    );

    await account.all('metrics');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: 'Bearer secret',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createDataWarehouseConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('metrics')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '3' } }),
      Response.json({ id: 'job-1', state: 'DONE', columns: [], rows: [] }),
    );

    expect(await account.all('metrics')).toEqual([]);
    expect(waits).toEqual([3000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ reason: 'Not today' }, { status: 400 }),
    );

    await expect(account.all('metrics')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createDataWarehouseConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('metrics')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['metrics'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createDataWarehouseConnection({ now: clock.now }).account(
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

  it('looks again, a little later each time, until the answer is there', async () => {
    const running = () => Response.json({ id: 'job-7', state: 'RUNNING' });
    const { account, requests, waits } = setup(
      running(),
      running(),
      Response.json({
        id: 'job-7',
        state: 'DONE',
        columns: ['id', 'label'],
        rows: [['m1', 'Visits']],
      }),
    );

    expect(await account.all('metrics')).toEqual([
      { id: 'm1', label: 'Visits' },
    ]);
    expect(waits).toEqual([50, 100]);
    expect(requests[2].url).toBe(
      'https://warehouse.invalid/v1/harbour/jobs/job-7',
    );
  });

  it('gives up when it takes too long', async () => {
    const { account } = setup(
      ...Array.from({ length: 9 }, () =>
        Response.json({ id: 'job-7', state: 'RUNNING' }),
      ),
    );

    await expect(account.all('metrics')).rejects.toMatchObject({ status: 503 });
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createDataWarehouseConnection({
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
