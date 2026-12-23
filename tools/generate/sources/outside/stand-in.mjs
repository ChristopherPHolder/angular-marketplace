/** Writes the stand-in for a system: the same requests, the same answers, from memory. */
import { pascal } from '../../names.mjs';

export const DEMO_KEY = 'demo-key';

/** How a stand-in answers when the system has lists, single things and changes. */
function usualAnswer({ dialect, canWrite, canRemove }) {
  const {
    wrapOne = 'row',
    unwrap = 'body',
    readBody = '(await request.json()) as unknown',
  } = dialect;
  const only = `return refuse(405, 'This can only be read');`;
  const make = `if (!kind.fresh) ${only}
      const body = ${readBody};
      let number = rows.size + 1;
      while (rows.has(kind.prefix + number)) number++;
      const row = kind.fresh(${unwrap}, kind.prefix + number, shelf.books(resource, this.now()));
      rows.set(row.id, row);
      return Response.json(${wrapOne}, { status: 201 });`;
  const remove = `if (request.method === 'DELETE') {
      rows.delete(id);
      return new Response(null, { status: 204 });
    }`;
  const change = `if (!kind.fresh) ${only}
    ${canRemove ? remove : ''}
    const body = ${readBody};
    const changed = { ...row, ...(${unwrap} as object) };
    rows.set(id, changed);
    return Response.json(${wrapOne.replace(/\brow\b/, 'changed')});`;
  return `const kind = KINDS[resource];
    if (!shelf || !kind) return refuse(404, 'There is nothing here');
    const rows = this.rowsOf(shelf, resource, kind);

    if (!id) {
      if (request.method === 'GET') return page([...rows.values()], url);
      ${canWrite ? make : only}
    }
    const row = rows.get(id);
    if (!row) return refuse(404, \`There is no \${id}\`);
    if (request.method === 'GET') return Response.json(${wrapOne});
    ${canWrite ? change : only}`;
}

/**
 * `dialect.beforeSignIn` and `dialect.routes` answer what isn't a list,
 * `dialect.answer` replaces the usual answers altogether.
 */
export function standInFile(
  { name, what, dialect, resources },
  records,
  importsOf,
) {
  const {
    address,
    allowed,
    refusal,
    page,
    beforeSignIn = '',
    routes = '',
    helpers = '',
    standInImports = '',
    standInFields = '',
    standInMembers = '',
    status = 'status',
    parts,
  } = dialect;
  const Name = pascal(name);
  const base = new URL(address).pathname.replace(/\/$/, '');
  const canWrite = records.some(({ cannotMake }) => !cannotMake);
  const canRemove = resources.some(
    ({ cannot = [] }) => !cannot.includes('remove'),
  );
  const answer =
    dialect.answer ?? usualAnswer({ dialect, canWrite, canRemove });
  const cases = records.map(
    ({ resource: { path, record, prefix = '' }, cannotMake, readsBook }) => {
      const book = readsBook ? ', book' : '';
      const fresh = cannotMake
        ? ''
        : `, fresh: (input, id${book}) => new${record}(input as ${record}Input, id${book})`;
      return `'${path}': { ${canWrite ? `prefix: '${prefix}', ` : ''}first: first${pascal(path)}${fresh} }`;
    },
  );
  const imports = importsOf(({ resource, cannotMake }) => [
    `first${pascal(resource.path)}`,
    ...(cannotMake
      ? []
      : [`type ${resource.record}Input`, `new${resource.record}`]),
  ]);
  return `import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, Books, openBooks } from './book';
${imports}
${standInImports}

interface Row {
  readonly id: string;
}
interface Kind {
  ${canWrite ? '/** What their ids start with. */\n  readonly prefix: string;' : ''}
  readonly first: (book: Book) => readonly Row[];
  ${canWrite ? 'readonly fresh?: (input: unknown, id: string, book: Book) => Row;' : ''}
}
const KINDS: Readonly<Record<string, Kind>> = {
  ${cases.join(',\n  ')},
};

interface Shelf {
  readonly books: Books;
  readonly rows: Map<string, Map<string, Row>>;
}

export const DEMO_KEY = '${DEMO_KEY}';
${helpers}

/**
 * Stands in for ${what} as long as a client has none: answers the same requests
 * in the same way, from memory.
 */
export class ${Name}InMemory {
  private readonly shelves = new Map<string, Shelf>();
  ${standInFields}

  constructor(private readonly now: () => Date) {}

  /** Fills in what the market sells. Asking twice changes nothing. */
  open(market: MarketConfiguration): void {
    if (this.shelves.has(market.market)) return;
    this.shelves.set(market.market, { books: openBooks(market, this.now()), rows: new Map() });
  }

  readonly fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    const [${parts ?? `market = '', resource = ''${/\bid\b/.test(answer + routes) ? ', id' : ''}`}] = url.pathname
      .slice(${base.length + 1})
      .split('/')
      .map(decodeURIComponent);
    ${beforeSignIn}
    const isKnown = ${allowed};
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);
    ${routes}
    ${answer}
  };

${standInMembers}
  private rowsOf({ books, rows }: Shelf, resource: string, kind: Kind): Map<string, Row> {
    let known = rows.get(resource);
    if (!known) {
      known = new Map(kind.first(books(resource)).map((row) => [row.id, row]));
      rows.set(resource, known);
    }
    return known;
  }
}
${
  page
    ? `
/** One page of a list, the way they cut it. */
function page(rows: readonly Row[], url: URL): Response {
  ${page}
}
`
    : ''
}
function refuse(status: number, message: string): Response {
  return Response.json(${refusal}, { status${status === 'status' ? '' : `: ${status}`} });
}
`;
}
