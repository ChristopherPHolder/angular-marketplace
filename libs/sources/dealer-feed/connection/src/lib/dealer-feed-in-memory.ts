import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstStock } from './stock';
import { firstDealers } from './dealers';
import { firstPhotos } from './photos';
import { writeTable } from './table';

interface Row {
  readonly id: string;
}
interface Kind {
  readonly first: (book: Book) => readonly Row[];
}
const KINDS: Readonly<Record<string, Kind>> = {
  stock: { first: firstStock },
  dealers: { first: firstDealers },
  photos: { first: firstPhotos },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/**
 * Stands in for the dealer feed as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class DealerFeedInMemory {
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
    const [market = '', resource = ''] = url.pathname
      .slice(8)
      .split('/')
      .map(decodeURIComponent);

    const isKnown =
      request.headers.get('Authorization') ===
      `Basic ${btoa(`${market}:${DEMO_KEY}`)}`;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);

    const table = resource.replace(/\.csv$/, '');
    const kind = KINDS[table];
    if (!shelf || !kind) return refuse(404, 'There is no such file');
    if (request.method !== 'GET') return refuse(405, 'This can only be read');
    // The file of this night.
    const tag = `"${table}-${this.now().toISOString().slice(0, 10)}"`;
    if (request.headers.get('If-None-Match') === tag)
      return new Response(null, { status: 304 });
    const rows = [...this.rowsOf(shelf, table, kind).values()];
    return new Response(
      writeTable(rows as unknown as readonly Record<string, string | null>[]),
      {
        headers: { ETag: tag, 'Content-Type': 'text/csv; charset=utf-8' },
      },
    );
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

function refuse(status: number, message: string): Response {
  return Response.json({ message }, { status });
}
