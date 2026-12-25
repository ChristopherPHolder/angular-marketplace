import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createIdentityProviderConnection } from '@marketplace/sources/identity-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createIdentityProviderAuthenticationSource } from './create-identity-provider-authentication-source';

const harbour = mergeConfiguration({ market: 'harbour' });

describe(createIdentityProviderAuthenticationSource, () => {
  it.effect(
    'lets a seller in, with what they may do and whom they sell for',
    () =>
      Effect.gen(function* () {
        const person = yield* setup().signIn({
          email: ' Milo.Brandt@mail.invalid',
          password: 'demo',
        });

        expect(person).toMatchObject({
          id: 'demo:2',
          name: 'Milo Brandt',
          organization: 'Harbour Supply',
          sellerId: 'demo:1',
          secret: 'refresh-1',
        });
        expect(person?.permissions).toContain('selling.sales.manage');
      }),
  );

  it.effect('gives a buyer no permissions', () =>
    Effect.gen(function* () {
      const person = yield* setup().signIn({
        email: 'ada.field@mail.invalid',
        password: 'demo',
      });

      expect(person).toEqual({
        id: 'demo:1',
        name: 'Ada Field',
        permissions: [],
        secret: 'refresh-1',
      });
    }),
  );

  it.effect(
    'knows somebody by the provider’s id when no other system has one',
    () =>
      Effect.gen(function* () {
        const connection = createIdentityProviderConnection({
          now: fixedClock().now,
        });
        const { id } = yield* connection.account(harbour).create('users', {
          status: 'ACTIVE',
          displayName: 'Rike Holm',
          userName: 'rike@mail.invalid',
          phoneNumber: null,
          photo: null,
          userType: 'CUSTOMER',
          locality: null,
          preferredLanguage: 'de',
          bio: null,
        });

        const source = createIdentityProviderAuthenticationSource(
          harbour,
          connection,
        );

        const person = yield* source.signIn({
          email: 'rike@mail.invalid',
          password: 'demo',
        });
        expect(person?.id).toBe(`identity-provider:${id}`);
        expect(yield* source.confirm(`identity-provider:${id}`, 'demo')).toBe(
          true,
        );
      }),
  );

  it.effect('keeps out whoever gets it wrong', () =>
    Effect.gen(function* () {
      expect(
        yield* setup().signIn({
          email: 'ada.field@mail.invalid',
          password: '',
        }),
      ).toBeUndefined();
      expect(
        yield* setup().signIn({
          email: 'nobody@mail.invalid',
          password: 'demo',
        }),
      ).toBeUndefined();
    }),
  );

  it.effect('asks again whether it is still them', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(yield* source.confirm('demo:1', 'demo')).toBe(true);
      expect(yield* source.confirm('demo:1', '')).toBe(false);
      expect(yield* source.confirm('demo:999', 'demo')).toBe(false);
    }),
  );

  it.effect('gives the token back when somebody signs out', () =>
    Effect.gen(function* () {
      const asked: string[] = [];
      const connection = createIdentityProviderConnection({
        fetch: async (input, init) => {
          const request = new Request(input, init);
          asked.push(
            `${new URL(request.url).pathname} ${await request.text()}`,
          );
          return Response.json({});
        },
      });
      const source = createIdentityProviderAuthenticationSource(
        harbour,
        connection,
      );

      yield* source.signOut({
        id: 'demo:1',
        name: 'Ada Field',
        secret: 'refresh-1',
      });
      yield* source.signOut({ id: 'demo:1', name: 'Ada Field' });

      expect(asked).toEqual(['/tenants/harbour/revoke token=refresh-1']);
    }),
  );
});

function setup() {
  return createIdentityProviderAuthenticationSource(
    harbour,
    createIdentityProviderConnection({ now: fixedClock().now }),
  );
}
