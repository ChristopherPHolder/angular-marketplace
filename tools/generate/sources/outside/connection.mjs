/** Writes `sources/<system>/connection`: how a system is asked, and a stand-in for it. */
import { pascal } from '../../names.mjs';
import { formatsFile } from './formats.mjs';
import { bookFile, recordsFile } from './records.mjs';

export function connectionFiles(system) {
  const { name, what, dialect, resources = [], extra = {} } = system;
  const Name = pascal(name);
  const records = resources.map((resource) => ({ resource, ...recordsFile(system, resource) }));
  const writable = records.filter(({ cannotMake }) => !cannotMake);
  const names = new Set();
  for (const { fields } of records) {
    for (const field of fields.flatMap((one) => [one, ...(one.inner ?? [])])) {
      for (const format of field.formats ?? (field.format ? [field.format] : [])) names.add(format);
    }
  }
  names.delete('iso');
  const files = {
    'lib/formats.ts': formatsFile({ source: name, what, names, ownIds: true }),
    'lib/book.ts': bookFile(system),
  };
  for (const { resource, code } of records) files[`lib/${resource.path}.ts`] = code;

  const importsOf = (pick) =>
    records.map((one) => [one.resource.path, pick(one)]).filter(([, all]) => all.length)
      .map(([path, all]) => `import { ${all.join(', ')} } from './${path}';`).join('\n');

  files[`lib/${name}-records.ts`] = `${importsOf(({ resource, cannotMake }) => [resource.record, ...(cannotMake ? [] : [`${resource.record}Input`])]).replaceAll('import {', 'import type {')}

/** What can be asked for, by its name in their addresses. */
export interface ${Name}Records {
${resources.map(({ path, record }) => `  readonly ${/^\w+$/.test(path) ? path : `'${path}'`}: ${record};`).join('\n')}
}
export type ${Name}Resource = keyof ${Name}Records;
${
  writable.length
    ? `
/** What can be made and changed. */
export interface ${Name}Inputs {
${writable.map(({ resource: { path, record } }) => `  readonly ${/^\w+$/.test(path) ? path : `'${path}'`}: ${record}Input;`).join('\n')}
}`
    : ''
}
`;
  files[`lib/${name}-account.ts`] = accountFile(system, Name, writable.length > 0);
  files[`lib/${name}-in-memory.ts`] = memoryFile(system, Name, records, importsOf);
  files[`lib/create-${name}-connection.ts`] = createFile(system, Name);
  files[`lib/create-${name}-connection.spec.ts`] = specFile(system, Name, records);
  files['index.ts'] = `export * from './lib/create-${name}-connection';
export { ${Name}Account } from './lib/${name}-account';
export * from './lib/${name}-records';
export * from './lib/formats';
${resources.map(({ path, record }) => `export type { ${record}${writable.some((one) => one.resource.path === path) ? `, ${record}Input` : ''} } from './lib/${path}';`).join('\n')}
${extra.index ?? ''}`;
  void dialect;
  return { ...files, ...extra.files };
}

const DEMO_KEY = 'demo-key';
/** Their answer to something they refuse, as a test writes it down. */
const refused = (code) =>
  code
    .replace(/: message\b/, ": 'Not today'")
    .replace(/([{,]\s*)message(?=\s*[,}])/, "$1message: 'Not today'")
    .replace(/: status\b/, ': 400')
    .replace(/([{,]\s*)status(?=\s*[,}])/, '$1status: 400');

function accountFile({ name, what, dialect }, Name, canWrite) {
  const { address, headers, all, oneType = 'T', onePath = '', wrap = 'input', change = 'PUT', waitFor, problemType, problem, members = '', top = '', fields = '', path = '`/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : \'\'}`', beforeAsk = '', body = 'JSON.stringify(body)', contentType = 'application/json', retry = '', checkOk = 'response.ok', imports = '' } = dialect;
  const typeOne = (type) => oneType.replace(/\bT\b/, type);
  return `import { ApiError } from '@marketplace/core/api/util';
import type { ${canWrite ? `${Name}Inputs, ` : ''}${Name}Records, ${Name}Resource } from './${name}-records';
${imports}

/** How to get there. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

const ADDRESS = '${address}';
/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;
${top}

/**
 * ${dialect.about}
 */
export class ${Name}Account {
  ${fields}
  constructor(
    private readonly market: string,
    private readonly reach: Reach,
  ) {}

  /** Everything of one kind, however many pages that takes. */
  async all<R extends ${Name}Resource>(resource: R): Promise<readonly ${Name}Records[R][]> {
    ${all.replaceAll('RECORD', `${Name}Records[R]`)}
  }

  async one<R extends ${Name}Resource>(resource: R, id: string): Promise<${Name}Records[R] | undefined> {
    try {
      return await this.read<R>(await this.send('GET', this.path(resource, id)));
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }
${
  canWrite
    ? `
  async create<R extends keyof ${Name}Inputs>(resource: R, input: ${Name}Inputs[R]): Promise<${Name}Records[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), ${wrap}));
  }

  async change<R extends keyof ${Name}Inputs>(resource: R, id: string, input: ${Name}Inputs[R]): Promise<${Name}Records[R]> {
    return this.read<R>(await this.send('${change}', this.path(resource, id), ${wrap}));
  }

  async remove(resource: keyof ${Name}Inputs, id: string): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
  }
