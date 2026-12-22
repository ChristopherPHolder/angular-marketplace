import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstProposals, type ProposalInput, newProposal } from './proposals';
import { firstAdvances } from './advances';
import { signatureOf } from './signature';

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
  proposals: {
    prefix: 'FP-',
    first: firstProposals,
    fresh: (input, id, book) => newProposal(input as ProposalInput, id, book),
  },
  advances: { prefix: 'FA-', first: firstAdvances },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';
const PAGE = 20;

/**
 * Stands in for the finance provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class FinanceProviderInMemory {
  private readonly shelves = new Map<string, Shelf>();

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
      .slice(12)
      .split('/')
      .map(decodeURIComponent);

    const isKnown =
      request.headers.get('X-Signature') ===
      (await signatureOf(
        DEMO_KEY,
        `${request.method} ${url.pathname.slice('/partner/v1'.length)}${url.search}`,
      ));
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
  const start = Number(url.searchParams.get('pageToken') || 0);
  const end = start + PAGE;
  return Response.json({
    items: rows.slice(start, end),
    ...(end < rows.length && { nextPageToken: String(end) }),
  });
}

function refuse(status: number, message: string): Response {
  return Response.json(
    { type: 'about:blank', title: 'Refused', status, detail: message },
    { status },
  );
}
