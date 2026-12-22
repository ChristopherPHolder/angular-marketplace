import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstAds } from './ads';
import { firstShops } from './shops';
import { firstDepartments } from './departments';
import { firstBids, type PartnerBidInput, newPartnerBid } from './bids';
import { firstChats, type PartnerChatInput, newPartnerChat } from './chats';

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
  ads: { prefix: 'a', first: firstAds },
  shops: { prefix: 's', first: firstShops },
  departments: { prefix: 'd', first: firstDepartments },
  bids: {
    prefix: 'b',
    first: firstBids,
    fresh: (input, id, book) =>
      newPartnerBid(input as PartnerBidInput, id, book),
  },
  chats: {
    prefix: 'c',
    first: firstChats,
    fresh: (input, id, book) =>
      newPartnerChat(input as PartnerChatInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';
const HOUR = 3_600_000;

/**
 * Stands in for the partner marketplace as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class PartnerMarketplaceInMemory {
  private readonly shelves = new Map<string, Shelf>();
  /** Until when each of them is good. */
  private readonly tokens = new Map<string, number>();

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
      .slice(4)
      .split('/')
      .map(decodeURIComponent);
    if (market === 'token') {
      const { clientSecret } = (await request.json()) as {
        clientSecret: string;
      };
      if (clientSecret !== DEMO_KEY)
        return refuse(401, 'This secret is not known');
      const accessToken = `token-${this.tokens.size + 1}`;
      this.tokens.set(accessToken, this.now().getTime() + HOUR);
      return Response.json({ accessToken });
    }
    const token =
      request.headers.get('Authorization')?.replace('Bearer ', '') ?? '';
    const isKnown = (this.tokens.get(token) ?? 0) > this.now().getTime();
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);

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
  const start = Number(url.searchParams.get('offset') ?? 0);
  const size = Number(url.searchParams.get('limit') ?? 60);
  return Response.json({
    results: rows.slice(start, start + size),
    total: rows.length,
  });
}

function refuse(status: number, message: string): Response {
  return Response.json(
    { error: 'refused', errorDescription: message },
    { status },
  );
}