`
    : ''
}
  ${members}

  private path(resource: ${Name}Resource, id?: string): string {
    return ${path};
  }

  private async read<R extends ${Name}Resource>(response: Response): Promise<${Name}Records[R]> {
    const answer = (await response.json()) as ${typeOne(`${Name}Records[R]`)};
    return answer${onePath};
  }

  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(method: string, path: string, body?: unknown): Promise<Response> {
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body);
      if (${checkOk}) return response;
      ${retry}
      if (response.status === 429 && attempt < ATTEMPTS) {
        await this.reach.wait(${waitFor});
        continue;
      }
      const answer = (await response.json().catch(() => ({}))) as ${problemType};
      throw new ApiError(ourStatus(response.status), ${problem} ?? '${what[0].toUpperCase() + what.slice(1)} refused, and didn’t say why');
    }
  }

  private async ask(method: string, path: string, body?: unknown): Promise<Response> {
    ${beforeAsk}
    try {
      return await this.reach.fetch(ADDRESS + path, {
        method,
        headers: { ${headers}${contentType ? `, ...(body !== undefined && { 'Content-Type': '${contentType}' })` : ''} },
        ...(body !== undefined && { body: ${body} }),
      });
    } catch {
      throw new ApiError(0, '${what[0].toUpperCase() + what.slice(1)} doesn’t answer');
    }
  }
}

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
`;
}

function memoryFile({ name, what, dialect }, Name, records, importsOf) {
  const { address, allowed, refusal, page, wrapOne = 'row', unwrap = 'body', change = 'PUT', routes = '', helpers = '', memoryImports = '', readBody = '(await request.json()) as unknown', parse } = dialect;
  const base = new URL(address).pathname.replace(/\/$/, '');
  const cases = records.map(({ resource: { path, record, prefix = '' }, cannotMake, readsBook }) =>
    `'${path}': { prefix: '${prefix}', first: first${pascal(path)}${cannotMake ? '' : `, fresh: (input, id${readsBook ? ', book' : ''}) => new${record}(input as ${record}Input, id${readsBook ? ', book' : ''})`} }`,
  );
  return `import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Book, openBook } from './book';
${importsOf(({ resource, cannotMake }) => [`first${pascal(resource.path)}`, ...(cannotMake ? [] : [`${resource.record}Input`, `new${resource.record}`])]).replace(/, (\w+Input)/g, ', type $1')}
${memoryImports}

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
  ${cases.join(',\n  ')},
};

interface Shelf {
  readonly book: Book;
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
  ${dialect.memoryFields ?? ''}

  constructor(private readonly now: () => Date) {}

  /** Fills in what the market sells. Asking twice changes nothing. */
  open(market: MarketConfiguration): void {
    if (this.shelves.has(market.market)) return;
    this.shelves.set(market.market, { book: openBook(market, this.now()), rows: new Map() });
  }

  readonly fetch: typeof globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    const [market = '', resource = '', id] = url.pathname
      .slice(${base.length + 1})
      .split('/')
      .map(decodeURIComponent);
    ${routes.includes('BEFORE_AUTH') ? routes.split('BEFORE_AUTH')[0] : ''}
    const isKnown = ${allowed};
    if (!isKnown) return refuse(401, 'This key is not known');
    const shelf = this.shelves.get(market);
    ${routes.includes('BEFORE_AUTH') ? routes.split('BEFORE_AUTH')[1] : routes}
    const kind = KINDS[resource];
    if (!shelf || !kind) return refuse(404, 'There is nothing here');
    const rows = this.rowsOf(shelf, resource, kind);

    if (!id) {
      if (request.method === 'GET') return page([...rows.values()], url);
      if (!kind.fresh) return refuse(405, 'This can only be read');
      const body = ${readBody};
      let number = rows.size + 1;
      while (rows.has(kind.prefix + number)) number++;
      const row = kind.fresh(${unwrap}, kind.prefix + number, shelf.book);
      rows.set(row.id, row);
      return Response.json(${wrapOne}, { status: 201 });
    }
    const row = rows.get(id);
    if (!row) return refuse(404, \`There is no \${id}\`);
    if (request.method === 'GET') return Response.json(${wrapOne});
    if (!kind.fresh) return refuse(405, 'This can only be read');
    if (request.method === 'DELETE') {
      rows.delete(id);
      return new Response(null, { status: 204 });
    }
    const body = ${readBody};
    const changed = { ...row, ...(${unwrap} as object) };
    rows.set(id, changed);
    return Response.json(${wrapOne.replace(/\brow\b/, 'changed')});
  };

  private rowsOf({ book, rows }: Shelf, resource: string, kind: Kind): Map<string, Row> {
    let known = rows.get(resource);
    if (!known) {
      known = new Map(kind.first(book).map((row) => [row.id, row]));
      rows.set(resource, known);
    }
    return known;
  }
}

/** One page of a list, the way they cut it. */
function page(rows: readonly Row[], url: URL): Response {
  ${page}
}

function refuse(status: number, message: string): Response {
  return Response.json(${refusal}, { status });
}
`;
}

