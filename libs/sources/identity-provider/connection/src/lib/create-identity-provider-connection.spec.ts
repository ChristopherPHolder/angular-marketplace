import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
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
  it('collects every page', async () => {
    const all = await createIdentityProviderConnection({ now })
      .account(harbour)
      .all('users');

    expect(all.length).toBeGreaterThan(50);
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(
      Response.json({ totalResults: 0, Resources: [] }),
    );

    await account.all('users');

    expect(Object.fromEntries(requests[0].headers)).toMatchObject({
      authorization: 'Bearer secret',
    });
  });

  it('is refused with a key they don’t know', async () => {
    const account = createIdentityProviderConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.all('users')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(
      new Response('{}', { status: 429, headers: { 'Retry-After': '5' } }),
      Response.json({ totalResults: 0, Resources: [] }),
    );

    expect(await account.all('users')).toEqual([]);
    expect(waits).toEqual([5000]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(
      Response.json({ detail: 'Not today' }, { status: 400 }),
    );

    await expect(account.all('users')).rejects.toMatchObject({
      status: 422,
      message: 'Not today',
    });
  });

  it('says so when nobody answers', async () => {
    const account = createIdentityProviderConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('users')).rejects.toMatchObject({ status: 0 });
  });

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = ['users'] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = createIdentityProviderConnection({
        now: clock.now,
      }).account(harbour);
      const found = new Map<string, readonly object[]>();
      for (const list of order) {
        found.set(list, await account.all(list));
        clock.advance({ minutes: 50 });
      }
      return lists.map((list) => found.get(list));
    };

    expect(await read(lists.toReversed())).toEqual(await read(lists));
  });

  it('gives tokens for the right password, and takes them back', async () => {
    const account = createIdentityProviderConnection({ now }).account(harbour);

    const tokens = await account.signIn('milo.brandt@mail.invalid', 'demo');

    expect(tokens?.refresh_token).toBe('refresh-1');
    expect(readClaims(tokens?.id_token ?? '')).toMatchObject({
      sub: '2',
      external_id: 'demo:2',
      name: 'Milo Brandt',
      seller_id: 'demo:1',
    });
    await expect(account.revoke('refresh-1')).resolves.toBeUndefined();
  });

  it('doesn’t say whether it was the name or the password', async () => {
    const account = createIdentityProviderConnection({ now }).account(harbour);

    expect(await account.signIn('nobody@mail.invalid', 'demo')).toBeUndefined();
    expect(
      await account.signIn('milo.brandt@mail.invalid', ''),
    ).toBeUndefined();
  });

  it('sends a password as a form, never in the address', async () => {
    const { account, requests } = setup(Response.json({ id_token: '' }));

    await account.signIn('ada@mail.invalid', 'a & b', 'openid');

    expect(requests[0].url).toBe(
      'https://identity.invalid/tenants/harbour/token',
    );
    expect(requests[0].headers.get('Content-Type')).toContain(
      'application/x-www-form-urlencoded',
    );
    expect(await requests[0].text()).toBe(
      'grant_type=password&scope=openid&username=ada%40mail.invalid&password=a+%26+b',
    );
  });
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];

  const connection = createIdentityProviderConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: 'secret',
    now,
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  return { account: connection.account(harbour), requests, waits };
}
