// @vitest-environment node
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
  it('lets none of the people of the demo in', async () => {
    const { source } = setup();

    const person = await source.signIn({
      email: 'noor.vale@mail.invalid',
      password: 'demo',
    });

    expect(person).toBeUndefined();
  });

  it('lets the admin in with their password, as staff', async () => {
    const { source } = setup();

    expect(await source.signIn({ ...admin, password: 'demo' })).toBeUndefined();
    expect(await source.signIn(admin)).toMatchObject({ role: 'staff' });
  });

  it('sends the code instead of showing it, and keeps the account', async () => {
    const { source, codes, again } = setup();

    await source.accounts.register(newcomer);

    expect(await source.accounts.sendCode(newcomer.email)).toBeUndefined();
    const code = codes.get(newcomer.email) ?? '';
    await source.accounts.redeemCode(newcomer.email, code);
    // As after a restart, with the same storage.
    const after = again();
    expect(await after.signIn(newcomer)).toMatchObject({ name: 'Sam Reed' });
    expect(
      await after.signIn({ ...newcomer, password: 'wrong' }),
    ).toBeUndefined();
  });

  it('sends nothing to an address nobody registered', async () => {
    const { source, codes } = setup();

    await source.accounts.sendCode('nobody@shop.example');

    expect(codes.size).toBe(0);
  });
});

describe(hashPassword, () => {
  it('salts each one, and only matches the right password', async () => {
    const one = await hashPassword('secret one');
    const other = await hashPassword('secret one');

    expect(one).not.toBe(other);
    expect(one).not.toContain('secret');
    expect(await isPasswordOf(one, 'secret one')).toBe(true);
    expect(await isPasswordOf(one, 'secret two')).toBe(false);
    expect(await isPasswordOf('nonsense', 'secret one')).toBe(false);
  });
});

function setup() {
  const storage = memoryStorage();
  const codes = new Map<string, string>();
  const again = () =>
    createDemoAuthenticationSource(
      market,
      createDemoConnection({
        now: fixedClock().now,
        storage,
        signIn: {
          isOpen: false,
          admin,
          sendCode: async (email, code) => void codes.set(email, code),
        },
      }),
    );
  return { source: again(), codes, again };
}
