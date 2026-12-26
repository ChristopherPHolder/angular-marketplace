import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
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
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createMediaHostConnection({ now })
        .account(harbour)
        .all('assets');

      expect(all.length).toBeGreaterThan(40);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(Response.json({ resources: [] }));

      yield* account.all('assets');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: `Basic ${btoa('harbour:secret')}`,
      });
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        new Response('{}', {
          status: 429,
          headers: { 'Retry-After-Ms': '1500' },
        }),
        Response.json({ resources: [] }),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('assets'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([1500]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ error: { message: 'Not today' } }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.all('assets'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect('hands out a place for one file, and forgets it again', () =>
    Effect.gen(function* () {
      const account = createMediaHostConnection({ now }).account(harbour);

      const { ticket, expires_ms } = yield* account.announce({
        filename: 'pier.jpg',
        mime: 'image/jpeg',
        bytes: 5_000,
      });

      expect(expires_ms).toBe(Date.parse('2026-03-09T12:15:00Z'));
      expect(yield* account.arrival(ticket)).toMatchObject({
        state: 'stored',
        mime: 'image/jpeg',
        bytes: 5_000,
      });
      yield* account.discard(ticket);
      expect(yield* Effect.flip(account.arrival(ticket))).toMatchObject({
        _tag: 'NotFound',
      });
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createMediaHostConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
