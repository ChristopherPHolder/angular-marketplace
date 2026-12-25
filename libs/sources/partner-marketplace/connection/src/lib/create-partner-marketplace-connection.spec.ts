import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
import { createPartnerMarketplaceConnection } from './create-partner-marketplace-connection';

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

describe(createPartnerMarketplaceConnection, () => {
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createPartnerMarketplaceConnection({ now })
        .account(harbour)
        .all('ads');

      expect(all.length).toBeGreaterThan(60);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(
        Response.json({ results: [], total: 0 }),
      );

      yield* account.all('ads');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: 'Bearer token-1',
      });
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        new Response('{}', { status: 429, headers: { 'Retry-After': '1' } }),
        Response.json({ results: [], total: 0 }),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('ads'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([1000]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json(
          { error: 'refused', errorDescription: 'Not today' },
          { status: 400 },
        ),
      );

      expect(yield* Effect.flip(account.all('ads'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect('knows every one of shops that ads mention', () =>
    Effect.gen(function* () {
      const account = createPartnerMarketplaceConnection({ now }).account(
        harbour,
      );
      const known = new Set((yield* account.all('shops')).map(({ id }) => id));

      const mentioned = (yield* account.all('ads')).map((one) => one.shopId);

      expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
    }),
  );

  it.effect('knows every one of departments that ads mention', () =>
    Effect.gen(function* () {
      const account = createPartnerMarketplaceConnection({ now }).account(
        harbour,
      );
      const known = new Set(
        (yield* account.all('departments')).map(({ id }) => id),
      );

      const mentioned = (yield* account.all('ads')).map(
        (one) => one.departmentId,
      );

      expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
    }),
  );

  it.effect('knows every one of departments that departments mention', () =>
    Effect.gen(function* () {
      const account = createPartnerMarketplaceConnection({ now }).account(
        harbour,
      );
      const known = new Set(
        (yield* account.all('departments')).map(({ id }) => id),
      );

      const mentioned = (yield* account.all('departments')).map(
        (one) => one.parentId,
      );

      expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
    }),
  );

  it.effect('knows every one of ads that bids mention', () =>
    Effect.gen(function* () {
      const account = createPartnerMarketplaceConnection({ now }).account(
        harbour,
      );
      const known = new Set((yield* account.all('ads')).map(({ id }) => id));

      const mentioned = (yield* account.all('bids')).map((one) => one.adId);

      expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
    }),
  );

  it.effect('fetches a new token when the old one ran out', () =>
    Effect.gen(function* () {
      let time = now().getTime();
      const account = createPartnerMarketplaceConnection({
        now: () => new Date(time),
      }).account(harbour);
      const before = yield* account.all('shops');

      time += 2 * 3_600_000;

      expect(yield* account.all('shops')).toEqual(before);
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createPartnerMarketplaceConnection({
    fetch: async (input, init) => {
      if (new URL(String(input)).pathname.endsWith('/token'))
        return Response.json({ accessToken: 'token-1' });
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
