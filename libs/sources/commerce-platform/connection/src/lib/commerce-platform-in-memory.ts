import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstProducts, type ProductInput, newProduct } from './products';
import {
  firstCollections,
  type ShopCollectionInput,
  newShopCollection,
} from './collections';
import { firstLookbooks, type LookbookInput, newLookbook } from './lookbooks';
import { firstFiles, type ShopFileInput, newShopFile } from './files';
import { firstOrders, type ShopOrderInput, newShopOrder } from './orders';
import { firstDiscounts, type DiscountInput, newDiscount } from './discounts';
import { firstCustomers, type CustomerInput, newCustomer } from './customers';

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
  products: {
    prefix: 'prod_',
    first: firstProducts,
    fresh: (input, id, book) => newProduct(input as ProductInput, id, book),
  },
  collections: {
    prefix: 'col_',
    first: firstCollections,
    fresh: (input, id, book) =>
      newShopCollection(input as ShopCollectionInput, id, book),
  },
  lookbooks: {
    prefix: 'look_',
    first: firstLookbooks,
    fresh: (input, id, book) => newLookbook(input as LookbookInput, id, book),
  },
  files: {
    prefix: 'file_',
    first: firstFiles,
    fresh: (input, id, book) => newShopFile(input as ShopFileInput, id, book),
  },
  orders: {
    prefix: 'ord_',
    first: firstOrders,
    fresh: (input, id, book) => newShopOrder(input as ShopOrderInput, id, book),
  },
  discounts: {
    prefix: 'disc_',
    first: firstDiscounts,
    fresh: (input, id, book) => newDiscount(input as DiscountInput, id, book),
  },
  customers: {
    prefix: 'cus_',
    first: firstCustomers,
    fresh: (input, id, book) => newCustomer(input as CustomerInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/**
 * Stands in for the shop system as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class CommercePlatformInMemory {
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
      .slice(8)
      .split('/')
      .map(decodeURIComponent);

    const isKnown = request.headers.get('X-Shop-Token') === DEMO_KEY;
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
        (body as { data: unknown }).data,
        kind.prefix + number,
        shelf.books(resource, this.now()),
      );
      rows.set(row.id, row);
      return Response.json({ data: row }, { status: 201 });
    }
    const row = rows.get(id);
    if (!row) return refuse(404, `There is no ${id}`);
    if (request.method === 'GET') return Response.json({ data: row });
    if (!kind.fresh) return refuse(405, 'This can only be read');
    if (request.method === 'DELETE') {
      rows.delete(id);
      return new Response(null, { status: 204 });
    }
    const body = (await request.json()) as unknown;
    const changed = { ...row, ...((body as { data: unknown }).data as object) };
    rows.set(id, changed);
    return Response.json({ data: changed });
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
  const start = Number(url.searchParams.get('cursor') || 0);
  const end = start + Number(url.searchParams.get('limit') ?? 50);
  return Response.json({
    data: rows.slice(start, end),
    page_info: { next_cursor: end < rows.length ? String(end) : null },
  });
}

function refuse(status: number, message: string): Response {
  return Response.json({ errors: [{ code: status, message }] }, { status });
}
