/** Knows who people are: for companies with accounts of their own, and people who have one elsewhere. */
export default {
  name: 'identity-provider',
  what: 'the identity provider',
  about: 'Keeps accounts and passwords, and says who somebody is.',
  style: { names: 'camel', words: 'upper', date: 'iso', picture: 'address' },
  dialect: {
    about:
      'Lists count from 1 and say how many there are in all. Signing in is a form, as\n * everywhere, and answers with tokens.',
    address: 'https://identity.invalid/tenants',
    headers:
      "Authorization: `Bearer ${this.reach.key}`, ...(isForm || body === undefined ? {} : { 'Content-Type': 'application/scim+json' })",
    beforeAsk: 'const isForm = body instanceof URLSearchParams;',
    contentType: '',
    body: 'isForm ? body : JSON.stringify(body)',
    sentHeaders: "{ authorization: 'Bearer secret' }",
    pageSize: 50,
    all: `const found: RECORD[] = [];
    let total = Infinity;
    while (found.length < total) {
      const response = await this.send('GET', \`\${this.path(resource)}?startIndex=\${found.length + 1}&count=50\`);
      const { Resources, totalResults } = (await response.json()) as List<RECORD>;
      if (!Resources.length) break;
      found.push(...Resources);
      total = totalResults;
    }
    return found;`,
    top: `
interface List<T> {
  readonly totalResults: number;
  readonly Resources: readonly T[];
}

/** What they hand out when a password is right. */
export interface Tokens {
  /** Who it is, readable with \`readClaims()\`. */
  readonly id_token: string;
  /** Keeps somebody signed in there, until we give it back. */
  readonly refresh_token?: string;
}`,
    members: `
  /**
   * \`undefined\` when the two don't match. They don't say which one was wrong.
   * @param username an email address, or the id somebody has with us
   */
  async signIn(username: string, password: string, scope = 'openid offline_access'): Promise<Tokens | undefined> {
    const form = new URLSearchParams({ grant_type: 'password', scope, username, password });
    try {
      const response = await this.send('POST', \`/\${this.market}/token\`, form);
      return (await response.json()) as Tokens;
    } catch (error) {
      if (error instanceof ApiError && error.message === 'invalid_grant') return undefined;
      throw error;
    }
  }

  /** From now on, this token opens nothing. */
  async revoke(token: string): Promise<void> {
    await this.send('POST', \`/\${this.market}/revoke\`, new URLSearchParams({ token }));
  }
`,
    waitFor: "Number(response.headers.get('Retry-After') ?? 5) * 1000",
    busyHeaders: "{ 'Retry-After': '5' }",
    waited: '5000',
    problemType: '{ detail?: string; error?: string }',
    problem: 'answer.detail ?? answer.error',
    allowed: "request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`",
    refusal: '{ detail: message }',
    standInImports:
      "import { ACCOUNTS } from '@marketplace/sources/made-up/world';\nimport { writeClaims } from './claims';\nimport type { Account } from './users';",
    standInFields: `/** Who is signed in, by the token that keeps them there. */
  private readonly tokens = new Set<string>();
  private handedOut = 0;`,
    standInMembers: `  private signIn(form: URLSearchParams, shelf: Shelf): Response {
    const username = form.get('username') ?? '';
    const accounts = [...this.rowsOf(shelf, 'users', KINDS['users']).values()] as unknown as readonly Account[];
    const account = accounts.find(({ id, userName }) => [userName, id, \`demo:\${id}\`].includes(username));
    // Any password will do: there is nothing to protect.
    if (account?.status !== 'ACTIVE' || !form.get('password')) {
      return Response.json({ error: 'invalid_grant' }, { status: 400 });
    }
    const { id, displayName: name, userName: email } = account;
    const known = ACCOUNTS.find((one) => one.id === \`demo:\${id}\`);
    const id_token = writeClaims({
      sub: id,
      name,
      email,
      ...(shelf.books('users').world.people.some((one) => one.id === \`demo:\${id}\`) && { external_id: \`demo:\${id}\` }),
      ...(known && { permissions: known.permissions, org_name: known.organization, seller_id: known.sellerId }),
    });
    if (!form.get('scope')?.includes('offline_access')) return Response.json({ id_token });
    const refresh_token = \`refresh-\${++this.handedOut}\`;
    this.tokens.add(refresh_token);
    return Response.json({ id_token, refresh_token });
  }
`,
    routes: `if (shelf && request.method === 'POST' && (resource === 'token' || resource === 'revoke')) {
      const form = new URLSearchParams(await request.text());
      if (resource === 'token') return this.signIn(form, shelf);
      this.tokens.delete(form.get('token') ?? '');
      return Response.json({});
    }`,
    page: `const from = Number(url.searchParams.get('startIndex') ?? 1) - 1;
  const count = Number(url.searchParams.get('count') ?? 50);
  return Response.json({ totalResults: rows.length, Resources: rows.slice(from, from + count) });`,
    emptyPage: 'Response.json({ totalResults: 0, Resources: [] })',
  },
  tests: `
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
    expect(await account.signIn('milo.brandt@mail.invalid', '')).toBeUndefined();
  });

  it('sends a password as a form, never in the address', async () => {
    const { account, requests } = setup(Response.json({ id_token: '' }));

    await account.signIn('ada@mail.invalid', 'a & b', 'openid');

    expect(requests[0].url).toBe('https://identity.invalid/tenants/harbour/token');
    expect(requests[0].headers.get('Content-Type')).toContain('application/x-www-form-urlencoded');
    expect(await requests[0].text()).toBe(
      'grant_type=password&scope=openid&username=ada%40mail.invalid&password=a+%26+b',
    );
  });
`,
  testImports: "import { readClaims } from './claims';",
  extra: {
    index:
      "export { readClaims } from './lib/claims';\nexport type { Claims } from './lib/claims';\nexport type { Tokens } from './lib/identity-provider-account';",
    files: {
      'lib/claims.ts': `/** What the identity provider says about somebody who just signed in. */
export interface Claims {
  /** Their id there. */
  readonly sub: string;
  readonly name: string;
  readonly email: string;
  /** The id this person has everywhere else, once somebody told them. */
  readonly external_id?: string;
  readonly permissions?: readonly string[];
  readonly org_name?: string;
  readonly seller_id?: string;
}

/**
 * Reads the middle one of three parts. We got the token from them directly and not
 * through a browser, so there is no need to check who signed it.
 */
export function readClaims(token: string): Claims {
  const [, middle = ''] = token.split('.');
  const bytes = Uint8Array.from(atob(middle.replaceAll('-', '+').replaceAll('_', '/')), (one) => one.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as Claims;
}

/** For the stand-in, which has nothing to sign with. */
export function writeClaims(claims: Claims): string {
  return [{ alg: 'none' }, claims, {}].map(packed).join('.');
}

function packed(part: object): string {
  const bytes = new TextEncoder().encode(JSON.stringify(part));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}
`,
      'lib/claims.spec.ts': `import { readClaims, writeClaims } from './claims';

describe(readClaims, () => {
  it('reads names from everywhere', () => {
    const claims = { sub: '7', name: 'Zoë Łęcka 🙂', email: 'zoe@mail.invalid' };

    expect(readClaims(writeClaims(claims))).toEqual(claims);
  });
});
`,
    },
  },
  resources: [
    {
      entity: 'user',
      path: 'users',
      record: 'Account',
      about: 'Somebody with an account there.',
      big: true,
      cannot: ['remove'],
      note: 'Whoever leaves is closed, never deleted.',
      renames: {
        name: 'displayName',
        email: 'userName',
        phone: 'phoneNumber',
        picture: 'photo',
        role: 'userType',
        city: 'locality',
        language: 'preferredLanguage',
        about: 'bio',
        verified: 'emailVerified',
        joinedAt: 'created',
        lastSeenAt: 'lastLogin',
      },
      values: {
        status: {
          invited: 'STAGED',
          blocked: 'SUSPENDED',
          closed: 'DEPROVISIONED',
        },
        role: { member: 'CUSTOMER', seller: 'PARTNER', staff: 'EMPLOYEE' },
      },
      unknown: { purchases: '0' },
      over: 'world.people',
      item: 'person',
      idOf: 'ownNumber(person.id)',
      constants:
        "const TYPES = { member: 'CUSTOMER', seller: 'PARTNER', staff: 'EMPLOYEE' } as const;",
      seed: {
        status:
          "index < 3 ? 'ACTIVE' : chance.weighted({ ACTIVE: 12, STAGED: 1, SUSPENDED: 1 })",
        name: 'person.name',
        email: 'person.email',
        role: 'TYPES[person.role]',
        city: 'person.city.name',
        language: "'en'",
        verified: 'index < 3 || chance.happens(0.8)',
        picture: 'undefined',
      },
    },
  ],
};
