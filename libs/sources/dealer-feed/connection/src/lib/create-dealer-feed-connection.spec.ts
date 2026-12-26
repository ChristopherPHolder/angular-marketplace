import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
import { createDealerFeedConnection } from './create-dealer-feed-connection';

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

describe(createDealerFeedConnection, () => {
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createDealerFeedConnection({ now })
        .account(harbour)
        .all('stock');

      expect(all.length).toBeGreaterThan(0);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(new Response('id;NAME'));

      yield* account.all('stock');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: `Basic ${btoa('harbour:secret')}`,
      });
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        new Response('{}', { status: 429, headers: { 'Retry-After': '30' } }),
        new Response('id;NAME'),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('stock'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([30000]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ message: 'Not today' }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.all('stock'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect('knows every one of dealers that stock mention', () =>
    Effect.gen(function* () {
      const account = createDealerFeedConnection({ now }).account(harbour);
      const known = new Set(
        (yield* account.all('dealers')).map(({ id }) => id),
      );

      const mentioned = (yield* account.all('stock')).map(
        (one) => one.DEALER_NO,
      );

      expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
    }),
  );

  it.effect('only reads the file again after it changed', () =>
    Effect.gen(function* () {
      const file = () =>
        new Response('id;DEALER_NAME\n7;The Pier', {
          headers: { ETag: '"monday"' },
        });
      const { account, requests } = setup(
        file(),
        new Response(null, { status: 304 }),
      );

      const first = yield* account.all('dealers');
      const second = yield* account.all('dealers');

      expect(first).toEqual([{ id: '7', DEALER_NAME: 'The Pier' }]);
      expect(second).toBe(first);
      expect(
        requests.map(({ headers }) => headers.get('If-None-Match')),
      ).toEqual([null, '"monday"']);
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createDealerFeedConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
