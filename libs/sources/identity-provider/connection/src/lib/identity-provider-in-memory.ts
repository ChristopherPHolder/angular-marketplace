import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstUsers, type AccountInput, newAccount } from './users';
import { ACCOUNTS } from '@marketplace/sources/made-up/world';
import { writeClaims } from './claims';
import type { Account } from './users';

interface Row {
  readonly id: string;
}
interface Kind {
  /** What their ids start with. */
  readonly prefix: string;
  readonly first: (book: Book) => readonly Row[];
  readonly fresh?: (input: unknown, id: string, book: Book) => Row;
}
const KINDS: Readonly<Record<string, Kind>> = {
  users: {
    prefix: '',
    first: firstUsers,
    fresh: (input, id, book) => newAccount(input as AccountInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/**
 * Stands in for the identity provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class IdentityProviderInMemory {
  private readonly shelves = new Map<string, Shelf>();
  /** Who is signed in, by the token that keeps them there. */
  private readonly tokens = new Set<string>();
  private handedOut = 0;

  constructor(private readonly now: () => Date) {}

  /** Fills in what the market sells. Asking twice changes nothing. */
  open(market: MarketConfiguration): void {
    if (this.shelves.has(market.market)) return;
    this.shelves.set(market.market, {
      books: openBooks(market, this.now()),
      rows: new Map(),
    });
  }

  readonly fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    const [market = '', resource = '', id] = url.pathname
      .slice(9)
      .split('/')
      .map(decodeURIComponent);

    const isKnown =
      request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);
    if (
      shelf &&
      request.method === 'POST' &&
      (resource === 'token' || resource === 'revoke')
    ) {
      const form = new URLSearchParams(await request.text());
      if (resource === 'token') return this.signIn(form, shelf);
      this.tokens.delete(form.get('token') ?? '');
      return Response.json({});
    }
    const kind = KINDS[resource];
    if (!shelf || !kind) return refuse(404, 'There is nothing here');
    const rows = this.rowsOf(shelf, resource, kind);

    if (!id) {
      if (request.method === 'GET') return page([...rows.values()], url);
      if (!kind.fresh) return refuse(405, 'This can only be read');
      const body = (await request.json()) as unknown;
      let number = rows.size + 1;
      while (rows.has(kind.prefix + number)) number++;
      const row = kind.fresh(
        body,
        kind.prefix + number,
        shelf.books(resource, this.now()),
      );
      rows.set(row.id, row);
      return Response.json(row, { status: 201 });
    }
    const row = rows.get(id);
    if (!row) return refuse(404, `There is no ${id}`);
    if (request.method === 'GET') return Response.json(row);
    if (!kind.fresh) return refuse(405, 'This can only be read');

    const body = (await request.json()) as unknown;
    const changed = { ...row, ...(body as object) };
    rows.set(id, changed);
    return Response.json(changed);
  };

  private signIn(form: URLSearchParams, shelf: Shelf): Response {
    const username = form.get('username') ?? '';
    const accounts = [
      ...this.rowsOf(shelf, 'users', KINDS['users']).values(),
    ] as unknown as readonly Account[];
    const account = accounts.find(({ id, userName }) =>
      [userName, id, `demo:${id}`].includes(username),
    );
    // Any password will do: there is nothing to protect.
    if (account?.status !== 'ACTIVE' || !form.get('password')) {
      return Response.json({ error: 'invalid_grant' }, { status: 400 });
    }
    const { id, displayName: name, userName: email } = account;
    const known = ACCOUNTS.find((one) => one.id === `demo:${id}`);
    const id_token = writeClaims({
      sub: id,
      name,
      email,
      ...(shelf
        .books('users')
        .world.people.some((one) => one.id === `demo:${id}`) && {
        external_id: `demo:${id}`,
      }),
      ...(known && {
        permissions: known.permissions,
        org_name: known.organization,
        seller_id: known.sellerId,
      }),
    });
    if (!form.get('scope')?.includes('offline_access'))
      return Response.json({ id_token });
    const refresh_token = `refresh-${++this.handedOut}`;
    this.tokens.add(refresh_token);
    return Response.json({ id_token, refresh_token });
  }

  private rowsOf(
    { books, rows }: Shelf,
    resource: string,
    kind: Kind,
  ): Map<string, Row> {
    let known = rows.get(resource);
    if (!known) {
      known = new Map(kind.first(books(resource)).map((row) => [row.id, row]));
      rows.set(resource, known);
    }
    return known;
  }
}

/** One page of a list, the way they cut it. */
function page(rows: readonly Row[], url: URL): Response {
  const from = Number(url.searchParams.get('startIndex') ?? 1) - 1;
  const count = Number(url.searchParams.get('count') ?? 50);
  return Response.json({
    totalResults: rows.length,
    Resources: rows.slice(from, from + count),
  });
}

function refuse(status: number, message: string): Response {
  return Response.json({ detail: message }, { status });
}
