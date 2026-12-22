import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstMetrics } from './metrics';

interface Row {
  readonly id: string;
}
interface Kind {
  readonly first: (book: Book) => readonly Row[];
}
const KINDS: Readonly<Record<string, Kind>> = {
  metrics: { first: firstMetrics },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';

/** The two questions our client asks: everything, or one by its id. */
const STATEMENT = /^select \* from (\w+)( where id = :id)?$/;

interface Question {
  readonly statement: string;
  readonly parameters: Readonly<Record<string, string>>;
}

/**
 * Stands in for the data warehouse as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class DataWarehouseInMemory {
  private readonly shelves = new Map<string, Shelf>();
  /** What was asked, until somebody fetches the answer. */
  private readonly jobs = new Map<string, Question>();
  private last = 0;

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
      request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);

    if (!shelf || resource !== 'jobs')
      return refuse(404, 'There is nothing here');
    if (!id) {
      const question = (await request.json()) as Question;
      if (!KINDS[STATEMENT.exec(question.statement)?.[1] ?? ''])
        return refuse(400, 'Nobody understands this question');
      const job = `job-${++this.last}`;
      this.jobs.set(job, question);
      return Response.json({ id: job, state: 'RUNNING' }, { status: 202 });
    }
    const question = this.jobs.get(id);
    const [, table = '', byId] =
      STATEMENT.exec(question?.statement ?? '') ?? [];
    const kind = KINDS[table];
    if (!question || !kind) return refuse(404, `There is no job ${id}`);
    this.jobs.delete(id);
    const all = [...this.rowsOf(shelf, table, kind).values()];
    const rows = byId
      ? all.filter((row) => row.id === question.parameters['id'])
      : all;
    const columns = Object.keys(all[0] ?? {});
    return Response.json({
      id,
      state: 'DONE',
      columns,
      rows: rows.map((row) =>
        columns.map(
          (column) => (row as unknown as Record<string, unknown>)[column],
        ),
      ),
    });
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
  return Response.json({ reason: message }, { status });
}
