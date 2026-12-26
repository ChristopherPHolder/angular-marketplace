import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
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
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createPaymentProviderConnection({ now })
        .account(harbour)
        .all('charges');

      expect(all.length).toBeGreaterThan(100);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(
        Response.json({ data: [], has_more: false }),
      );

      yield* account.all('charges');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: `Basic ${btoa('secret:')}`,
      });
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json(
          { error: { type: 'invalid_request', message: 'Not today' } },
          { status: 400 },
        ),
      );

      expect(yield* Effect.flip(account.all('charges'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect(
    'sends the same key again when it has to try twice, so nobody pays twice',
    () =>
      Effect.gen(function* () {
        const { account, requests } = setup(
          new Response('{}', { status: 429 }),
          Response.json({ id: 'ch_1' }),
        );

        yield* withoutWaiting(
          account.change('charges', 'ch_1', {} as ChargeInput),
        );

        const keys = requests.map(({ headers }) =>
          headers.get('Idempotency-Key'),
        );
        expect(keys[0]).toMatch(/^[\da-f-]{36}$/);
        expect(keys[1]).toBe(keys[0]);
      }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createPaymentProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
