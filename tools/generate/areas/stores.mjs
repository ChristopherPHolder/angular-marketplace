/** `<area>/<domain>/data-access`: the store, and what answers its actions. */
import { planLibraries } from '../../map/libraries.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { camel, pascal, slug } from '../names.mjs';
import { library, plain, spec } from './code.mjs';
import { domainOf, sideOf } from './domain.mjs';
import { symbolsOf } from './symbols.mjs';
import { MORE_STORES, SPECIAL_STORES } from './special-stores.mjs';
import {
  OPENS,
  OPERATIONS,
  REPORTS,
  MORE_SPLITS,
  SPLITS,
  TOPICS,
  createVerb,
  stepOf,
} from './topics.mjs';

export { createVerb };

export function dataAccessFiles(at) {
  const domain = domainOf(at.domain);
  const special = SPECIAL_STORES[domain.path];
  const parts = [
    ...(special ? special(domain) : storeParts(domain)),
    ...(MORE_STORES[domain.path]?.() ?? []),
  ];
  const handlers = domain.handles
    .filter((name) => name in OPENS)
    .flatMap((name) => handlerParts(domain, name));
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts: [...parts, ...handlers],
    testing: [
      // Theirs first: `marketMother` is also a name in the configuration's.
      ...allEntities(domain).map(({ name }) => `entities/${name}/testing`),
      'core/api/testing',
      ...(allEntities(domain).some(({ name }) => name === 'market')
        ? ['entities/market/testing']
        : []),
      'core/configuration/testing',
      'core/storage/testing',
    ],
  });
}

export const many = (entity) => camel(entity.plural.replaceAll('-', ' '));
/** `market` is the market a store works in. */
export const readerOf = ({ variable }) =>
  variable === 'market' ? 'oneMarket' : variable;
const lower = (label) => label[0].toLowerCase() + label.slice(1);
export const nameMany = (entity) => lower(entity.labelMany);
export const nameOne = (entity) => lower(entity.label);

/** What is asked for. Who sells here also buys, so it says which side it means. */
const asking = (domain, entity) => {
  const side = sideOf(domain.areaName, entity);
  return `{ ${side ? `side: '${side}', ` : ''}...asked }`;
};

/** What a store says about each topic it sends. */
const topicsOf = (domain) =>
  domain.sends
    .map((name) => ({ name, ...TOPICS[name] }))
    .filter(({ on }) => on);

function pushOf({ name, when, text, value, tone, action }, subject) {
  const push = `this.notifications.push({
      topic: '${name}',
      text: ${JSON.stringify(text)},
      ${value ? `values: { what: ${subject}.${value} },` : ''}
      ${tone ? `tone: '${tone}',` : ''}
      ${action ? `action: { label: '${action[0]}', name: '${action[1]}', params: { ${action[2]}: ${subject}.id } },` : ''}
    });`;
  return when
    ? `if (${subject}.status === '${when}') {\n    ${push}\n    }`
    : push;
}

/** The store of another domain. Not named like a method that lists records. */
function usedName({ others }, used) {
  const name = camel(used);
  return others.some((entity) => many(entity) === name) ? `${name}Store` : name;
}

