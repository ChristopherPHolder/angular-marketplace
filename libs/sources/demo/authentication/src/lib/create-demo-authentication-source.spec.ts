import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoUserSource } from '@marketplace/sources/demo/user';
import { fixedClock } from '@marketplace/toolkit/testing';
import {
  DEMO_PASSWORD,
  createDemoAuthenticationSource,
} from './create-demo-authentication-source';
import { DEMO_PEOPLE, demoPerson } from './demo-people';

const HARBOUR = mergeConfiguration({ market: 'harbour' });

describe(createDemoAuthenticationSource, () => {
  it.effect.each([
    ['buyer', 'ada.field@mail.invalid', 'Ada Field'],
    ['seller', ' Milo.Brandt@mail.invalid', 'Milo Brandt'],
    ['staff', 'noor.vale@mail.invalid', 'Noor Vale'],
  ])('lets the %s in', ([role, email, name]) =>
    Effect.gen(function* () {
      const person = yield* setup().signIn({ email, password: DEMO_PASSWORD });

      expect(person).toMatchObject({ role, name });
    }),
  );

  it.effect(
    'lets others in as buyers, by the address they have in the demo',
    () =>
      Effect.gen(function* () {
        const person = yield* setup().signIn({
          email: 'ilse.orrin@mail.invalid',
          password: 'x',
        });

        expect(person).toEqual({
          id: 'demo:4',
          name: 'Ilse Orrin',
          email: 'ilse.orrin@mail.invalid',
          role: 'buyer',
          permissions: [],
          isShared: true,
        });
      }),
  );

  it.effect.each([
    ['nobody@mail.invalid', 'demo'],
    ['ada.field@mail.invalid', ''],
  ])('keeps out %s with the password "%s"', ([email, password]) =>
    Effect.gen(function* () {
      expect(yield* setup().signIn({ email, password })).toBeUndefined();
    }),
  );

  it.effect('asks again only for people who exist', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(yield* source.confirm('demo:1', 'demo')).toBe(true);
      expect(yield* source.confirm('demo:1', '')).toBe(false);
      expect(yield* source.confirm('demo:999', 'demo')).toBe(false);
    }),
  );

  it.effect(
    'lets nobody change the password of the people everybody tries it as',
    () =>
      Effect.gen(function* () {
        const source = setup();

        yield* source.accounts.changePassword('demo:1', 'mine alone now');

        expect(
          yield* source.signIn({
            email: 'ada.field@mail.invalid',
            password: DEMO_PASSWORD,
          }),
        ).toMatchObject({ name: 'Ada Field', isShared: true });
      }),
  );

  it.effect('finds people while they are away, with what they may do', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(yield* source.find('demo:27')).toMatchObject({
        name: 'Tarek Moss',
        permissions: expect.arrayContaining(['automation.workflows.manage']),
      });
      expect(yield* source.find('demo:4')).toMatchObject({ permissions: [] });
      expect(yield* source.find('demo:999')).toBeUndefined();
    }),
  );

  it.effect('opens an account once the address is proven', () =>
    Effect.gen(function* () {
      const source = setup();
      const mail = 'rune.hale@mail.invalid';
      const account = {
        name: 'Rune Hale',
        email: mail,
        password: 'long enough',
      };
      yield* source.accounts.register(account);
      const code = yield* source.accounts.sendCode(mail);

      expect(yield* source.signIn(account)).toBeUndefined();
      expect(yield* source.accounts.redeemCode(mail, 'wrong!')).toBeUndefined();
      const opened = yield* source.accounts.redeemCode(mail, code ?? '');

      expect(opened).toMatchObject({ name: 'Rune Hale', role: 'buyer' });
      expect(yield* source.signIn(account)).toEqual(opened);
      expect(
        yield* source.accounts.redeemCode(mail, code ?? ''),
      ).toBeUndefined();
    }),
  );

  it.effect('makes whoever opens an account one of the people', () =>
    Effect.gen(function* () {
      const connection = createDemoConnection({ firstDay: fixedClock().now() });
      const { accounts } = setup(connection);
      const email = 'rune.hale@mail.invalid';
      yield* accounts.register({
        name: 'Rune Hale',
        email,
        password: 'long enough',
      });

      const opened = yield* accounts.redeemCode(
        email,
        (yield* accounts.sendCode(email)) ?? '',
      );

      expect(
        yield* createDemoUserSource(HARBOUR, connection).find([
          opened?.id ?? '',
        ]),
      ).toMatchObject([
        { name: 'Rune Hale', status: 'active', language: 'en' },
      ]);
    }),
  );

  it.effect(
    'answers an address nobody has like any other, and opens nothing',
    () =>
      Effect.gen(function* () {
        const { accounts } = setup();

        const code = yield* accounts.sendCode('nobody@mail.invalid');

        expect(code).toMatch(/^\d{6}$/);
        expect(
          yield* accounts.redeemCode('nobody@mail.invalid', code ?? ''),
        ).toBeUndefined();
      }),
  );

  it.effect('forgets a code after ten minutes', () =>
    Effect.gen(function* () {
      const { accounts } = setup();
      const mail = 'ada.field@mail.invalid';
      const code = (yield* accounts.sendCode(mail)) ?? '';

      yield* TestClock.adjust('11 minutes');

      expect(yield* accounts.redeemCode(mail, code ?? '')).toBeUndefined();
    }),
  );

  it.effect('takes only the new password once somebody chose one', () =>
    Effect.gen(function* () {
      const source = setup();
      const email = 'rune.hale@mail.invalid';
      const account = { name: 'Rune Hale', email, password: 'long enough' };
      yield* source.accounts.register(account);
      const code = (yield* source.accounts.sendCode(email)) ?? '';
      const { id = '' } =
        (yield* source.accounts.redeemCode(email, code ?? '')) ?? {};

      yield* source.accounts.changePassword(id, 'blue kettle song');

      expect(yield* source.signIn(account)).toBeUndefined();
      expect(yield* source.confirm(id, 'blue kettle song')).toBe(true);
    }),
  );

  it.effect('lets the seller act for two shops, and for themselves', () =>
    Effect.gen(function* () {
      const { companies } = setup();

      const [own, other] = yield* companies.list('demo:2');
      const helping = yield* companies.actFor('demo:2', other.id);
      const privately = yield* companies.actFor('demo:2', undefined);

      expect(own).toMatchObject({ name: 'Harbour Supply', role: 'Owner' });
      expect(helping?.sellerId).toBe(other.id);
      expect(helping?.permissions).toContain('selling.sales.view');
      expect(helping?.permissions).not.toContain('selling.sales.manage');
      expect(privately).toMatchObject({ name: 'Milo Brandt', permissions: [] });
      expect(privately).not.toHaveProperty('sellerId');
      expect(yield* companies.actFor('demo:1', own.id)).toBeUndefined();
    }),
  );
});

describe('the people of the demo', () => {
  it('can do what belongs to their side, and nothing else', () => {
    const [buyer, seller, staff] = DEMO_PEOPLE;

    expect(buyer.permissions).toEqual([]);
    expect(seller.permissions).toContain('selling.sales.manage');
    expect(seller.permissions).not.toContain('operations.moderation.view');
    expect(staff.permissions).toContain('operations.moderation.view');
    expect(demoPerson('demo:2')?.sellerId).toBe('demo:1');
  });
});

function setup(
  connection = createDemoConnection({ firstDay: fixedClock().now() }),
) {
  return createDemoAuthenticationSource(HARBOUR, connection);
}
