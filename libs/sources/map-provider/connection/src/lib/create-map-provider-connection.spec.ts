import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
import { createMapProviderConnection } from './create-map-provider-connection';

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

describe(createMapProviderConnection, () => {
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createMapProviderConnection({ now })
        .account(harbour)
        .all('places');

      expect(all.length).toBeGreaterThan(50);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(
        Response.json({ results: [], next: null }),
      );

      yield* account.all('places');

      expect(new URL(requests[0].url).searchParams.get('key')).toBe('secret');
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        new Response('{}', {
          status: 429,
          headers: { 'Retry-After': 'Mon, 09 Mar 2026 12:00:20 GMT' },
        }),
        Response.json({ results: [], next: null }),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('places'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([20000]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ error_message: 'Not today' }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.all('places'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect('never sees its own key in an answer', () =>
    Effect.gen(function* () {
      const next = 'https://maps.invalid/v3/harbour/places?from=50';
      const { account, requests } = setup(
        Response.json({ results: [], next }),
        Response.json({ results: [], next: null }),
      );

      yield* account.all('places');

      expect(requests[1].url).toBe(`${next}&key=secret`);
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createMapProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
