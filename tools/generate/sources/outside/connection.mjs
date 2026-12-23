/** Writes `sources/<system>/connection`: how a system is asked, and a stand-in for it. */
import { pascal } from '../../names.mjs';
import { formatsFile } from './formats.mjs';
import { bookFile, recordsFile } from './records.mjs';
import { standInFile } from './stand-in.mjs';

export function connectionFiles(system) {
  const { name, what, resources, extra = {} } = system;
  const Name = pascal(name);
  const records = resources.map((resource) => ({
    resource,
    ...recordsFile(system, resource),
  }));
  const writable = records.filter(({ cannotMake }) => !cannotMake);
  const names = new Set();
  for (const { fields } of records) {
    for (const field of fields.flatMap((one) => [one, ...(one.inner ?? [])])) {
      for (const format of field.formats ??
        (field.format ? [field.format] : []))
        names.add(format);
    }
  }
  names.delete('iso');
  const files = {
    'lib/formats.ts': formatsFile({ source: name, what, names, ownIds: true }),
    'lib/book.ts': bookFile(system),
  };
  for (const { resource, code } of records)
    files[`lib/${resource.path}.ts`] = code;

  const importsOf = (pick) =>
    records
      .map((one) => [one.resource.path, pick(one)])
      .filter(([, all]) => all.length)
      .map(([path, all]) => `import { ${all.join(', ')} } from './${path}';`)
      .join('\n');

  files[`lib/${name}-records.ts`] =
    `${importsOf(({ resource, cannotMake }) => [resource.record, ...(cannotMake ? [] : [`${resource.record}Input`])]).replaceAll('import {', 'import type {')}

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
  files[`lib/${name}-account.ts`] = accountFile(
    system,
    Name,
    writable.length > 0,
  );
  files[`lib/${name}-in-memory.ts`] = standInFile(system, records, importsOf);
  files[`lib/create-${name}-connection.ts`] = createFile(system, Name);
  files[`lib/create-${name}-connection.spec.ts`] = specFile(
    system,
    Name,
    records,
  );
  files['index.ts'] = `export * from './lib/create-${name}-connection';
export { ${Name}Account } from './lib/${name}-account';
export * from './lib/${name}-records';
export * from './lib/formats';
${records
  .map(({ resource: { path, record }, fields, cannotMake }) => {
    // Somebody has to read what is packed into one cell.
    const packed = fields
      .filter(({ innerType, type }) => innerType && type === 'string')
      .map(({ innerType }) => innerType);
    return `export type { ${[record, ...(cannotMake ? [] : [`${record}Input`]), ...packed].join(', ')} } from './lib/${path}';`;
  })
  .join('\n')}
${extra.index ?? ''}`;
  return { ...files, ...extra.files };
}

/** Their answer to something they refuse, as a test writes it down. */
const refused = (code) =>
  code
    .replace(/: message\b/, ": 'Not today'")
    .replace(/([{,]\s*)message(?=\s*[,}])/, "$1message: 'Not today'")
    .replace(/: status\b/, ': 400')
    .replace(/([{,]\s*)status(?=\s*[,}])/, '$1status: 400');

function accountFile({ name, what, dialect, resources = [] }, Name, canWrite) {
  const {
    address,
    headers,
    all,
    oneType = 'T',
    onePath = '',
    wrap = 'input',
    change = 'PUT',
    waitFor,
    problemType,
    problem,
    members = '',
    top = '',
    fields = '',
    path = "`/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`",
    beforeAsk = '',
    body = 'JSON.stringify(body)',
    contentType = 'application/json',
    retry = '',
    checkOk = 'response.ok',
    imports = '',
    once = false,
    one,
    pathMethod = true,
    writes,
    send,
    askMethod = true,
  } = dialect;
  const canRemove = resources.some(
    ({ cannot = [] }) => !cannot.includes('remove'),
  );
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
    ${
      one ??
      `try {
      return await this.read<R>(await this.send('GET', this.path(resource, id)));
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }`
    }
  }
${
  writes ??
  (canWrite
    ? `
  async create<R extends keyof ${Name}Inputs>(resource: R, input: ${Name}Inputs[R]): Promise<${Name}Records[R]> {
    return this.read<R>(await this.send('POST', this.path(resource), ${wrap}));
  }

  async change<R extends keyof ${Name}Inputs>(resource: R, id: string, input: ${Name}Inputs[R]): Promise<${Name}Records[R]> {
    return this.read<R>(await this.send('${change}', this.path(resource, id), ${wrap}));
  }

${
  canRemove
    ? `  async remove(resource: keyof ${Name}Inputs, id: string): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
  }
`
    : ''
}`
    : '')
}
  ${members}

${
  pathMethod
    ? `  private path(resource: ${Name}Resource${one ? '' : ', id?: string'}): string {
    return ${path};
  }`
    : ''
}
${
  one
    ? ''
    : `
  private async read<R extends ${Name}Resource>(response: Response): Promise<${Name}Records[R]> {
    const answer = (await response.json()) as ${typeOne(`${Name}Records[R]`)};
    return answer${onePath};
  }
`
}
${
  send ??
  `  /** Waits when they ask for it, and tells what went wrong in our terms. */
  private async send(method: string, path: string, body?: unknown): Promise<Response> {
    ${
      once
        ? `// The same for every attempt, so nobody pays twice.
    const once = crypto.randomUUID();`
        : ''
    }
    for (let attempt = 1; ; attempt++) {
      const response = await this.ask(method, path, body${once ? ', once' : ''});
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
`
}

${
  askMethod
    ? `  private async ask(method: string, path: string, body${once ? ': unknown, once: string' : '?: unknown'}): Promise<Response> {
    ${beforeAsk}
    return this.reachOut(path, {
      method,
      headers: { ${headers}${contentType ? `, ...(body !== undefined && { 'Content-Type': '${contentType}' })` : ''} },
      ...(body !== undefined && { body: ${body} }),
    });
  }
`
    : ''
}
  private async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(ADDRESS + path, init);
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

function specFile(
  { name, dialect, resources, tests = '', testImports = '' },
  Name,
  records,
) {
  const {
    emptyPage,
    sentHeaders,
    busyHeaders = '{}',
    busy,
    waited,
    refusalSample,
    refused: refusedAnswer,
    before = '',
    testAnswer = '',
  } = dialect;
  const [first] = resources;
  const biggest = resources.find(({ big }) => big) ?? first;
  return `import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { create${Name}Connection } from './create-${name}-connection';
${testImports}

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
    const { account, waits } = setup(${busy ?? `new Response('{}', { status: 429, headers: ${busyHeaders} })`}, ${emptyPage});

    expect(await account.all('${first.path}')).toEqual([]);
    expect(waits).toEqual([${waited}]);
  });

  it('passes on why they refused', async () => {
    const { account } = setup(${refusedAnswer ?? `Response.json(${refusalSample ?? refused(dialect.refusal)}, { status: 400 })`});

    await expect(account.all('${first.path}')).rejects.toMatchObject({ status: 422, message: 'Not today' });
  });

${mentions(records)
  .slice(0, 4)
  .map(
    ([
      path,
      field,
      target,
    ]) => `  it('knows every one of ${target} that ${path} mention', async () => {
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

  it('has the same in it, whatever somebody asks for first', async () => {
    const lists = [${resources.map(({ path }) => `'${path}'`).join(', ')}] as const;
    const read = async (order: readonly (typeof lists)[number][]) => {
      const clock = fixedClock();
      const account = create${Name}Connection({ now: clock.now }).account(harbour);
      const found = new Map<string, readonly object[]>();
      for (const list of order) {
        found.set(list, await account.all(list));
        clock.advance({ minutes: 50 });
      }
      return lists.map((list) => found.get(list));
    };

    expect(await read(lists.toReversed())).toEqual(await read(lists));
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
      ${testAnswer}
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