function createFile({ name, what, about, extra = {} }, Name) {
  return `import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Reach, ${Name}Account } from './${name}-account';
import { DEMO_KEY, ${Name}InMemory } from './${name}-in-memory';

export interface ${Name}Options {
  /** How to reach the real one. Without it, a stand-in answers from memory. */
  readonly fetch?: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key?: string;
  readonly now?: () => Date;
  /** For tests, which have no time to wait. */
  readonly wait?: Reach['wait'];
}

/** ${about} */
export class ${Name}Connection {
  private readonly accounts = new Map<string, ${Name}Account>();

  constructor(
    private readonly reach: Reach,
    private readonly standIn?: ${Name}InMemory,
  ) {}

  /** Every market has an account of its own there. */
  account(market: MarketConfiguration): ${Name}Account {
    this.standIn?.open(market);
    const known = this.accounts.get(market.market);
    if (known) return known;
    const account = new ${Name}Account(market.market, this.reach);
    this.accounts.set(market.market, account);
    return account;
  }
}

/** Reaches ${what}. Once per server is enough. */
export function create${Name}Connection({
  fetch,
  key = DEMO_KEY,
  now = () => new Date(),
  wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds)),
}: ${Name}Options = {}): ${Name}Connection {
  const standIn = fetch ? undefined : new ${Name}InMemory(now);
  return new ${Name}Connection({ fetch: fetch ?? standIn?.fetch ?? globalThis.fetch, key, now, wait }, standIn);
}
${extra.create ?? ''}`;
}

/** One test for each kind that points at another one of the same system. */
const mentions = (records) =>
  records.flatMap(({ resource, fields }) =>
    fields
      .filter(({ reference, own }) => reference && own)
      .map(({ reference, theirs }) => [
        resource.path,
        theirs,
        records.find((one) => one.resource.entity === reference).resource.path,
      ]),
  );

function specFile({ name, dialect, resources, tests = '' }, Name, records) {
  const { emptyPage, sentHeaders, busyHeaders, waited, refusalSample, before = '' } = dialect;
  const [first] = resources;
  const biggest = resources.find(({ big }) => big) ?? first;
  return `import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { create${Name}Connection } from './create-${name}-connection';

const harbour = mergeConfiguration({
  market: 'harbour',
  catalog: {
    bicycle: { label: 'Bicycle', attributes: [{ name: 'gears', label: 'Gears', type: 'number', required: true }] },
  },
});
const { now } = fixedClock();

describe(create${Name}Connection, () => {
  it('collects every page', async () => {
    const all = await create${Name}Connection({ now }).account(harbour).all('${biggest.path}');

    expect(all.length).toBeGreaterThan(${dialect.pageSize ?? 0});
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });

  it('shows its key the way they want it', async () => {
    const { account, requests } = setup(${emptyPage});

    await account.all('${first.path}');

    ${dialect.checkSent ?? `expect(Object.fromEntries(requests[${dialect.sentAt ?? 0}].headers)).toMatchObject(${sentHeaders});`}
  });

  it('is refused with a key they don’t know', async () => {
    const account = create${Name}Connection({ now, key: 'guessed' }).account(harbour);

    await expect(account.all('${first.path}')).rejects.toMatchObject({ status: 502 });
  });

  it('waits as long as they ask for, and tries again', async () => {
    const { account, waits } = setup(new Response('{}', { status: 429, headers: ${busyHeaders ?? '{}'} }), ${emptyPage});

    expect(await account.all('${first.path}')).toEqual([]);
    expect(waits).toEqual([${waited}]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(Response.json(${refusalSample ?? refused(dialect.refusal)}, { status: 400 }));

    await expect(account.all('${first.path}')).rejects.toMatchObject({ status: 422, message: 'Not today' });
  });

${mentions(records)
    .slice(0, 4)
    .map(
      ([path, field, target]) => `  it('knows every one of ${target} that ${path} mention', async () => {
    const account = create${Name}Connection({ now }).account(harbour);
    const known = new Set((await account.all('${target}')).map(({ id }) => id));

    const mentioned = (await account.all('${path}')).map((one) => one.${field});

    expect(mentioned.filter((id) => id && !known.has(id))).toEqual([]);
  });

`,
    )
    .join('')}  it('says so when nobody answers', async () => {
    const account = create${Name}Connection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.all('${first.path}')).rejects.toMatchObject({ status: 0 });
  });
${tests}
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const waits: number[] = [];
  ${before}
  const connection = create${Name}Connection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: 'secret',
    now,
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  return { account: connection.account(harbour), requests, waits };
}
`;
}
