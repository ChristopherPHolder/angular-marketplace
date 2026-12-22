import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import {
  DEMO_PASSWORD,
  createDemoAuthenticationSource,
} from './create-demo-authentication-source';
import { DEMO_PEOPLE, demoPerson } from './demo-people';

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

function setup() {
  const harbour = mergeConfiguration({ market: 'harbour' });
  return createDemoAuthenticationSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
