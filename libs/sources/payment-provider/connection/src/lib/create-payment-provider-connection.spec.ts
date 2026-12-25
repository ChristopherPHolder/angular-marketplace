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
