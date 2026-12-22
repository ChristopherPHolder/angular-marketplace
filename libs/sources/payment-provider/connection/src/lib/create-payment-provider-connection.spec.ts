import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createPaymentProviderConnection } from './create-payment-provider-connection';
import type { ChargeInput } from './charges';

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

describe(createPaymentProviderConnection, () => {
  it('collects every page', async () => {
    const all = await createPaymentProviderConnection({ now })
      .account(harbour)
      .all('charges');

    expect(all.length).toBeGreaterThan(100);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ data: [], has_more: false }),
    );

    await account.all('charges');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: `Basic ${btoa('secret:')}`,
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createPaymentProviderConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('charges')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '1' } }),
      Response.json({ data: [], has_more: false }),
    );

    expect(await account.all('charges')).toEqual([]);
    expect(waits).toEqual([1000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json(
        { error: { type: 'invalid_request', message: 'Not today' } },
        { status: 400 },
      ),
    );

    await expect(account.all('charges')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createPaymentProviderConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('charges')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['charges', 'transfers', 'invoices', 'disputes'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createPaymentProviderConnection({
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

  it('sends the same key again when it has to try twice, so nobody pays twice', async () => {
    const { account, requests } = setup(
      new Response('{}', { status: 429 }),
      Response.json({ id: 'ch_1' }),
    );

    await account.change('charges', 'ch_1', {} as ChargeInput);

    const keys = requests.map(({ headers }) => headers.get('Idempotency-Key'));
    expect(keys[0]).toMatch(/^[\da-f-]{36}$/);
    expect(keys[1]).toBe(keys[0]);
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createPaymentProviderConnection({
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
