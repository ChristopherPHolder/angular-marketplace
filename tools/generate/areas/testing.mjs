/** `<area>/<domain>/testing`: everything a test of the domain's pages and widgets needs around it. */
import { existsSync, globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pascal } from '../names.mjs';
import { library, plain, spec } from './code.mjs';
import { domainOf } from './domain.mjs';
import {
  allDomains,
  allEntities,
  hasApiAround,
  many,
  nameMany,
} from './stores.mjs';
import { symbolsOf } from './symbols.mjs';

const libs = fileURLToPath(new URL('../../../libs', import.meta.url));

/** Whether somebody wrote a library of this domain by hand. */
const hasCodeByHand = ({ path }) =>
  globSync(`${libs}/${path}/{data-access,feature-*,widget-*}/README.md`).some(
    (readme) =>
      // Every shell is by hand, and asks for nothing.
      !readme.includes('/feature-shell/') &&
      !readFileSync(readme, 'utf8').includes('origin:generated'),
  );

/**
 * Whether a test of the fakes can ask the store for its list. A store by hand may
 * have none, and where its own tests use these fakes, asking it would go in a circle.
 */
function canAskStore({ path, storeName }) {
  const { code } = symbolsOf(`${path}/data-access`);
  const store = code.split(`class ${storeName}`)[1];
  if (!store || !/^  list\(/m.test(store)) return false;
  const readme = `${libs}/${path}/data-access/README.md`;
  if (
    !existsSync(readme) ||
    readFileSync(readme, 'utf8').includes('origin:generated')
  )
    return true;
  return !globSync(`${libs}/${path}/data-access/src/**/*.spec.ts`).some(
    (file) => readFileSync(file, 'utf8').includes(`${path}/testing'`),
  );
}

/** Somebody who may do everything here. Pages for anyone are tested as anyone. */
const signIn = ({ access, areaName, name }) =>
  access === 'anyone'
    ? ''
    : `provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [${access === 'permission' ? `'${areaName}.${name}.view', '${areaName}.${name}.manage'` : ''}] }),`;

/** What a page asks for around its own content. */
const aroundPages = ({ pages }) =>
  pages.length
    ? `provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: { find: () => undefined, load: () => Promise.reject(new Error('No layouts here')) } satisfies LayoutRegistry,
    },`
    : '';

export function testingFiles(at) {
  const domain = domainOf(at.domain);
  const { typeName, storeName } = domain;
  const entities = allEntities(domain);
  const own = domain.entities;
  const [first] = domain.main ? [domain.main] : own;
  const provide = `provide${typeName}Fakes`;
  const parts = [];
  // What somebody wrote by hand may ask the server or run actions on its own.
  const byHand = [...allDomains(domain).values()].some(hasCodeByHand);
  const answering = [
    byHand ? 'provideApiClientFake(),' : '',
    byHand ? 'provideActionsFake(),' : '',
  ]
    .filter(Boolean)
    .join('\n    ');
  const asksStore = Boolean(domain.main) && canAskStore(domain);
  if (own.length) {
    parts.push(
      plain(
        `provide-${domain.name}-fakes`,
        `/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ${typeName}Seed {
  ${own.map((entity) => `readonly ${many(entity)}?: readonly ${entity.typeName}[];`).join('\n  ')}
}

/**
 * A market with a backend that lives in memory:
 * \`providers: [${provide}(${first ? `{ ${many(first)}: [] }` : ''})]\`. Ask the fakes for more, such as
 * \`TestBed.inject(${entities[0].typeName}RepositoryFake).refuse(500)\`.
 */
export function ${provide}(${own.length ? `seed: ${typeName}Seed = {}` : ''}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    ${signIn(domain)}
    ${answering}
    ${aroundPages(domain)}
    ${entities.map((entity) => `provide${entity.typeName}RepositoryFake(),`).join('\n    ')}
    provideEnvironmentInitializer(() => {
      ${own.map((entity) => `inject(${entity.typeName}RepositoryFake).set${pascal(entity.plural)}(seed.${many(entity)} ?? ${entity.propertyName}Mother.list(5));`).join('\n      ')}
    }),
  ]);
}
`,
      ),
    );
    parts.push(
      spec(
        `provide-${domain.name}-fakes`,
        `describe(${provide}, () => {
  ${
    domain.main &&
    !['discovery/saved', 'purchase/bag', 'discovery/compare'].includes(
      domain.path,
    )
      ? `it('starts with a few ${nameMany(domain.main)}', async () => {
    TestBed.configureTestingModule({ providers: [${provide}()${hasApiAround(domain) && !byHand ? ', provideApiClientFake()' : ''}] });

${
  asksStore
    ? `    const page = TestBed.runInInjectionContext(() => TestBed.inject(${storeName}).list());

    await expect.poll(() => page.value()?.total).toBe(5);`
    : `    await expect(TestBed.inject(${domain.main.typeName}Repository).list()).resolves.toMatchObject({ total: 5 });`
}
  });

  `
      : ''
  }it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [${provide}({ ${many(first)}: [${first.propertyName}Mother.build({ id: 'demo:9' })] })],
    });

    expect(TestBed.inject(${first.typeName}RepositoryFake).get${pascal(first.plural)}()).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [${provide}()] });
    TestBed.inject(${first.typeName}RepositoryFake).refuse(503);

    await expect(TestBed.inject(${first.typeName}Repository).get('demo:1')).rejects.toMatchObject({ status: 503 });
  });
});
`,
      ),
    );
  } else {
    parts.push(
      plain(
        `provide-${domain.name}-fakes`,
        `/** A market to test in: \`providers: [${provide}({ language: 'de' })]\`. */
export function ${provide}(market: ConfigurationLayer = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', ...market }),
    ${signIn(domain)}
    ${answering}
    ${aroundPages(domain)}
    ${entities.map((entity) => `provide${entity.typeName}RepositoryFake(),`).join('\n    ')}
  ]);
}
`,
      ),
      spec(
        `provide-${domain.name}-fakes`,
        `describe(${provide}, () => {
  it('is a market of its own', () => {
    TestBed.configureTestingModule({ providers: [${provide}()] });

    expect(TestBed.inject(MarketStore).configuration()).toMatchObject({ market: 'wheels', name: 'Wheels' });
  });

  it('can speak another language', () => {
    TestBed.configureTestingModule({ providers: [${provide}({ language: 'de' })] });

    expect(TestBed.inject(MarketStore).configuration().language).toBe('de');
  });
});
`,
      ),
    );
  }
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts,
    testing: [
      'core/configuration/util',
      'core/api/testing',
      'core/actions/testing',
      ...entities.map(({ name }) => `entities/${name}/data-access`),
    ],
  });
}
