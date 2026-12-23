/** `contract`, `data-access` and `testing` of an entity. */
import { pascal } from '../names.mjs';
import { entityOf } from '../entities.mjs';
import { sampleJson } from './model.mjs';
import { quote, typeImports, withNames } from './kinds.mjs';

const model = (entity) => `@marketplace/entities/${entity.name}/model`;

export function contractFiles(entity) {
  const { typeName, name, label } = entity;
  return {
    'index.ts': `export * from './lib/${name}-source';`,
    [`lib/${name}-source.ts`]: `import type { DataSource } from '@marketplace/core/api/util';
import type { ${typeName}, ${typeName}Draft } from '${model(entity)}';

/**
 * Whoever keeps ${entity.labelMany.toLowerCase()}: a source on our server, or the repository in
 * the browser that asks it. Rejects with an \`ApiError\`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface ${typeName}Source extends DataSource<${typeName}, ${typeName}Draft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the ${label.toLowerCase()} the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
`,
  };
}

export function dataAccessFiles(entity) {
  const { typeName, name, plural, variable: it, title } = entity;
  const titleField = title.match(/^\w+$/) ? title : title.match(/\w+/)[0];
  const texts = entity.fields.filter(
    (one) =>
      !one.system && ['text', 'long-text', 'reference'].includes(one.kind),
  );
  const isDraftField = texts.some(
    (one) => one.name === titleField && !one.nameField,
  );
  const changed = isDraftField ? titleField : texts[0].name;
  return {
    'index.ts': `export * from './lib/${name}-loader';
export * from './lib/${name}-repository';`,
    [`lib/${name}-repository.ts`]: `import { Service, inject } from '@angular/core';
import { ApiClient, ApiError, ListRequest, Page, toQueryParams, withEmptied } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { ${typeName}Source } from '@marketplace/entities/${name}/contract';
import { ${typeName}, ${typeName}Draft, read${typeName} } from '${model(entity)}';

/** So many ids still fit in one address. */
const IDS_AT_ONCE = 50;

/** The ${entity.labelMany.toLowerCase()} of the current market, from our own backend. */
@Service()
export class ${typeName}Repository implements ${typeName}Source {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async list(request: ListRequest = {}): Promise<Page<${typeName}>> {
    const page = await this.api.get<Page<unknown>>(this.path(), toQueryParams(request));
    return { ...page, items: readAll(page.items) };
  }

  async find(ids: readonly string[]): Promise<readonly ${typeName}[]> {
    const wanted = [...new Set(ids)];
    const parts = Array.from({ length: Math.ceil(wanted.length / IDS_AT_ONCE) }, (_, index) =>
      wanted.slice(index * IDS_AT_ONCE, (index + 1) * IDS_AT_ONCE),
    );
    const answers = await Promise.all(
      parts.map((part) => this.api.get<Page<unknown>>(this.path(), { ids: part.join() })),
    );
    const found = new Map(
      answers.flatMap(({ items }) => readAll(items)).map((one) => [one.id, one]),
    );
    return ids.map((id) => found.get(id)).filter((one) => one !== undefined);
  }

  /** The one with this id. Rejects when there is none. */
  async get(id: string): Promise<${typeName}> {
    return readOne(await this.api.get<unknown>(this.path(id)));
  }

  async create(draft: ${typeName}Draft): Promise<${typeName}> {
    return readOne(await this.api.post<unknown>(this.path(), draft));
  }

  async change(id: string, changes: Partial<${typeName}Draft>): Promise<${typeName}> {
    return readOne(
      await this.api.put<unknown>(this.path(id), withEmptied(changes)),
    );
  }

  remove(id: string): Promise<void> {
    return this.api.delete(this.path(id));
  }

  private path(id?: string): string {
    const all = \`markets/\${this.market.configuration().market}/${plural}\`;
    return id === undefined ? all : \`\${all}/\${encodeURIComponent(id)}\`;
  }
}

/** What isn't complete is left out, so one broken entry doesn't take the list with it. */
function readAll(items: readonly unknown[]): readonly ${typeName}[] {
  return items.map(read${typeName}).filter((one) => one !== undefined);
}

function readOne(value: unknown): ${typeName} {
  const ${it} = read${typeName}(value);
  if (!${it}) throw new ApiError(502, 'The answer made no sense');
  return ${it};
}
`,
    [`lib/${name}-loader.ts`]: `import { ResourceRef, Service, inject, resource, untracked } from '@angular/core';
import { ListRequest, Page, SharedLoads, toQueryParams } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { ${typeName} } from '${model(entity)}';
import { ${typeName}Repository } from './${name}-repository';

/**
 * Loads ${entity.labelMany.toLowerCase()} for a page and follows what is asked for. Call it where
 * \`inject()\` works. What the server loaded is sent along, under an id that says
 * what it holds, so the functions have to know their answer at construction.
 */
@Service()
export class ${typeName}Loader {
  private readonly repository = inject(${typeName}Repository);
  private readonly market = inject(MarketStore);
  private readonly shared = inject(SharedLoads);

  /** One, loaded once for everybody who shows it. Nothing while there is no id. */
  one(id: () => string | undefined): ResourceRef<${typeName} | undefined> {
    return this.shared.follow(() => {
      const one = id();
      return one === undefined ? undefined : { id: this.idFor(one), loader: () => this.repository.get(one) };
    });
  }

  /** These ones, in this order. */
  many(ids: () => readonly string[]): ResourceRef<readonly ${typeName}[] | undefined> {
    return resource({
      id: this.idFor(\`ids:\${untracked(ids).join()}\`),
      params: ids,
      loader: ({ params }) => this.repository.find(params),
    });
  }

  /** One page of them, the way the request describes. Nothing is loaded while there is none. */
  list(request: () => ListRequest | undefined = () => ({})): ResourceRef<Page<${typeName}> | undefined> {
    const first = untracked(request);
    return resource({
      id: this.idFor(first ? \`list:\${JSON.stringify(toQueryParams(first))}\` : 'no list'),
      params: request,
      loader: ({ params }) => this.repository.list(params),
    });
  }

  private idFor(what: string): string {
    return \`${name}:\${untracked(this.market.configuration).market}:\${what}\`;
  }
}
`,
    [`lib/${name}-repository.spec.ts`]: `import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ApiClientFake, provideApiClientFake } from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { ${typeName} } from '${model(entity)}';
import { ${typeName}Loader } from './${name}-loader';
import { ${typeName}Repository } from './${name}-repository';

// Not the mother: that one is built on this library.
const ${it}: ${typeName} = ${JSON.stringify(sampleJson(entity))};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ ...${it}, id: \`demo:\${index + 1}\` }));

describe(${typeName}Repository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = create${typeName}Repository();
    api.onGet('markets/orbit/${plural}', { items: createMany(2), total: 9, page: 2, pageSize: 2 });

    const page = await repository.list({ text: 'comet', sort: '-id', page: 2, filters: { id: 'demo:1' } });

    expect(page).toMatchObject({ items: [{ id: 'demo:1' }, { id: 'demo:2' }], total: 9 });
    expect(api.reads[0].params).toMatchObject({ text: 'comet', sort: '-id', page: 2, 'filter.id': 'demo:1' });
  });

  it('leaves out what came in broken', async () => {
    const { repository, api } = create${typeName}Repository();
    const items = [{ id: 'demo:7' }, ${it}];
    api.onGet('markets/orbit/${plural}', { items, total: 2, page: 1, pageSize: 24 });

    expect((await repository.list()).items).toEqual([${it}]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = create${typeName}Repository();
    const all = createMany(60);
    api.onGet('markets/orbit/${plural}', ({ params }) => {
      const ids = String(params['ids']).split(',');
      return { items: all.filter(({ id }) => ids.includes(id)), total: 0, page: 1, pageSize: 50 };
    });

    const found = await repository.find(['demo:60', 'demo:99', ...all.map(({ id }) => id)]);

    expect(found.slice(0, 2).map(({ id }) => id)).toEqual(['demo:60', 'demo:1']);
    expect(found).toHaveLength(61);
    expect(api.reads).toHaveLength(2);
  });

  it('sends changes to where it came from', async () => {
    const { repository, api } = create${typeName}Repository();
    api.onPut('markets/orbit/${plural}/demo%3A1', ({ body }) => ({ ...${it}, ...(body as object) }));

    const changed = await repository.change('demo:1', { ${changed}: 'Something else' });
    await repository.remove('demo:1');

    expect(changed.${changed}).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { ${changed}: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/${plural}/demo%3A1' },
    ]);
  });
});

describe(${typeName}Loader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = create${typeName}Repository();
    api.onGet('markets/orbit/${plural}/demo%3A1', ${it});
    api.onGet('markets/orbit/${plural}/demo%3A2', { ...${it}, id: 'demo:2' });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() => TestBed.inject(${typeName}Loader).one(id));
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = create${typeName}Repository();
    api.onGet('markets/orbit/${plural}', { items: createMany(2), total: 2, page: 1, pageSize: 24 });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() => TestBed.inject(${typeName}Loader).list(request));
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = create${typeName}Repository();
    api.fail('GET', 'markets/orbit/${plural}', 503);

    const all = TestBed.runInInjectionContext(() => TestBed.inject(${typeName}Loader).list());

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function create${typeName}Repository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(${typeName}Repository),
    api: TestBed.inject(ApiClientFake),
  };
}
`,
  };
}