function storeParts(domain) {
  const { main, others, storeName, uses, verbs, asks, keeps, hears, area } =
    domain;
  const topics = topicsOf(domain);
  const on = (moment) => topics.filter((topic) => topic.on === moment);
  const reports = area.core.includes('reporting')
    ? REPORTS[domain.path]
    : undefined;
  const reading = [];
  const fields = [];
  const methods = [];
  const before = [];
  const mayRemove = domain.canRemove;
  const isNotifying = topics.length > 0 || hears.length > 0;

  for (const entity of [main, ...others].filter(Boolean)) {
    fields.push(
      `private readonly ${many(entity)}Loader = inject(${entity.typeName}Loader);`,
    );
  }
  if (main)
    fields.push(
      `private readonly repository = inject(${main.typeName}Repository);`,
    );
  if (isNotifying)
    fields.push('private readonly notifications = inject(Notifications);');
  if (reports) fields.push('private readonly reports = inject(Reports);');
  // A domain about markets has a `market()` of its own.
  const marketStore = domain.entities.some(({ name }) => name === 'market')
    ? 'marketStore'
    : 'market';
  if (asks || keeps) {
    fields.push('private readonly api = inject(ApiClient);');
    fields.push(`private readonly ${marketStore} = inject(MarketStore);`);
  }
  // Some domains are written by hand and have no store to build on.
  // Only those this one tells to load again: anything else would be asked for and never used.
  const stores = uses.filter(
    (used) =>
      main &&
      symbolsOf(`${domain.areaName}/${used}/data-access`).names.has(
        `${pascal(used)}Store`,
      ) &&
      canRefresh(domain, used),
  );
  for (const used of stores) {
    fields.push(
      `private readonly ${storeField(domain, used)} = inject(${pascal(used)}Store);`,
    );
  }

  if (main) {
    const { typeName, variable } = main;
    const refreshes = hears.map(
      (topic) => `this.notifications.about('${topic}')();`,
    );
    fields.push('private readonly version = signal(0);');
    methods.push(`/** ${main.labelMany}, a page at a time. Loads again when something changed here${hears.length ? ', or when others say so' : ''}, and nothing while there is no request. */
  list(request: () => ListRequest | undefined = () => ({})): ResourceRef<Page<${typeName}> | undefined> {
    const found = this.${many(main)}Loader.list(${
      sideOf(domain.areaName, main)
        ? `() => {
      const asked = request();
      return asked && ${asking(domain, main)};
    }`
        : 'request'
    });
    return reloadOn(found, ${
      refreshes.length
        ? `() => {
      this.version();
      ${refreshes.join('\n      ')}
    }`
        : 'this.version'
    });
  }

  one(id: () => string | undefined): ResourceRef<${typeName} | undefined> {
    return this.${many(main)}Loader.one(id);
  }

  /** How many there are, such as \`count({ ${main.statuses.length ? `status: '${main.statuses[0].value}'` : 'id: … '} })\`. */
  count(filters: Readonly<Record<string, string>> = {}): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }`);
    if (main.statuses.length) {
      const allowed = verbs.length ? verbs : [];
      if (allowed.length) {
        before.push(`/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<${typeName}Status>[] = [
  ${allowed.map(stepOf).join(',\n  ')},
];`);
        methods.push(`/** What can be done with this one now. */
  steps(${variable}: ${typeName}): readonly NextStep<${typeName}Status>[] {
    const next = next${typeName}Statuses(${variable});
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(${variable}: ${typeName}, status: ${typeName}Status): Promise<${typeName}> {
    const moved = await this.repository.change(${variable}.id, { status });
    ${topics
      .filter((topic) => main.statuses.some(({ value }) => value === topic.on))
      .map(
        (topic) =>
          `if (status === '${topic.on}') {\n    ${pushOf(topic, 'moved')}\n    }`,
      )
      .join('\n    ')}
    this.refresh();
    return moved;
  }`);
      }
    }
    const creating = createVerb(domain);
    const isTold = on('create').length > 0;
    methods.push(`async ${creating}(draft: ${typeName}Draft): Promise<${typeName}> {
    const ${isTold ? 'created' : variable} = await this.repository.create(draft);
    ${on('create')
      .map((topic) => pushOf(topic, 'created'))
      .join('\n    ')}
    this.refresh();
    return ${isTold ? 'created' : variable};
  }

  async change(id: string, changes: Partial<${typeName}Draft>): Promise<${typeName}> {
    const ${variable} = await this.repository.change(id, changes);
    this.refresh();
    return ${variable};
  }${
    mayRemove
      ? `

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }`
      : ''
  }`);
    for (const topic of topics.filter((one) => one.on in OPERATIONS)) {
      methods.push(
        OPERATIONS[topic.on].code((subject) => pushOf(topic, subject), topic),
      );
    }
    methods.push(`/** Lists that are open load again${stores.length ? ', also where this one leaves traces' : ''}. */
  refresh(): void {
    this.version.update((version) => version + 1);
    ${stores
      .map((used) => `this.${storeField(domain, used)}.refresh();`)
      .join('\n    ')}
  }`);
  }
  for (const entity of others) {
    methods.push(`${many(entity)}(request: () => ListRequest | undefined = () => ({})): ResourceRef<Page<${entity.typeName}> | undefined> {
    return this.${many(entity)}Loader.list(${
      sideOf(domain.areaName, entity)
        ? `() => {
      const asked = request();
      return asked && ${asking(domain, entity)};
    }`
        : 'request'
    });
  }

  ${readerOf(entity)}(id: () => string | undefined): ResourceRef<${entity.typeName} | undefined> {
    return this.${many(entity)}Loader.one(id);
  }`);
    // A market may choose what a block shows, one by one.
    if (domain.areaName === 'blocks' && entity.name === 'listing') {
      methods.push(`/** These ones, in this order. */
  chosenListings(ids: () => readonly string[]): ResourceRef<readonly Listing[] | undefined> {
    return this.listingsLoader.many(ids);
  }`);
    }
  }
  if (reports) {
    before.push(`/** The numbers this is about, the most telling one first. */
export const ${constantOf(domain.name)}_METRICS = [
  ${reports.map(([name, label, unit = 'number']) => `{ name: '${name}', label: '${label}', unit: '${unit}' }`).join(',\n  ')},
] as const;`);
    methods.push(`/** One number, day by day. Call it where \`inject()\` works. */
  report(name: string, range: () => DateRange): ResourceRef<MetricReport | undefined> {
    return this.reports.metric(name, range);
  }${
    SPLITS[domain.path]
      ? `

  /** The first number, split by ${SPLITS[domain.path]}. */
  parts(range: () => DateRange): ResourceRef<readonly BreakdownPart[] | undefined> {
    return this.reports.breakdown('${reports[0][0]}', '${SPLITS[domain.path]}', range);
  }`
      : ''
  }`);
    const more = MORE_SPLITS[domain.path];
    if (more) {
      methods.push(`/** ${more.doc} */
  ${more.call}(range: () => DateRange): ResourceRef<readonly BreakdownPart[] | undefined> {
    return this.reports.breakdown('${more.metric}', '${more.by}', range);
  }`);
    }
  }
  if (asks) {
    before.push(`/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}`);
    methods.push(`/**
   * Sends what somebody filled in.
   *
   * @param what the form, such as \`${asks}\`
   * @param about the id of what it is about, if anything
   */
  async send(what: string, answers: Readonly<Record<string, unknown>>, about?: string): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(\`markets/\${this.${marketStore}.configuration().market}/requests\`, {
      kind: \`${domain.path}/\${what}\`,
      about,
      answers,
    });
    ${on('send')
      .map((topic) => pushOf(topic))
      .join('\n    ')}
    ${main ? 'this.refresh();' : ''}
    return sent;
  }`);
  }
  // A domain with nothing else to do still keeps what somebody chose.
  if (keeps || (!methods.length && !asks)) {
    methods.push(`/** What was kept for a page. An empty object when nobody changed anything. */
  settings(page: string): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(page: string, values: Readonly<Record<string, unknown>>): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
    ${on('save')
      .map((topic) => pushOf(topic))
      .join('\n    ')}
  }

  private settingsPath(page: string): string {
    const { market } = this.${marketStore}.configuration();
    return \`markets/\${market}/settings/${domain.path}/\${page}\`;
  }`);
  }
  if (!methods.length) {
    throw new Error(`${domain.path}: its store has nothing to do`);
  }
  const code = `${before.join('\n\n')}

/** ${domain.purpose} */
@Service()
export class ${storeName} {
  ${fields.join('\n  ')}

  ${methods.join('\n\n  ')}
}
`;
  return [plain(storeName, code), spec(storeName, storeSpec(domain, topics))];
}

