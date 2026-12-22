import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstAssets, type AssetInput, newAsset } from './assets';
import { UploadDesk } from './upload-desk';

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
  assets: {
    prefix: 'as_',
    first: firstAssets,
    fresh: (input, id, book) => newAsset(input as AssetInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/**
 * Stands in for the media host as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class MediaHostInMemory {
  private readonly shelves = new Map<string, Shelf>();
  private readonly desks = new Map<string, UploadDesk>();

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
      .slice(8)
      .split('/')
      .map(decodeURIComponent);

    const isKnown =
      request.headers.get('Authorization') ===
      `Basic ${btoa(`${market}:${DEMO_KEY}`)}`;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);
    if (resource === 'uploads') {
      const desk = this.desks.get(market) ?? new UploadDesk(market, this.now);
      this.desks.set(market, desk);
      return desk.answer(request, id);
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
    if (request.method === 'DELETE') {
      rows.delete(id);
      return new Response(null, { status: 204 });
    }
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
  const start = Number(url.searchParams.get('next_cursor') ?? 0);
  const end = start + Number(url.searchParams.get('max_results') ?? 40);
  return Response.json({
    resources: rows.slice(start, end),
    ...(end < rows.length && { next_cursor: String(end) }),
  });
}

function refuse(status: number, message: string): Response {
  return Response.json({ error: { message } }, { status });
}