/** The status and the other things the mother starts with: the ones most tests are about. */
function usualFirst(options) {
  const usual = options.find(({ tone }) => tone === 'success') ?? options[0];
  return [usual, ...options.filter((one) => one !== usual)];
}

const texts = (all) => `[${all.map(quote).join(', ')}]`;

/** What the mother puts into a field, as code that uses \`n\`: 0 for the first. */
function motherValue(field, entity) {
  const { kind, range = [1, 9], days = [-30, 0] } = field;
  const between = (digits) =>
    `between(${range[0]}, ${range[1]}, n${digits ? `, ${digits}` : ''})`;
  if (field.nameOf) {
    const target = entityOf(field.nameOf.entity);
    const main = target.fields.find(
      (one) => one.name === target.title.match(/\w+/)[0],
    );
    const examples =
      main?.examples ??
      entityOf(main?.entity ?? 'listing').fields.find(
        (one) => one.examples && one.name !== 'type',
      ).examples;
    return `pick(${texts(examples)}, n)`;
  }
  switch (kind) {
    case 'number':
      return between();
    case 'percentage':
      return between();
    case 'rating':
      return field.whole ? `5 - (n % 5)` : between(1);
    case 'money':
      return `euros(${between()})`;
    case 'date':
      return days[0] === days[1]
        ? `daysFromStart(${days[0]})`
        : `daysFromStart(between(${days[0]}, ${days[1]}, n))`;
    case 'flag':
      return 'n % 3 === 0';
    case 'choice':
      return `pick(${texts(field.options.map(({ value }) => value))} as const, n)`;
    case 'list':
      return field.entity
        ? `Array.from({ length: ${field.count} }, (_, index) => \`demo:\${n + index + 1}\`)`
        : `someOf(${texts(field.examples)}, n)`;
    case 'picture':
      return 'drawing(n)';
    case 'pictures':
      return `Array.from({ length: ${field.count ?? 3} }, (_, index) => drawing(n + index))`;
    case 'attributes':
      return `{ color: pick(['Red', 'Blue', 'Green'], n), size: between(1, 60, n) }`;
    case 'format':
      return JSON.stringify(field.sample);
    case 'record':
      return JSON.stringify(field.example);
    case 'coordinates':
      return `{ latitude: 40 + n / 100, longitude: -30 - n / 100 }`;
    case 'object':
      return `{ ${motherFields(field.fields, entity)} }`;
    case 'items':
      return `Array.from({ length: ${field.count ?? 2} }, (_, index) => index + n).map((n) => ({ ${motherFields(field.fields, entity)} }))`;
    case 'reference':
      return `\`demo:\${(n % 7) + 1}\``;
    default:
      return field.name === entity.title
        ? `numbered(${texts(field.examples)}, n)`
        : `pick(${texts(field.examples)}, n)`;
  }
}

