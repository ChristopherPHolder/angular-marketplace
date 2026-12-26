import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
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
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createSupportToolConnection({ now })
        .account(harbour)
        .all('tickets');

      expect(all.length).toBeGreaterThan(40);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(Response.json([]));

      yield* account.all('tickets');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: `Basic ${btoa('secret:x')}`,
      });
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        new Response('{}', { status: 429, headers: { 'Retry-After': '10' } }),
        Response.json([]),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('tickets'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([10000]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ description: 'Not today' }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.all('tickets'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect('knows every one of threads that tickets mention', () =>
    Effect.gen(function* () {
      const account = createSupportToolConnection({ now }).account(harbour);
      const known = new Set(
        (yield* account.all('threads')).map(({ id }) => id),
      );

      const mentioned = (yield* account.all('tickets')).map(
        (one) => one.thread_id,
      );

      expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createSupportToolConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
