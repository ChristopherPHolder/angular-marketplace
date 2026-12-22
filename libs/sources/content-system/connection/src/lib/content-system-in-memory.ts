import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
import { firstArticles, type ArticleInput, newArticle } from './articles';
import {
  firstSelections,
  type SelectionInput,
  newSelection,
} from './selections';
import { TRANSLATIONS } from './translations';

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
  articles: {
    prefix: 'art-',
    first: firstArticles,
    fresh: (input, id) => newArticle(input as ArticleInput, id),
  },
  selections: {
    prefix: 'sel-',
    first: firstSelections,
    fresh: (input, id, book) => newSelection(input as SelectionInput, id, book),
  },
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = 'demo-key';
const PAGE = 30;

interface Question {
  readonly action: 'list' | 'get' | 'create' | 'update' | 'delete' | 'texts';
  readonly type?: string;
  readonly id?: string;
  readonly after?: number;
  readonly fields?: object;
  readonly language?: string;
}

const tell = (data: unknown) => Response.json({ data });

/**
 * Stands in for the content system as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class ContentSystemInMemory {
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
    const [market = ''] = url.pathname
      .slice(4)
      .split('/')
      .map(decodeURIComponent);

    const isKnown =
      request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`;
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);

    const {
      action,
      type = '',
      id = '',
      after = 0,
      fields,
      language = '',
    } = (await request.json()) as Question;
    if (action === 'texts') return tell(TRANSLATIONS[language] ?? null);
    const kind = KINDS[type];
    if (!shelf || !kind?.fresh) return refuse(404, 'There is nothing here');
    const rows = this.rowsOf(shelf, type, kind);
    if (action === 'list') {
      const next = after + PAGE;
      return tell({
        items: [...rows.values()].slice(after, next),
        next: next < rows.size ? next : null,
      });
    }
    if (action === 'create') {
      let number = rows.size + 1;
      while (rows.has(kind.prefix + number)) number++;
      const made = kind.fresh(
        fields,
        kind.prefix + number,
        shelf.books(type, this.now()),
      );
      rows.set(made.id, made);
      return tell(made);
    }
    const row = rows.get(id);
    if (action === 'get') return tell(row ?? null);
    if (!row) return refuse(404, `There is no ${id}`);
    if (action === 'delete') {
      rows.delete(id);
      return tell(null);
    }
    const changed = { ...row, ...fields };
    rows.set(id, changed);
    return tell(changed);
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
  return Response.json({ errors: [{ status, message }] }, { status: 200 });
}