const motherFields = (fields, entity) =>
  withNames(fields)
    .map((field) => {
      const value = motherValue(field, entity);
      return `${field.name}: ${field.optional ? `n % 4 === 3 ? undefined : ${value}` : value}`;
    })
    .join(',\n');

const HELPERS = {
  START: `/** The day \`fixedClock()\` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');`,
  daysFromStart: `const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();`,
  pick: `const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];`,
  numbered: `/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : \`\${pick(all, n)} \${Math.floor(n / all.length) + 1}\`;`,
  someOf: `const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);`,
  between: `/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));`,
  euros: `const euros = (amount: number): Money => ({ amount, currency: 'EUR' });`,
  drawing: `/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: \`data:image/svg+xml,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(\${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="\${1 + (n % 3) / 2}" fill="hsl(\${(n * 47 + 180) % 360} 40% 40%)"/></svg>\`,
  )}\`,
  alt: \`Drawing \${n + 1}\`,
  width: 800,
  height: 600,
});`,
};
const HELPER_NEEDS = {
  daysFromStart: ['START'],
  numbered: ['pick'],
  START: [],
};

export function testingFiles(entity, { plan }) {
  const { typeName, name, propertyName: item, statuses, plural } = entity;
  const hasRepository =
    !plan.libraries || plan.libraries.includes('data-access');
  const fields = motherFields(entity.fields, entity);
  const status = statuses
    ? `status: pick(${texts(usualFirst(statuses).map(({ value }) => value))} as const, n),`
    : '';
  const body = `${status}\n${fields}`;
  const used = new Set();
  const need = (helper) => {
    used.add(helper);
    for (const other of HELPER_NEEDS[helper] ?? []) need(other);
  };
  for (const helper of Object.keys(HELPERS))
    if (new RegExp(`\\b${helper}\\(`).test(body)) need(helper);
  const types = [];
  if (used.has('euros')) types.push({ kind: 'money' });
  if (used.has('drawing')) types.push({ kind: 'picture' });
  const files = {
    'index.ts': `export * from './lib/${name}.mother';
${hasRepository ? `export * from './lib/${name}-repository.fake';` : ''}`,
    [`lib/${name}.mother.ts`]: `${typeImports(types)}
import type { ${typeName} } from '${model(entity)}';

/**
 * Believable ${entity.labelMany.toLowerCase()}, the same every time. Say only what the test is about:
 * \`${item}Mother.build({ id: 'demo:7' })\`. In a list every one is different.
 */
export const ${item}Mother = {
  build: (changes: Partial<${typeName}> = {}): ${typeName} => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<${typeName}> = {}): readonly ${typeName}[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

${Object.keys(HELPERS)
  .filter((helper) => used.has(helper))
  .map((helper) => HELPERS[helper])
  .join('\n\n')}

function create(n: number): ${typeName} {
  return {
    id: \`demo:\${n + 1}\`,
    ${body}
  };
}
`,
  };
  if (!hasRepository) {
    files[`lib/${name}.mother.spec.ts`] =
      `import { read${typeName} } from '${model(entity)}';
import { ${item}Mother } from './${name}.mother';

describe('${item}Mother', () => {
  it('makes complete ones that differ', () => {
    const all = ${item}Mother.list(5);

    expect(all.map(read${typeName})).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(5);
    expect(all[0]).not.toEqual({ ...all[1], id: all[0].id });
  });

  it('is the same every time, except for what is asked', () => {
    expect(${item}Mother.build()).toEqual(${item}Mother.build());
    expect(${item}Mother.build({ id: 'demo:9' })).toEqual({ ...${item}Mother.build(), id: 'demo:9' });
  });

  it('gives a whole list the same change', () => {
    expect(${item}Mother.list(2, { taxIncluded: false }).map(({ taxIncluded }) => taxIncluded)).toEqual([false, false]);
  });
});
`;
    return files;
  }

  const first = statuses?.[0].value;
  const forbidden = statuses?.find(
    ({ value }) => value !== first && !statuses[0].next.includes(value),
  );
  files[`lib/${name}-repository.fake.ts`] =
    `import { EnvironmentProviders, Service, makeEnvironmentProviders } from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ${typeName}Repository } from '@marketplace/entities/${name}/data-access';
import { ${typeName}, ${typeName}Draft, ${statuses ? `can${typeName}Become, ` : ''}select${pascal(plural)} } from '${model(entity)}';
import { ${item}Mother } from './${name}.mother';

/**
 * Keeps ${entity.labelMany.toLowerCase()} in memory and really lists, finds and changes them.
 * Tell it what there is with \`set${pascal(plural)}()\`.
 */
@Service({ autoProvided: false })
export class ${typeName}RepositoryFake implements Pick<${typeName}Repository, keyof ${typeName}Repository> {
  private items: readonly ${typeName}[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  set${pascal(plural)}(items: readonly ${typeName}[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  get${pascal(plural)}(): readonly ${typeName}[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem = status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<${typeName}>> {
    this.check();
    return select${pascal(plural)}(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly ${typeName}[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<${typeName}> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, \`There is no ${entity.label.toLowerCase()} \${id}\`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ${typeName}Draft): Promise<${typeName}> {
    this.check();
    const id = \`demo:new-\${++this.created}\`;
    const created = ${item}Mother.build({ ${statuses ? `status: ${quote(first)}, ` : ''}...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<${typeName}Draft>): Promise<${typeName}> {
    const before = await this.get(id);
    ${
      statuses
        ? `if (changes.status && !can${typeName}Become(before, changes.status)) {
      throw new ApiError(409, \`\${before.status} can't become \${changes.status}\`);
    }`
        : ''
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provide${typeName}RepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ${typeName}RepositoryFake,
    { provide: ${typeName}Repository, useExisting: ${typeName}RepositoryFake },
  ]);
}
`;
  files[`lib/${name}-repository.fake.spec.ts`] =
    `import { TestBed } from '@angular/core/testing';
