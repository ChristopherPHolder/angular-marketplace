import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstCharges, type ChargeInput, newCharge } from './charges';
import { firstTransfers, type TransferInput, newTransfer } from './transfers';
import {
  firstInvoices,
  type ProviderInvoiceInput,
  newProviderInvoice,
} from './invoices';
import { firstDisputes, type DisputeInput, newDispute } from './disputes';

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
  charges: {
    prefix: 'ch_',
    first: firstCharges,
    fresh: (input, id, book) => newCharge(input as ChargeInput, id, book),
  },
  transfers: {
    prefix: 'tr_',
    first: firstTransfers,
    fresh: (input, id, book) => newTransfer(input as TransferInput, id, book),
  },
  invoices: {
    prefix: 'in_',
    first: firstInvoices,
    fresh: (input, id, book) =>
      newProviderInvoice(input as ProviderInvoiceInput, id, book),
  },
  disputes: {
    prefix: 'dp_',
    first: firstDisputes,
    fresh: (input, id, book) => newDispute(input as DisputeInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/**
 * Stands in for the payment provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class PaymentProviderInMemory {
  private readonly shelves = new Map<string, Shelf>();
  private readonly answered = new Map<string, Response>();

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

    const isKnown =
      request.headers.get('Authorization') === `Basic ${btoa(`${DEMO_KEY}:`)}`;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);
    const once = request.headers.get('Idempotency-Key');
    const before = once && this.answered.get(once);
    if (before) return before.clone();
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
  const after = url.searchParams.get('starting_after');
  const start = after ? rows.findIndex(({ id }) => id === after) + 1 : 0;
  const end = start + Number(url.searchParams.get('limit') ?? 100);
  return Response.json({
    data: rows.slice(start, end),
    has_more: end < rows.length,
  });
}

function refuse(status: number, message: string): Response {
  return Response.json(
    { error: { type: 'invalid_request', message } },
    { status },
  );
}
