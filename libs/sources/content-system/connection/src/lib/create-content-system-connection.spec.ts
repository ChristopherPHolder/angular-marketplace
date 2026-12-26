import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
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
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createContentSystemConnection({ now })
        .account(harbour)
        .all('articles');

      expect(all.length).toBeGreaterThan(30);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(
        Response.json({ data: { items: [], next: null } }),
      );

      yield* account.all('articles');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: 'Bearer secret',
      });
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({
          errors: [{ status: 429, message: 'Busy', retryIn: 4 }],
        }),
        Response.json({ data: { items: [], next: null } }),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('articles'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([4000]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ errors: [{ status: 400, message: 'Not today' }] }),
      );

      expect(yield* Effect.flip(account.all('articles'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect(
    'has the texts of the app, or says that nobody translated them',
    () =>
      Effect.gen(function* () {
        const account = createContentSystemConnection({ now }).account(harbour);

        expect(yield* account.texts('de')).toMatchObject({ Search: 'Suchen' });
        expect(yield* account.texts('tlh')).toBeNull();
      }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createContentSystemConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