import { ${typeName}Repository } from '@marketplace/entities/${name}/data-access';
import { read${typeName} } from '${model(entity)}';
import { ${typeName}RepositoryFake, provide${typeName}RepositoryFake } from './${name}-repository.fake';
import { ${item}Mother } from './${name}.mother';

describe(${typeName}RepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = create${typeName}RepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({ items: [{ id: 'demo:3' }, { id: 'demo:4' }], total: 5, page: 2 });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = create${typeName}RepositoryFake();

    const created = await repository.create(${item}Mother.build());

    expect(fake.get${pascal(plural)}()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });
${
  statuses
    ? `
  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = create${typeName}RepositoryFake();
    fake.set${pascal(plural)}([${item}Mother.build({ status: ${quote(first)} })]);

    ${
      forbidden
        ? `await expect(repository.change('demo:1', { status: ${quote(forbidden.value)} })).rejects.toMatchObject({ status: 409 });`
        : ''
    }
    expect(await repository.change('demo:1', { status: ${quote(statuses[0].next[0])} })).toMatchObject({ status: ${quote(statuses[0].next[0])} });
  });
`
    : ''
}
  it('fails on request', async () => {
    const { repository, fake } = create${typeName}RepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = create${typeName}RepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({ status: 404 });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([{ id: 'demo:2' }]);
  });
});

describe('${item}Mother', () => {
  it('makes complete ones that all differ', () => {
    const all = ${item}Mother.list(12);

    expect(all.map(read${typeName})).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function create${typeName}RepositoryFake() {
  TestBed.configureTestingModule({ providers: [provide${typeName}RepositoryFake()] });
  const fake = TestBed.inject(${typeName}RepositoryFake);
  fake.set${pascal(plural)}(${item}Mother.list(5));
  return { fake, repository: TestBed.inject(${typeName}Repository) };
}
`;
  return files;
}
