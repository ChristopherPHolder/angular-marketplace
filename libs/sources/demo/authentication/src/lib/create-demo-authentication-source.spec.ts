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
  it.each([
    ['buyer', 'ada.field@mail.invalid', 'Ada Field'],
    ['seller', ' Milo.Brandt@mail.invalid', 'Milo Brandt'],
    ['staff', 'noor.vale@mail.invalid', 'Noor Vale'],
  ])('lets the %s in', async (role, email, name) => {
    const person = await setup().signIn({ email, password: DEMO_PASSWORD });

    expect(person).toMatchObject({ role, name });
  });

  it('lets others in as buyers, by the address they have in the demo', async () => {
    const person = await setup().signIn({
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
  });

  it.each([
    ['nobody@mail.invalid', 'demo'],
    ['ada.field@mail.invalid', ''],
  ])('keeps out %s with the password "%s"', async (email, password) => {
    expect(await setup().signIn({ email, password })).toBeUndefined();
  });

  it('asks again only for people who exist', async () => {
    const source = setup();

    expect(await source.confirm('demo:1', 'demo')).toBe(true);
    expect(await source.confirm('demo:1', '')).toBe(false);
    expect(await source.confirm('demo:999', 'demo')).toBe(false);
  });

  it('lets nobody change the password of the people everybody tries it as', async () => {
    const source = setup();

    await source.accounts.changePassword('demo:1', 'mine alone now');

    expect(
      await source.signIn({
        email: 'ada.field@mail.invalid',
        password: DEMO_PASSWORD,
      }),
    ).toMatchObject({ name: 'Ada Field', isShared: true });
  });

  it('finds people while they are away, with what they may do', async () => {
    const source = setup();

    expect(await source.find('demo:27')).toMatchObject({
      name: 'Tarek Moss',
      permissions: expect.arrayContaining(['automation.workflows.manage']),
    });
    expect(await source.find('demo:4')).toMatchObject({ permissions: [] });
    expect(await source.find('demo:999')).toBeUndefined();
  });

  it('opens an account once the address is proven', async () => {
    const source = setup();
    const mail = 'rune.hale@mail.invalid';
    const account = { name: 'Rune Hale', email: mail, password: 'long enough' };
    await source.accounts.register(account);
    const code = await source.accounts.sendCode(mail);

    expect(await source.signIn(account)).toBeUndefined();
    expect(await source.accounts.redeemCode(mail, 'wrong!')).toBeUndefined();
    const opened = await source.accounts.redeemCode(mail, code ?? '');

    expect(opened).toMatchObject({ name: 'Rune Hale', role: 'buyer' });
    expect(await source.signIn(account)).toEqual(opened);
    expect(await source.accounts.redeemCode(mail, code ?? '')).toBeUndefined();
  });

  it('makes whoever opens an account one of the people', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const { accounts } = setup(connection);
    const email = 'rune.hale@mail.invalid';
    await accounts.register({
      name: 'Rune Hale',
      email,
      password: 'long enough',
    });

    const opened = await accounts.redeemCode(
      email,
      (await accounts.sendCode(email)) ?? '',
    );

    expect(
      await createDemoUserSource(HARBOUR, connection).find([opened?.id ?? '']),
    ).toMatchObject([{ name: 'Rune Hale', status: 'active', language: 'en' }]);
  });

  it('answers an address nobody has like any other, and opens nothing', async () => {
    const { accounts } = setup();

    const code = await accounts.sendCode('nobody@mail.invalid');

    expect(code).toMatch(/^\d{6}$/);
    expect(
      await accounts.redeemCode('nobody@mail.invalid', code ?? ''),
    ).toBeUndefined();
  });

  it('forgets a code after ten minutes', async () => {
    const clock = fixedClock();
    const { accounts } = setup(createDemoConnection(clock));
    const mail = 'ada.field@mail.invalid';
    const code = (await accounts.sendCode(mail)) ?? '';

    clock.advance({ minutes: 11 });

    expect(await accounts.redeemCode(mail, code ?? '')).toBeUndefined();
  });

  it('takes only the new password once somebody chose one', async () => {
    const source = setup();
    const email = 'rune.hale@mail.invalid';
    const account = { name: 'Rune Hale', email, password: 'long enough' };
    await source.accounts.register(account);
    const code = (await source.accounts.sendCode(email)) ?? '';
    const { id = '' } =
      (await source.accounts.redeemCode(email, code ?? '')) ?? {};

    await source.accounts.changePassword(id, 'blue kettle song');

    expect(await source.signIn(account)).toBeUndefined();
    expect(await source.confirm(id, 'blue kettle song')).toBe(true);
  });

  it('lets the seller act for two shops, and for themselves', async () => {
    const { companies } = setup();

    const [own, other] = await companies.list('demo:2');
    const helping = await companies.actFor('demo:2', other.id);
    const privately = await companies.actFor('demo:2', undefined);

    expect(own).toMatchObject({ name: 'Harbour Supply', role: 'Owner' });
    expect(helping?.sellerId).toBe(other.id);
    expect(helping?.permissions).toContain('selling.sales.view');
    expect(helping?.permissions).not.toContain('selling.sales.manage');
    expect(privately).toMatchObject({ name: 'Milo Brandt', permissions: [] });
    expect(privately).not.toHaveProperty('sellerId');
    expect(await companies.actFor('demo:1', own.id)).toBeUndefined();
  });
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

function setup(connection = createDemoConnection({ now: fixedClock().now })) {
  return createDemoAuthenticationSource(HARBOUR, connection);
}
