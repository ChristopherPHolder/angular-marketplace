/**
 * What the app knows about the libraries: every widget, layout, field, action,
 * area and source that exists, by the name the configuration uses.
 *
 * `sync.mjs` writes these files into `apps/marketplace`. Nothing in the app
 * lists a library by hand.
 */
import { dirname, join } from 'node:path';
import { camel, pascal, permissionFor, slug } from '../generate/names.mjs';
import { accessTo, isAlwaysOn, map } from '../map/libraries.mjs';
import { studioBlocks } from './blocks.mjs';
import { sharedBy } from './page-state.mjs';
import { importPathOf } from './config-files.mjs';
import { textOf } from './files.mjs';

export const REGISTRY_FOLDERS = [
  'apps/marketplace/src/app/registry',
  'apps/marketplace/src/server/registry',
];

const [APP, SERVER] = REGISTRY_FOLDERS;
/** Read by the parts of the server that ask what a domain is. */
const DOMAINS = 'libs/server/domains/src/lib/domains.ts';
const HEADER =
  '// Written by `npm run libraries` from the plan. Changes are overwritten.\n';

/** @returns the files with their code, and what a library should export but doesn't */
export function registryFiles(root) {
  const problems = [];
  const files = {};
  const libraries = createReader(root);

  /** Whether the library is there with this name. An empty one is just early. */
  const has = (path, name) => {
    const names = libraries.exportsOf(path);
    if (!names.size) return false;
    if (!names.has(name)) problems.push(`${path} doesn't export ${name}`);
    return names.has(name);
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

  // Only the names are in the first download, see `widgetsOf()`.
  const widgets = map.areas.flatMap((area) => {
    const names = [];
    const loads = [];
    for (const domain of area.domains) {
      const path = `${area.name}/${domain.name}`;
      const found = domain.widgets.filter((widget) =>
        has(`${path}/widget-${slug(widget)}`, `${pascal(widget)}Widget`),
      );
      if (!found.length) continue;
      names.push(
        `'${domain.name}': [${found.map((widget) => `'${slug(widget)}'`)}]`,
      );
      for (const widget of found) {
        const from = load(
          `${path}/widget-${slug(widget)}`,
          `${pascal(widget)}Widget`,
        );
        loads.push(`'${domain.name}/${slug(widget)}': ${from}`);
      }
    }
    if (!loads.length) return [];
    files[`${APP}/widgets/${area.name}.ts`] =
      `${HEADER}import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {${loads.join(',\n')}};
`;
    return [
      `...widgetsOf('${area.name}', {${names}}, () => import('./widgets/${area.name}').then((m) => m.loads))`,
    ];
  });
  files[`${APP}/widgets.ts`] =
    `${HEADER}import { WidgetDefinition } from '@marketplace/core/widgets/util';
${widgets.length ? "import { widgetsOf } from '../widgets/widgets-of';\n" : ''}
export const widgets: readonly WidgetDefinition[] = [${widgets.join(',\n')}];
`;

  const layouts = map.layouts.flatMap(({ kind, options }) =>
    options.flatMap((option) => {
      const library = `layouts/${kind}/${slug(option)}`;
      const name = pascal(option);
      if (!has(library, name)) return [];
      // One export per file: a lazy chunk holds whatever its file exports, and
      // the library's own index also has the editor for the studio.
      const file = `layouts/${kind}/${slug(option)}`;
      files[`${APP}/${file}.ts`] =
        `${HEADER}export { ${name} } from '${importPathOf(library)}';`;
      return [
        `{ kind: '${kind}', name: '${slug(option)}', load: () => import('./${file}').then((m) => m.${name}) }`,
      ];
    }),
  );
  files[`${APP}/layouts.ts`] = list(
    'layouts',
    'LayoutDefinition',
    '@marketplace/core/layout/util',
    layouts,
  );

  const options = map.layouts.flatMap(({ kind, options }) =>
    options.flatMap((option) => {
      const library = `layouts/${kind}/${slug(option)}`;
      const name = `${slug(option).replaceAll('-', '_').toUpperCase()}_OPTIONS`;
      return libraries.exportsOf(library).has(name)
        ? [`'${kind}/${slug(option)}': ${load(library, name)}`]
        : [];
    }),
  );
  files[`${APP}/layout-options.ts`] =
    `${HEADER}import { OptionsDeclaration } from '@marketplace/core/layout/util';

/** What a market can choose about each layout, by \`<kind>/<name>\`. */
export const layoutOptions: Readonly<
  Record<string, () => Promise<OptionsDeclaration>>
> = {${options.join(',\n')}};
`;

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
      .map((link) => [link.name, link]),
  );
  const actions = [...handled].flatMap(([action, link]) => {
    // Something that shows a part of a page, such as a dialog, is in a widget.
    const { to, in: library = 'data-access', permission = 'manage' } = link;
    const { area, domain } = domains.find(({ path }) => path === to);
    if (!has(`${to}/${library}`, camel(action))) return [];
    const access = accessTo(area, domain);
    const needs = {
      anyone: '',
      'signed-in': 'signedIn: true,',
      permission: `permission: '${permissionFor(area.name, domain.name, permission)}',`,
    }[access];
    return [
      `{ name: '${action}', module: '${to}', ${needs} load: ${load(`${to}/${library}`, camel(action))} }`,
    ];
  });
  files[`${APP}/actions.ts`] = list(
    'actions',
    'ActionDefinition',
    '@marketplace/core/actions/util',
    actions,
  );

  const areas = map.areas.flatMap((area) => {
    const open = area.domains.filter((domain) =>
      has(`${area.name}/${domain.name}/feature-shell`, 'routes'),
    );
    if (!open.length) return [];
    const routes = open.map((domain) => {
      const path = `${area.name}/${domain.name}`;
      // Nothing of a domain that is switched off is downloaded.
      const guard = isAlwaysOn(area, domain)
        ? ''
        : `canMatch: [moduleGuard('${path}')], `;
      const permission =
        accessTo(area, domain) === 'permission'
          ? `data: { domainPermission: '${permissionFor(area.name, domain.name)}' }, `
          : '';
      return `{ path: '${domain.name}', ${guard}${permission}loadChildren: ${load(`${path}/feature-shell`, 'routes')} }`;
    });
    const isGuarded = routes.some((route) => route.includes('moduleGuard('));
    files[`${APP}/areas/${area.name}.ts`] =
      `${HEADER}import { Routes } from '@angular/router';
${isGuarded ? "import { moduleGuard } from '@marketplace/core/modules/data-access';\n" : ''}
export const domains: Routes = [${routes.join(',\n')}];
`;
    const names = open.map(({ name }) => `'${name}'`);
    return [
      `{ path: '${area.name}', domains: [${names}], load: () => import('./areas/${area.name}').then((m) => m.domains) }`,
    ];
  });
  files[`${APP}/areas.ts`] =
    `${HEADER}import { Area } from '../areas/mount-area';

/** Every area with pages, at the same address in every market. */
export const areas: readonly Area[] = [${areas.join(',\n')}];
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
  const connections = map.sources.flatMap(({ name: source }) => {
    const library = `sources/${source}/connection`;
    const create = `create${pascal(source)}Connection`;
    if (!has(library, create)) return [];
    imports.push(`import { ${create} } from '${importPathOf(library)}';`);
    return [`'${source}': ${create}`];
  });
  files[`${SERVER}/sources.ts`] =
    `${HEADER}import { MarketConfiguration } from '@marketplace/core/configuration/util';
${imports.join('\n')}

export interface PlannedSource {
  readonly source: string;
  readonly kind: string;
  /** Each source has a connection of its own type, made by the function below. */
  readonly create: (market: MarketConfiguration, connection: never) => unknown;
}

/** Every source there is an adapter for. A market chooses among them. */
export const sources: readonly PlannedSource[] = [${sources.join(',\n')}];

/** How to reach each of them. Once per server is enough. */
export const connections: Readonly<Record<string, () => unknown>> = {${connections.join(',\n')}};
`;

  // The studio offers what there is, and the app is the only one that knows.
  files[`${APP}/studio/blocks.ts`] =
    `${HEADER}import { Blocks } from '@marketplace/studio/markets/data-access';

/** Everything a market can be made of. */
export const blocks: Blocks = ${JSON.stringify(studioBlocks(libraries))};
`;
  const settings = domains.flatMap(({ domain, path }) =>
    domain.widgets.flatMap((widget) => {
      const library = `${path}/widget-${slug(widget)}`;
      const name = `${camel(widget)}Settings`;
      return libraries.exportsOf(library).has(name)
        ? [`'${path}/${slug(widget)}': ${load(library, name)}`]
        : [];
    }),
  );
  files[`${APP}/studio/widget-settings.ts`] =
    `${HEADER}import { WidgetSettings } from '@marketplace/core/widgets/util';

/** What can be chosen about each widget. */
export const widgetSettings: Readonly<
  Record<string, () => Promise<WidgetSettings>>
> = {${settings.join(',\n')}};
`;

  const plugins = map.areas.flatMap(({ name, server }) =>
    server && has(`${name}/server`, `${camel(name)}Server`)
      ? [{ area: name, plugin: `${camel(name)}Server` }]
      : [],
  );
  files[`${SERVER}/area-plugins.ts`] =
    `${HEADER}import { RegisteredAreaPlugin } from '@marketplace/server/plugins';
${plugins.map(({ area, plugin }) => `import { ${plugin} } from '${importPathOf(`${area}/server`)}';`).join('\n')}

/** The areas with routes of their own on the server. */
export const areaPlugins: readonly RegisteredAreaPlugin[] = [${plugins.map(({ area, plugin }) => `{ area: '${area}', plugin: ${plugin} }`).join(',\n')}];
`;

  const onServer = map.areas.flatMap((area) =>
    area.onServer.map((domain) => ({
      area,
      domain,
      path: `${area.name}/${domain.name}`,
    })),
  );
  const facts = [...domains, ...onServer].map(({ area, domain, path }) => {
    const uses = domain.uses.map((used) => `'${area.name}/${used}'`);
    const pages = domain.pages.map((page) => `'${slug(page)}'`);
    const permission = (may) =>
      `'${permissionFor(area.name, domain.name, may)}'`;
    return `{ module: '${path}', access: '${accessTo(area, domain)}', view: ${permission('view')}, manage: ${permission('manage')}, isAlwaysOn: ${isAlwaysOn(area, domain)}, uses: [${uses}], pages: [${pages}] }`;
  });
  files[DOMAINS] = `${HEADER}
export interface Domain {
  readonly module: string;
  /** Who can open it. With \`permission\`, whoever has the one in \`view\`. */
  readonly access: 'anyone' | 'signed-in' | 'permission';
  readonly view: string;
  /** The permission to change things. */
  readonly manage: string;
  readonly isAlwaysOn: boolean;
  /** Has to be on as well when this one is. */
  readonly uses: readonly string[];
  /** By their address, such as \`price-history\`. */
  readonly pages: readonly string[];
}

/** Every part of the business in the plan. */
export const domains: readonly Domain[] = [${facts.join(',\n')}];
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
    /** The names somebody can import from the library: none while it is empty. */
    exportsOf(path) {
      if (!known.has(path)) {
        known.set(path, exportsOf(join(root, 'libs', path, 'src/index.ts')));
      }
      return known.get(path);
    },
    sharedBy: (path) => sharedBy(join(root, 'libs', path)),
    /** What an interaction does when a market doesn't choose. */
    standardOf(name) {
      const file = join(root, 'libs/interactions', name, `src/lib/${name}.ts`);
      return /^ {2}standard: '([^']+)'/m.exec(textOf(file) ?? '')?.[1];
    },
  };
}

/** Follows `export * from './lib/…'`, so a file the index forgot doesn't count. */
function exportsOf(file) {
  const code = textOf(file) ?? '';
  const declared = code.matchAll(
    /^export (?:abstract |async )?(?:class|const|function) (\w+)/gm,
  );
  const listed = code.matchAll(/^export \{([^}]*)\}/gm);
  const passedOn = code.matchAll(/^export \* from '(\.[^']*)'/gm);
  return new Set([
    ...[...declared].map(([, name]) => name),
    ...[...listed].flatMap(([, names]) => namesIn(names)),
    ...[...passedOn].flatMap(([, from]) => [
      ...exportsOf(join(dirname(file), `${from}.ts`)),
    ]),
  ]);
}

/** `type A, b as c` → `c`: types are gone once the app runs. */
function namesIn(list) {
  return list
    .split(',')
    .map((one) => one.trim())
    .filter((one) => one && !one.startsWith('type '))
    .map((one) => one.split(' as ').at(-1));
}