/** A domain named after what it keeps, such as `lots`, would hide the list of them. */
const storeField = (domain, used) =>
  allEntities(domain).some((entity) => many(entity) === camel(used))
    ? `${camel(used)}Store`
    : camel(used);

/** Whether the store of a domain in the same area keeps a list. */
const PLANNED = planLibraries();

/** Whether the store of a used domain is there, under the usual name. */
const canInject = (domain, used) => {
  const path = `${domain.areaName}/${used}`;
  return PLANNED.has(`${path}/data-access`) && !isHandWritten(path);
};

const canRefresh = (domain, used) => {
  const other = domainOf(`${domain.areaName}/${used}`);
  return (
    Boolean(other.main) &&
    !SPECIAL_STORES[other.path] &&
    !isHandWritten(other.path)
  );
};

/** One written by hand may work in its own way. */
const isHandWritten = (path) => {
  const readme = new URL(
    `../../../libs/${path}/data-access/README.md`,
    import.meta.url,
  );
  return (
    existsSync(readme) &&
    !readFileSync(readme, 'utf8').includes('origin:generated')
  );
};

export const constantOf = (name) =>
  slug(name).replaceAll('-', '_').toUpperCase();

function storeSpec(domain, topics) {
  const { main, storeName, verbs, asks, keeps, others } = domain;
  const tests = [];
  const fakes = [main, ...others].filter(Boolean);
  if (main) {
    const { typeName, variable } = main;
    const manyName = pascal(main.plural);
    const from = main.statuses.find(
      ({ next = [], value }) =>
        next.some((one) => verbs.includes(one)) && value,
    );
    const to = from?.next.find((one) => verbs.includes(one));
    if (domain.canRemove)
      tests.push(`it('lists again after something was removed', async () => {
    const { store, ${variable}Fake } = createStore();
    ${variable}Fake.set${manyName}(${main.propertyName}Mother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect.poll(() => page.value()?.items.map(({ id }) => id)).toEqual(['demo:2']);
  });`);
    if (from) {
      const forbidden = main.statuses.find(
        ({ value, next = [] }) =>
          !next.some((one) => verbs.includes(one)) && value !== from.value,
      );
      const topic = topics.find((one) => one.on === to);
      tests.push(`it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(${main.propertyName}Mother.build({ status: '${from.value}' }))).toContainEqual(${stepOf(to).replace(' }', ' }')});
    ${forbidden ? `expect(store.steps(${main.propertyName}Mother.build({ status: '${forbidden.value}' }))).toEqual([]);` : ''}
  });`);
      tests.push(`it('takes a step${topic ? ' and tells others' : ''}', async () => {
    const { store, ${variable}Fake } = createStore();
    const ${variable} = ${main.propertyName}Mother.build({ status: '${from.value}' });
    ${variable}Fake.set${manyName}([${variable}]);

    await expect(store.move(${variable}, '${to}')).resolves.toMatchObject({ status: '${to}' });

    expect(${variable}Fake.get${manyName}()).toMatchObject([{ status: '${to}' }]);
    ${topic ? `expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic.name}' }]);` : ''}
  });`);
      const other = topics.find(
        (one) =>
          one.on !== to && main.statuses.some(({ value }) => value === one.on),
      );
      if (other) {
        const start = main.statuses.find(({ next = [] }) =>
          next.includes(other.on),
        );
        tests.push(`it('tells others once it is ${main.statuses.find(({ value }) => value === other.on).label.toLowerCase()}', async () => {
    const { store, ${variable}Fake } = createStore();
    const ${variable} = ${main.propertyName}Mother.build({ status: '${start.value}' });
    ${variable}Fake.set${manyName}([${variable}]);

    await store.move(${variable}, '${other.on}');

    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${other.name}' }]);
  });`);
      }
    }
    const created = topics.find((one) => one.on === 'create');
    if (created) {
      tests.push(`it('${created.when ? `says when it is ${main.statuses.find(({ value }) => value === created.when).label.toLowerCase()}` : 'tells others about a new one'}', async () => {
    const { store } = createStore();

    ${
      created.when
        ? `await store.${createVerb(domain)}(${main.propertyName}Mother.build({ status: '${main.statuses.find(({ value }) => value !== created.when).value}' }));
    expect(TestBed.inject(Notifications).open()).toEqual([]);

    await store.${createVerb(domain)}(${main.propertyName}Mother.build({ status: '${created.when}' }));`
        : `await store.${createVerb(domain)}(${main.propertyName}Mother.build());

    `
    }
    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${created.name}' }]);
  });`);
    }
    if (!from) {
      tests.push(`it('counts the ones that fit', async () => {
    const { store, ${variable}Fake } = createStore();
    ${variable}Fake.set${manyName}(${main.propertyName}Mother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });`);
    }
    for (const topic of topics.filter((one) => one.on in OPERATIONS)) {
      tests.push(...OPERATIONS[topic.on].tests(topic.name, topic));
    }
    if (domain.hears.length) {
      tests.push(`it('loads again when it hears something', async () => {
    const { store, ${variable}Fake } = createStore();
    ${variable}Fake.set${manyName}(${main.propertyName}Mother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    ${variable}Fake.set${manyName}(${main.propertyName}Mother.list(2));
    TestBed.inject(Notifications).push({ topic: '${domain.hears[0]}', text: 'Something happened' });

    await expect.poll(() => page.value()?.total).toBe(2);
  });`);
    }
  }
  if (asks) {
    const topic = topics.find((one) => one.on === 'send');
    tests.push(`it('sends what somebody filled in${topic ? ', and says so' : ''}', async () => {
    const { store, api } = createStore();

    await store.send('${asks}', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: { kind: '${domain.path}/${asks}', about: 'demo:7', answers: { note: 'Tuesday, please' } },
      },
    ]);
    ${topic ? `expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic.name}' }]);` : ''}
  });`);
  }
  if (keeps) {
    const page = domain.pages.find(
      ({ does, columns }) => does === 'settings' || columns,
    ).slug;
    tests.push(`it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/${domain.path}/${page}';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() => store.settings('${page}'));
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('${page}', { name: 'Orchard' });

    expect(api.writes).toMatchObject([{ method: 'PUT', path, body: { name: 'Orchard' } }]);
  });`);
  }
  if (domain.area.core.includes('reporting') && REPORTS[domain.path]) {
    const [first] = REPORTS[domain.path];
    tests.push(`it('asks for a number in the days somebody chose', async () => {
    const { store, api } = createStore();
    const range = { from: '2026-03-01', to: '2026-03-02' };
    api.onGet('reports/${first[0]}', { metric: '${first[0]}', range, value: 9, before: 4, days: [4, 5] });

    const report = TestBed.runInInjectionContext(() => store.report('${first[0]}', () => range));

    await expect.poll(() => report.value()?.value).toBe(9);
    expect(api.reads).toMatchObject([{ path: 'reports/${first[0]}', params: range }]);
  });`);
  }
  // It only passes on what others have, so what counts is that it asks them.
  const [first] = tests.length ? [] : domain.entities;
  if (first) {
    const { typeName, variable, propertyName, plural } = first;
    const manyName = pascal(plural);
    tests.push(`it('lists what is there, and nothing while there is no request', async () => {
    const { store, ${variable}Fake } = createStore();
    ${variable}Fake.set${manyName}(${propertyName}Mother.list(3));

    const page = TestBed.runInInjectionContext(() => store.${many(first)}(() => ({ pageSize: 2 })));
    const nothing = TestBed.runInInjectionContext(() => store.${many(first)}(() => undefined));

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });`);
  }
  const usesApi =
    asks || keeps || Boolean(domain.area.core.includes('reporting'));
  return `describe(${storeName}, () => {
  ${tests.slice(0, 7).join('\n\n  ')}

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        ${usesApi || hasApiAround(domain) ? 'provideApiClientFake(),' : ''}
        ${allEntities(domain)
          .map(({ typeName }) => `provide${typeName}RepositoryFake(),`)
          .join('\n        ')}
      ],
    });
    return {
      store: TestBed.inject(${storeName}),
      ${usesApi ? 'api: TestBed.inject(ApiClientFake),' : ''}
      ${fakes
        .filter((one) => one === main || one === first)
        .map(
          ({ typeName, variable }) =>
            `${variable}Fake: TestBed.inject(${typeName}RepositoryFake),`,
        )
        .join('\n      ')}
    };
  }
});
`;
}

/** Its own, and those of the stores it uses, all the way down. */
export function allDomains(domain, seen = new Map()) {
  if (seen.has(domain.path)) return seen;
  seen.set(domain.path, domain);
  for (const used of domain.uses)
    allDomains(domainOf(`${domain.areaName}/${used}`), seen);
  return seen;
}
export const allEntities = (domain) => [
  ...new Map(
    [...allDomains(domain).values()]
      .flatMap((one) => one.entities)
      .map((entity) => [entity.name, entity]),
  ).values(),
];
export const hasApiAround = (domain) =>
  [...allDomains(domain).values()].some(
    (one) =>
      one.asks ||
      one.keeps ||
      one.area.core.includes('reporting') ||
      // Written by hand, it may talk to the server in its own way.
      isHandWritten(one.path),
  );

function handlerParts(domain, action) {
  const name = camel(action);
  const page = domain.pages.find((one) => one.slug === OPENS[action]);
  if (OPENS[action] && !page)
    throw new Error(`${domain.path} has no page for ${action}`);
  const path = page?.path ?? domain.path;
  return [
    plain(
      slug(action),
      `/** Answers \`${action}\`: opens ${page ? `“${page.name}”` : 'the first page'}, and passes on what it is about. */
export const ${name}: ActionHandler = async (params) => {
  const { market } = inject(MarketStore).configuration();
  await inject(Router).navigate([marketUrl(market, '${path}')], { queryParams: params });
};
`,
    ),
    spec(
      slug(action),
      `describe('${name}', () => {
  it('opens the page about what was pressed', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([{ path: '**', children: [] }])],
    });

    await TestBed.runInInjectionContext(() => ${name}({ listingId: 'demo:4' }));

    expect(TestBed.inject(Router).url).toBe('/wheels/${path}?listingId=demo:4');
  });
});
`,
    ),
  ];
}
