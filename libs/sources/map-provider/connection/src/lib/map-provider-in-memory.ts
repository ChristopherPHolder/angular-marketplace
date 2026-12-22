import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstPlaces, type SavedPlaceInput, newSavedPlace } from './places';
import { featureAt, findFeatures, groundIn } from './atlas';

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
  places: {
    prefix: 'pl_',
    first: firstPlaces,
    fresh: (input, id, book) =>
      newSavedPlace(input as SavedPlaceInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/**
 * Stands in for the map provider as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class MapProviderInMemory {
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
      .slice(4)
      .split('/')
      .map(decodeURIComponent);

    const isKnown = url.searchParams.get('key') === DEMO_KEY;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);
    const asked = (name: string) =>
      (url.searchParams.get(name) ?? '').split(',').map(Number);
    // Streets are called what people there call them, whatever language somebody asks in.
    const language = shelf?.books(resource).world.language ?? 'en';
    const collection = (features: readonly object[]) =>
      Response.json({ type: 'FeatureCollection', features });
    if (resource === 'geocode')
      return collection(
        findFeatures(
          url.searchParams.get('text') ?? '',
          asked('near'),
          language,
        ),
      );
    if (resource === 'reverse')
      return collection(featureAt(asked('point'), language));
    if (resource === 'ground')
      return collection(groundIn(asked('box'), language));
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
  const from = Number(url.searchParams.get('from') ?? 0);
  const end = from + Number(url.searchParams.get('limit') ?? 50);
  const next = new URL(url);
  next.searchParams.delete('key');
  next.searchParams.set('from', String(end));
  return Response.json({
    results: rows.slice(from, end),
    next: end < rows.length ? next : null,
  });
}

function refuse(status: number, message: string): Response {
  return Response.json({ error_message: message }, { status });
}
