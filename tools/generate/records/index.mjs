/** Writes `libs/records`: see `groups.mjs`. */
import { readFileSync } from 'node:fs';
import { entityOf } from '../areas/about.mjs';
import { columnsOf, optionsConstant } from '../areas/fields-view.mjs';
import { pascal, permissionFor, slug } from '../names.mjs';
import { GROUPS } from './groups.mjs';

const root = new URL('../../../libs/', import.meta.url);
const HOW_IT_APPEARS = [
  'label',
  'highlight',
  'card',
  'tile',
  'header',
  'summary',
  'sponsored-card',
];

const constant = (name) => name.replaceAll('-', '_').toUpperCase();
const quote = (text) => `'${text.replaceAll("'", '’')}'`;

function about(name) {
  const entity = entityOf(name);
  const ui = new URL(`entities/${name}/ui/src/`, root);
  const index = readFileSync(new URL('index.ts', ui), 'utf8');
  const has = (view) => index.includes(`/${name}-${view}/`);
  const inspector = readFileSync(
    new URL(`lib/${name}-inspector/${name}-inspector.ts`, ui),
    'utf8',
  );
  return {
    entity,
    name,
    has,
    Type: entity.typeName,
    Item: pascal(name),
    item: entity.propertyName,
    many: entity.plural.replace(/-(\w)/g, (_, letter) => letter.toUpperCase()),
    plural: pascal(entity.plural),
    slug: slug(entity.plural),
    label: entity.label,
    labelMany: entity.labelMany,
    sort: entity.sort,
    hasStatus: entity.statuses.length > 0,
    choices: entity.fields.filter(({ kind }) => kind === 'choice'),
    saves: inspector.includes('saved = output'),
  };
}

/** How to load one kind of thing, and what to call what it says. */
function dataFile(one) {
  const { entity, name, Item, item, Type, choices } = one;
  const statuses = `${constant(name)}_STATUSES`;
  const model = [
    Type,
    `${item}Title`,
    ...(one.hasStatus ? [statuses] : []),
    ...choices.map((field) => optionsConstant(entity, field)),
  ].sort();
  const columns = columnsOf(entity, 3).map(
    ({ name: field, label, kind, unit }) =>
      `{ name: '${field}', label: ${quote(label)}, kind: '${kind}'${unit ? `, measure: '${unit}'` : ''} }`,
  );
  return `import { ${Item}Loader, ${Item}Repository } from '@marketplace/entities/${name}/data-access';
import { ${model.join(', ')} } from '@marketplace/entities/${name}/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load ${one.labelMany.toLowerCase()}, and what is worth knowing about each. */
export const ${item}Data = recordData<${Type}>({
  loader: ${Item}Loader,
  repository: ${Item}Repository,
  label: ${quote(one.label)},
  failed: ${quote(`We couldn’t load the ${one.labelMany.toLowerCase()}`)},
  titleOf: ${item}Title,
  sort: '${one.sort}',${one.hasStatus ? `\n  statuses: ${statuses},` : ''}
  choices: { ${[
    ...(one.hasStatus ? [`status: ${statuses}`] : []),
    ...choices.map(
      (field) => `${field.name}: ${optionsConstant(entity, field)}`,
    ),
  ].join(', ')} },
  columns: [${columns.join(', ')}],
});
`;
}

/** What draws one kind of thing. */
function viewsFile(one) {
  const { name, Item, item, many } = one;
  const row = `${Item}${one.has('row') ? 'Row' : 'Card'}`;
  const looks = HOW_IT_APPEARS.filter(one.has).map(
    (view) => `${Item}${pascal(view)}`,
  );
  const label = one.hasStatus && one.has('label') ? `${Item}Label` : undefined;
  const views = [
    ...new Set([
      ...[`${Item}Card`, `${Item}Inspector`, `${Item}Ways`, row],
      ...looks,
    ]),
  ].sort();
  return `import { ${views.join(', ')} } from '@marketplace/entities/${name}/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws ${one.labelMany.toLowerCase()}. */
export const ${item}Views: RecordViews = {
  input: '${item}',
  inputs: '${many}',
  ways: ${Item}Ways,
  row: ${row},
  card: ${Item}Card,${label ? `\n  label: ${label},` : ''}
  inspector: ${Item}Inspector,${one.saves ? '' : '\n  isReadOnly: true,'}
  looks: [${looks.join(', ')}],
};
`;
}

const lazily = (all, suffix) =>
  all
    .map(
      (one) =>
        `'${one.name}': async () => (await import('./${one.name}')).${one.item}${suffix}`,
    )
    .join(',\n  ');

const allData = (
  all,
) => `import { RecordData } from '@marketplace/records/parts/util';

/** Every kind of record, by its name. Each is loaded once somebody asks for it. */
const RECORD_DATA: Readonly<Record<string, () => Promise<RecordData>>> = {
  ${lazily(all, 'Data')},
};

/** What to choose from where somebody says which kind. */
export const KIND_LABELS = {
  ${all.map((one) => `'${one.name}': ${quote(one.labelMany)}`).join(',\n  ')},
};

export async function loadRecordData(kind: string): Promise<RecordData> {
  const load = RECORD_DATA[kind];
  if (!load) throw new Error(\`There is no kind of record "\${kind}"\`);
  return load();
}
`;

