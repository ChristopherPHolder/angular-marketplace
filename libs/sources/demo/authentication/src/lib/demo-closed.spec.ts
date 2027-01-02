// @vitest-environment node
import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { memoryStorage } from '@marketplace/toolkit/storage';
import { createDemoAuthenticationSource } from './create-demo-authentication-source';
import { hashPassword, isPasswordOf } from './password';

const market = mergeConfiguration({ market: 'harbour', name: 'Harbour' });
const admin = { email: 'boss@shop.example', password: 'a long secret' };
const newcomer = {
  name: 'Sam Reed',
  email: 'sam@shop.example',
  password: 'correct horse battery',
};

describe('a demo that is closed', () => {
  it.effect('lets none of the people of the demo in', () =>
    Effect.gen(function* () {
      const { source } = setup();

      const person = yield* source.signIn({
        email: 'noor.vale@mail.invalid',
        password: 'demo',
      });

      expect(person).toBeUndefined();
    }),
  );

  it.effect('lets the admin in with their password, as staff', () =>
    Effect.gen(function* () {
      const { source } = setup();

      expect(
        yield* source.signIn({ ...admin, password: 'demo' }),
      ).toBeUndefined();
      expect(yield* source.signIn(admin)).toMatchObject({ role: 'staff' });
    }),
  );

  it.effect('sends the code instead of showing it, and keeps the account', () =>
    Effect.gen(function* () {
      const { source, codes, again } = setup();

      yield* source.accounts.register(newcomer);

      expect(yield* source.accounts.sendCode(newcomer.email)).toBeUndefined();
      const code = codes.get(newcomer.email) ?? '';
      yield* source.accounts.redeemCode(newcomer.email, code);
      // As after a restart, with the same storage.
      const after = again();
      expect(yield* after.signIn(newcomer)).toMatchObject({ name: 'Sam Reed' });
      expect(
        yield* after.signIn({ ...newcomer, password: 'wrong' }),
      ).toBeUndefined();
    }),
  );

  it.effect('sends nothing to an address nobody registered', () =>
    Effect.gen(function* () {
      const { source, codes } = setup();

      yield* source.accounts.sendCode('nobody@shop.example');

      expect(codes.size).toBe(0);
    }),
  );
});

describe(hashPassword, () => {
  it.effect('salts each one, and only matches the right password', () =>
    Effect.gen(function* () {
      const one = yield* hashPassword('secret one');
      const other = yield* hashPassword('secret one');

      expect(one).not.toBe(other);
      expect(one).not.toContain('secret');
      expect(yield* isPasswordOf(one, 'secret one')).toBe(true);
      expect(yield* isPasswordOf(one, 'secret two')).toBe(false);
      expect(yield* isPasswordOf('nonsense', 'secret one')).toBe(false);
    }),
  );

  it.effect('still knows the ones from before scrypt', () =>
    Effect.gen(function* () {
      const old =
        'pbkdf2-sha256$1000$00112233445566778899aabbccddeeff$2a50c556a9356b4990d43fb9d2a517ea789535c90a68e00fbcb97381f283abd2';

      expect(yield* isPasswordOf(old, 'secret one')).toBe(true);
      expect(yield* isPasswordOf(old, 'secret two')).toBe(false);
    }),
  );
});

function setup() {
  const storage = memoryStorage();
  const codes = new Map<string, string>();
  const again = () =>
    createDemoAuthenticationSource(
      market,
      createDemoConnection({
        firstDay: fixedClock().now(),
        storage,
        signIn: {
          isOpen: false,
          admin,
          sendCode: (email, code) =>
            Effect.sync(() => void codes.set(email, code)),
        },
      }),
    );
  return { source: again(), codes, again };
}
