import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
import { createIdentityProviderConnection } from './create-identity-provider-connection';
import { readClaims } from './claims';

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

describe(createIdentityProviderConnection, () => {
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const all = yield* createIdentityProviderConnection({ now })
        .account(harbour)
        .all('users');

      expect(all.length).toBeGreaterThan(50);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(
        Response.json({ totalResults: 0, Resources: [] }),
      );

      yield* account.all('users');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: 'Bearer secret',
      });
    }),
  );

  it.effect('waits as long as they ask for, and tries again', () =>
    Effect.gen(function* () {
      const { account } = setup(
        new Response('{}', { status: 429, headers: { 'Retry-After': '5' } }),
        Response.json({ totalResults: 0, Resources: [] }),
      );

      const { answer, waits } = yield* withoutWaiting(account.all('users'));

      expect(answer).toEqual([]);
      expect(waits).toEqual([5000]);
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ detail: 'Not today' }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.all('users'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect('gives tokens for the right password, and takes them back', () =>
    Effect.gen(function* () {
      const account = createIdentityProviderConnection({ now }).account(
        harbour,
      );

      const tokens = yield* account.signIn('milo.brandt@mail.invalid', 'demo');

      expect(tokens?.refresh_token).toBe('refresh-1');
      expect(readClaims(tokens?.id_token ?? '')).toMatchObject({
        sub: '2',
        external_id: 'demo:2',
        name: 'Milo Brandt',
        seller_id: 'demo:1',
      });
      expect(yield* account.revoke('refresh-1')).toBeUndefined();
    }),
  );

  it.effect('doesn’t say whether it was the name or the password', () =>
    Effect.gen(function* () {
      const account = createIdentityProviderConnection({ now }).account(
        harbour,
      );

      expect(
        yield* account.signIn('nobody@mail.invalid', 'demo'),
      ).toBeUndefined();
      expect(
        yield* account.signIn('milo.brandt@mail.invalid', ''),
      ).toBeUndefined();
    }),
  );

  it.effect('sends a password as a form, never in the address', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(Response.json({ id_token: '' }));

      yield* account.signIn('ada@mail.invalid', 'a & b', 'openid');

      expect(requests[0].url).toBe(
        'https://identity.invalid/tenants/harbour/token',
      );
      expect(requests[0].headers.get('Content-Type')).toContain(
        'application/x-www-form-urlencoded',
      );
      expect(yield* Effect.promise(() => requests[0].text())).toBe(
        'grant_type=password&scope=openid&username=ada%40mail.invalid&password=a+%26+b',
      );
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createIdentityProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