const allViews = (
  all,
) => `import { RecordViews } from '@marketplace/records/parts/util';

/** What draws every kind of record, by its name. Loaded once somebody asks for it. */
const RECORD_VIEWS: Readonly<Record<string, () => Promise<RecordViews>>> = {
  ${lazily(all, 'Views')},
};

export async function loadRecordViews(kind: string): Promise<RecordViews> {
  const load = RECORD_VIEWS[kind];
  if (!load) throw new Error(\`There is no kind of record "\${kind}"\`);
  return load();
}
`;

const dataSpec = `import { KIND_LABELS, loadRecordData } from './record-data';

describe(loadRecordData, () => {
  it.each(Object.keys(KIND_LABELS))('knows the words behind every choice in the columns of %s', async (kind) => {
    const { columns, choices } = await loadRecordData(kind);

    for (const { name, kind: written } of columns) {
      if (written === 'choice' || written === 'status') {
        expect(choices[name]?.length).toBeGreaterThan(0);
      }
    }
  });

  it('says when there is no such kind', async () => {
    await expect(loadRecordData('spaceship')).rejects.toThrow('spaceship');
  });
});
`;

const viewsSpec = (
  all,
) => `import { Type, reflectComponentType } from '@angular/core';
import { loadRecordViews } from './record-views';

describe(loadRecordViews, () => {
  it.each([${all.map((one) => `'${one.name}'`).join(', ')}])('names the inputs of %s as its views do', async (kind) => {
    const { ways, row, card, inspector, looks, input, inputs } = await loadRecordViews(kind);
    const inputsOf = (view: Type<unknown>) =>
      reflectComponentType(view)?.inputs.map(({ templateName }) => templateName);

    expect(inputsOf(ways)).toContain(inputs);
    expect(inputsOf(inspector)).toContain(input);
    for (const view of [row, card]) {
      expect(inputsOf(view)).toEqual(expect.arrayContaining([input, 'link']));
    }
    for (const view of looks) expect(inputsOf(view)).toContain(input);
  });

  it('says when there is no such kind', async () => {
    await expect(loadRecordViews('spaceship')).rejects.toThrow('spaceship');
  });
});
`;

const group = (domain, all) => `{
  domain: '${domain}',
  entries: [
    ${all
      .map(
        (one) => `{
      kind: '${one.name}',
      path: '${one.slug}',
      page: '${one.name}-record',
      label: ${quote(one.label)},
      labelMany: ${quote(one.labelMany)},
    }`,
      )
      .join(',\n    ')},
  ],
}`;

const routes = (domain, all) => `import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * ${GROUPS[domain][0]}: the records of the market.
 * Only for people with \`${permissionFor('records', domain)}\`.
 */
export const routes: Routes = recordRoutes(${group(domain, all)});
`;

/** Opens the list and the record page of every kind, the way people do. */
const routesSpec = (
  domain,
  all,
) => `import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
${all
  .map(
    (
      one,
    ) => `import { ${one.item}Title } from '@marketplace/entities/${one.name}/model';
import { ${one.item}Mother, provide${one.Type}RepositoryFake, ${one.Type}RepositoryFake } from '@marketplace/entities/${one.name}/testing';`,
  )
  .join('\n')}
import { routes } from './routes';

describe('routes of records/${domain}', () => {
  ${all
    .map(
      (one) => `it('list ${one.slug} and open one of them', async () => {
    const one = ${one.item}Mother.build();
    const harness = await openMarket(provide${one.Type}RepositoryFake());
    TestBed.inject(${one.Type}RepositoryFake).set${one.Item === 'Person' ? 'Users' : one.plural}([one]);

    await harness.navigateByUrl('/${one.slug}');
    expect((await screen.findAllByText(${one.item}Title(one))).length).toBeGreaterThan(0);

    await harness.navigateByUrl(\`/${one.slug}/\${one.id}\`);
    // Some of its views have a heading of their own.
    expect((await screen.findAllByRole('heading', { level: 1, name: ${one.item}Title(one) })).length).toBeGreaterThan(0);
  });`,
    )
    .join('\n\n  ')}

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake('${permissionFor('records', domain)}', '${permissionFor('records', domain, 'manage')}'),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
`;

const everyKind = () =>
  Object.values(GROUPS).flatMap(([, names]) => names.split(' ').map(about));

const FILES = {
  'records/kinds/data-access': () => {
    const all = everyKind();
    return {
      'index.ts': "export * from './lib/record-data';\n",
      'lib/record-data.ts': allData(all),
      'lib/record-data.spec.ts': dataSpec,
      ...Object.fromEntries(
        all.map((one) => [`lib/${one.name}.ts`, dataFile(one)]),
      ),
    };
  },
  'records/kinds/ui': () => {
    const all = everyKind();
    return {
      'index.ts': "export * from './lib/record-views';\n",
      'lib/record-views.ts': allViews(all),
      'lib/record-views.spec.ts': viewsSpec(all),
      ...Object.fromEntries(
        all.map((one) => [`lib/${one.name}.ts`, viewsFile(one)]),
      ),
    };
  },
};

/** @returns paths in `src` → code */
export function filesFor({ path }) {
  if (FILES[path]) return FILES[path]();
  const [, domain, library] = path.split('/');
  if (library !== 'feature-shell' || !GROUPS[domain]) return undefined;
  const all = GROUPS[domain][1].split(' ').map(about);
  return {
    'index.ts': "export * from './lib/routes';\n",
    'lib/routes.ts': routes(domain, all),
    'lib/routes.spec.ts': routesSpec(domain, all),
  };
}
