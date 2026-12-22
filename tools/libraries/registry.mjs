/**
 * What the app knows about the libraries: every widget, layout, field, action,
 * area and source that exists, by the name the configuration uses.
 *
 * `sync.mjs` writes these files into `apps/marketplace`. Nothing in the app
 * lists a library by hand.
 */
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { camel, pascal, slug } from '../generate/names.mjs';
import { accessTo, map } from '../map/libraries.mjs';
import { importPathOf } from './config-files.mjs';

export const REGISTRY_FOLDERS = [
  'apps/marketplace/src/app/registry',
  'apps/marketplace/src/server/registry',
];

const [APP, SERVER] = REGISTRY_FOLDERS;
const HEADER =
  '// Written by `npm run libraries` from the plan. Changes are overwritten.\n';

/** @returns the files with their code, and what a library should export but doesn't */
export function registryFiles(root) {
  const problems = [];
  const files = {};
  const libraries = createReader(root);

  /** Whether the library is there with this name. An empty one is just early. */
  const has = (path, name) => {
    const code = libraries.codeOf(path);
    if (!code) return false;
    const isExported = new RegExp(
      `export (abstract |async )?(class|const|function) ${name}\\b`,
    ).test(code);
    if (!isExported) problems.push(`${path} doesn't export ${name}`);
    return isExported;
  };
  const load = (path, name) =>
    `() => import('${importPathOf(path)}').then((m) => m.${name})`;
  const domains = map.areas.flatMap((area) =>
    area.domains.map((domain) => ({
      area,
      domain,
      path: `${area.name}/${domain.name}`,
    })),
  );

  const widgets = domains.flatMap(({ domain, path }) =>
    domain.widgets.flatMap((widget) => {
      const library = `${path}/widget-${slug(widget)}`;
      const name = `${pascal(widget)}Widget`;
      return has(library, name)
        ? [`{ name: '${path}/${slug(widget)}', load: ${load(library, name)} }`]
        : [];
    }),
  );
  files[`${APP}/widgets.ts`] = list(
    'widgets',
    'WidgetDefinition',
    '@marketplace/core/widgets/util',
    widgets,
  );

  const layouts = map.layouts.flatMap(({ kind, options }) =>
    options.flatMap((option) => {
      const library = `layouts/${kind}/${slug(option)}`;
      const screens = ['phone', 'desktop'].map((screen) => ({
        screen,
        name: pascal(option) + pascal(screen),
      }));
      if (!screens.every(({ name }) => has(library, name))) return [];
      const loads = screens.map(({ screen, name }) => {
        // One export per file: a lazy chunk holds whatever its file exports,
        // and a phone shouldn't download the desktop version.
        const file = `layouts/${kind}/${slug(option)}.${screen}`;
        files[`${APP}/${file}.ts`] =
          `${HEADER}export { ${name} } from '${importPathOf(library)}';`;
        return `${screen}: () => import('./${file}').then((m) => m.${name})`;
      });
      return [
        `{ kind: '${kind}', name: '${slug(option)}', load: { ${loads} } }`,
      ];
    }),
  );
  files[`${APP}/layouts.ts`] = list(
    'layouts',
    'LayoutDefinition',
    '@marketplace/core/layout/util',
    layouts,
  );

  const fields = map.fields.types.flatMap((type) => {
    const library = `fields/${slug(type)}`;
    const surfaces = map.fields.surfaces.map((surface) => ({
      surface: slug(surface),
      name: pascal(type) + pascal(surface),
    }));
    if (!surfaces.every(({ name }) => has(library, name))) return [];
    const loads = surfaces.map(
      ({ surface, name }) => `'${surface}': ${load(library, name)}`,
    );
    return [`{ type: '${slug(type)}', load: { ${loads} } }`];
  });
  files[`${APP}/fields.ts`] = list(
    'fields',
    'FieldDefinition',
    '@marketplace/core/catalog/util',
    fields,
  );

  const handled = new Map(
    map.links
      .filter(({ via }) => via === 'action')
      .map(({ name, to }) => [name, to]),
  );
  const actions = [...handled].flatMap(([action, to]) => {
    const { area, domain } = domains.find(({ path }) => path === to);
    if (!has(`${to}/data-access`, camel(action))) return [];
    const access = accessTo(area, domain);
    const needs = {
      anyone: '',
      'signed-in': 'signedIn: true,',
      permission: `permission: '${area.name}.${domain.name}.manage',`,
    }[access];
    return [
      `{ name: '${action}', module: '${to}', ${needs} load: ${load(`${to}/data-access`, camel(action))} }`,
    ];
  });
  files[`${APP}/actions.ts`] = list(
    'actions',
    'ActionDefinition',
    '@marketplace/core/actions/util',
    actions,
  );

  const areas = domains
    .filter(({ path }) => has(`${path}/feature-shell`, 'routes'))
    .map(
      ({ path }) =>
        `{ path: '${path}', loadChildren: ${load(`${path}/feature-shell`, 'routes')} }`,
    );
  files[`${APP}/areas.ts`] = `${HEADER}import { Routes } from '@angular/router';

/** Every domain with pages, at the same address in every market. */
export const areas: Routes = [${areas.join(',\n')}];
`;

  const imports = [];
  const sources = map.sources.flatMap(({ name: source, provides }) =>
    provides.flatMap((provided) => {
      const kind = provided.split('/')[1];
      const library = `sources/${source}/${kind}`;
      const create = `create${pascal(source)}${pascal(kind)}Source`;
      if (!has(library, create)) return [];
      imports.push(`import { ${create} } from '${importPathOf(library)}';`);
      return [`{ source: '${source}', kind: '${kind}', create: ${create} }`];
    }),
  );
  files[`${SERVER}/sources.ts`] = `${HEADER}${imports.join('\n')}

/** Every source there is an adapter for. A market chooses among them. */
export const sources = [${sources.join(',\n')}] as const;
`;

  return { files, problems };
}

function list(name, type, from, entries) {
  return `${HEADER}import { ${type} } from '${from}';

export const ${name}: readonly ${type}[] = [${entries.join(',\n')}];
`;
}

function createReader(root) {
  const known = new Map();
  return {
    /** Everything in the library apart from its tests, or nothing while it is empty. */
    codeOf(path) {
      if (!known.has(path)) known.set(path, read(join(root, 'libs', path)));
      return known.get(path);
    },
  };
}

function read(folder) {
  const src = join(folder, 'src');
  if (!existsSync(join(src, 'index.ts'))) return '';
  return globSync('lib/**/*.ts', { cwd: src })
    .filter((file) => !file.endsWith('.spec.ts'))
    .map((file) => readFileSync(join(src, file), 'utf8'))
    .join('\n');
}
