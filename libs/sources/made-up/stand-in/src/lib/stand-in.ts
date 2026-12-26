import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ProviderStandIn } from '@marketplace/core/sources/util';
import { Book, Books, openBooks } from './book';

export const DEMO_KEY = 'demo-key';

export interface Row {
  readonly id: string;
}

/** One kind of thing a provider keeps. */
export interface RowKind {
  /** What their ids start with. */
  readonly prefix?: string;
  /** What is there on the first day. */
  readonly first: (book: Book) => readonly Row[];
  /** Fills in what they add themselves. Without it, this can only be read. */
  fresh?(input: unknown, id: string, book: Book): Row;
  /** Adds the names of who came to it with a change. */
  named?(row: Row, book: Book): Row;
}

/** What one market has there. */
export class Shelf {
  private readonly rows = new Map<string, Map<string, Row>>();

  constructor(
    readonly books: Books,
    private readonly now: () => Date,
  ) {}

  rowsOf(resource: string, kind: RowKind): Map<string, Row> {
    let known = this.rows.get(resource);
    if (!known) {
      const first = kind.first(this.books(resource));
      known = new Map(first.map((row) => [row.id, row]));
      this.rows.set(resource, known);
    }
    return known;
  }

  /** Nothing when that can only be read. */
  add(resource: string, kind: RowKind, input: unknown): Row | undefined {
    const rows = this.rowsOf(resource, kind);
    const prefix = kind.prefix ?? '';
    let number = rows.size + 1;
    while (rows.has(prefix + number)) number++;
    const book = this.books(resource, this.now());
    const row = kind.fresh?.(input, prefix + number, book);
    if (row) rows.set(row.id, row);
    return row;
  }
}

/** Something that was asked, taken apart. */
export interface Asked {
  readonly request: Request;
  readonly url: URL;
  readonly market: string;
  readonly resource: string;
  readonly id?: string;
}

/**
 * Stands in for a provider as long as a client has none: answers the same requests in the
 * same way, from memory. What differs is how they check a key, cut a page and refuse.
 */
export abstract class StandIn implements ProviderStandIn {
  readonly key: string = DEMO_KEY;
  /** Its folder in `libs/sources`. */
  protected abstract readonly provider: string;
  /** The part of their address before the market, such as `/api/v3/`. */
  protected abstract readonly start: string;
  protected abstract readonly kinds: Readonly<Record<string, RowKind>>;
  protected readonly hasOwnGoods: boolean = false;
  private readonly shelves = new Map<string, Shelf>();

  constructor(protected readonly now: () => Date) {}

  protected abstract isKnown(asked: Asked): boolean | Promise<boolean>;
  protected abstract refuse(status: number, message: string): Response;

  /** One page of a list, the way they cut it. */
  protected page(rows: readonly Row[], _url: URL): Response {
    return Response.json(rows);
  }

  /** For providers that put everything into something else. */
  protected wrap(row: Row): unknown {
    return row;
  }

  protected unwrap(body: unknown): unknown {
    return body;
  }

  open(market: MarketConfiguration): void {
    if (this.shelves.has(market.market)) return;
    const books = openBooks(
      market,
      this.provider,
      this.now(),
      this.hasOwnGoods,
    );
    this.shelves.set(market.market, new Shelf(books, this.now));
  }

  readonly fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    const [market = '', resource = '', id] = url.pathname
      .slice(this.start.length)
      .split('/')
      .map(decodeURIComponent);
    return this.answer({ request, url, market, resource, id });
  };

  protected async answer(asked: Asked): Promise<Response> {
    if (!(await this.isKnown(asked)))
      return this.refuse(401, 'This key is not known');
    return this.serve(asked, this.shelves.get(asked.market));
  }

  /** Lists, finds, makes, changes and removes rows. */
  protected async serve(
    { request, url, resource, id }: Asked,
    shelf?: Shelf,
  ): Promise<Response> {
    const kind = this.kinds[resource];
    if (!shelf || !kind) return this.refuse(404, 'There is nothing here');
    const rows = shelf.rowsOf(resource, kind);

    if (!id && request.method === 'GET')
      return this.page([...rows.values()], url);
    const row = id && rows.get(id);
    if (id && !row) return this.refuse(404, `There is no ${id}`);
    if (row && request.method === 'GET') return Response.json(this.wrap(row));
    if (!kind.fresh) return this.refuse(405, 'This can only be read');

    if (row && request.method === 'DELETE') {
      rows.delete(row.id);
      return new Response(null, { status: 204 });
    }
    const input = this.unwrap(await request.json());
    if (row) {
      const next = { ...row, ...(input as object) };
      const changed =
        kind.named?.(next, shelf.books(resource, this.now())) ?? next;
      rows.set(row.id, changed);
      return Response.json(this.wrap(changed));
    }
    const made = shelf.add(resource, kind, input);
    return Response.json(made && this.wrap(made), { status: 201 });
  }
}
