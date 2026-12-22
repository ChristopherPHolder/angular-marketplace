import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createIdentityProviderConnection } from '@marketplace/sources/identity-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createIdentityProviderAuthenticationSource } from './create-identity-provider-authentication-source';

const harbour = mergeConfiguration({ market: 'harbour' });

describe(createIdentityProviderAuthenticationSource, () => {
  it('lets a seller in, with what they may do and whom they sell for', async () => {
    const person = await setup().signIn({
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
  });

  it('gives a buyer no permissions', async () => {
    const person = await setup().signIn({
      email: 'ada.field@mail.invalid',
      password: 'demo',
    });

    expect(person).toEqual({
      id: 'demo:1',
      name: 'Ada Field',
      permissions: [],
      secret: 'refresh-1',
    });
  });

  it('knows somebody by the provider’s id when no other system has one', async () => {
    const connection = createIdentityProviderConnection({
      now: fixedClock().now,
    });
    const { id } = await connection.account(harbour).create('users', {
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

    const person = await source.signIn({
      email: 'rike@mail.invalid',
      password: 'demo',
    });
    expect(person?.id).toBe(`identity-provider:${id}`);
    expect(await source.confirm(`identity-provider:${id}`, 'demo')).toBe(true);
  });

  it('keeps out whoever gets it wrong', async () => {
    expect(
      await setup().signIn({ email: 'ada.field@mail.invalid', password: '' }),
    ).toBeUndefined();
    expect(
      await setup().signIn({ email: 'nobody@mail.invalid', password: 'demo' }),
    ).toBeUndefined();
  });

  it('asks again whether it is still them', async () => {
    const source = setup();

    expect(await source.confirm('demo:1', 'demo')).toBe(true);
    expect(await source.confirm('demo:1', '')).toBe(false);
    expect(await source.confirm('demo:999', 'demo')).toBe(false);
  });

  it('gives the token back when somebody signs out', async () => {
    const asked: string[] = [];
    const connection = createIdentityProviderConnection({
      fetch: async (input, init) => {
        const request = new Request(input, init);
        asked.push(`${new URL(request.url).pathname} ${await request.text()}`);
        return Response.json({});
      },
    });
    const source = createIdentityProviderAuthenticationSource(
      harbour,
      connection,
    );

    await source.signOut({
      id: 'demo:1',
      name: 'Ada Field',
      secret: 'refresh-1',
    });
    await source.signOut({ id: 'demo:1', name: 'Ada Field' });

    expect(asked).toEqual(['/tenants/harbour/revoke token=refresh-1']);
  });
});

function setup() {
  return createIdentityProviderAuthenticationSource(
    harbour,
    createIdentityProviderConnection({ now: fixedClock().now }),
  );
}
