/**
 * What there is: every widget, layout, field, action, page and source, by the
 * name the configuration uses. Nobody lists a library by hand.
 *
 * Each area says what it has in `libs/<area>/registration`, and so do the layouts
 * and the fields. `apps/marketplace` only lists the areas, so a new widget
 * changes its own area and nothing else.
 */
import { dirname, join } from 'node:path';
import { accessTo, isAlwaysOn, map } from '../map/plan.mjs';
import { presetsOf } from '../map/presets.mjs';
import { studioBlocks } from './blocks.mjs';
import { camel, pascal, permissionFor, slug } from './names.mjs';
import { sharedBy } from './page-state.mjs';
import { importPathOf } from './config-files.mjs';
import { textOf } from './files.mjs';

export const REGISTRY_FOLDERS = [
  'apps/marketplace/src/app/registry',
  'apps/marketplace/src/server/registry',
  'libs/*/registration/src',
];

export const registrationOf = (folder) => `libs/${folder}/registration/src`;
/** `company-site` → `companySiteArea` */
const areaName = ({ name }) => `${camel(name)}Area`;

const [APP, SERVER] = REGISTRY_FOLDERS;
const LAYOUTS = registrationOf('layouts');
const FIELDS = registrationOf('fields');
/** Read by the parts of the server that ask what a domain is. */
const DOMAINS = 'libs/server/domains/src/lib/domains.ts';
/** Those who run the markets, or the company behind them. Sellers work in the market itself. */
const isForStaff = ({ group, access }) =>
  ['company', 'market', 'platform'].includes(group) && access === 'permission';
/** What somebody made in an area for staff, for everybody to see. */
function forVisitors(area, open) {
  const names = open
    .filter((domain) => accessTo(area, domain) !== 'permission')
    .map(({ name }) => `'${name}'`);
  return isForStaff(area) && names.length ? `\n  forVisitors: [${names}],` : '';
}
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

  /** A preset has no library of its own. */
  const presetIn = (area, domain, widget) =>
    presetsOf(area.name)[`${domain.name}/${slug(widget)}`];
  for (const area of map.areas) {
    const planned = new Set(
      area.domains.flatMap(({ name, widgets }) =>
        widgets.map((widget) => `${name}/${slug(widget)}`),
      ),
    );
    for (const name of Object.keys(presetsOf(area.name))) {
      if (!planned.has(name))
        problems.push(`${area.name}/${name} is a preset that isn't in the map`);
    }
  }

  const { modules, pages, widgets, ...sharedBlocks } = studioBlocks({
    ...libraries,
    presetIn,
  });
  const registered = map.areas.filter((area) => {
    const file = areaFiles(area);
    Object.assign(files, file);
    return Object.keys(file).length > 0;
  });
  files[`${APP}/areas.ts`] =
    `${HEADER}import { AreaRegistration } from '@marketplace/core/areas/util';
${registered.map((area) => `import { ${areaName(area)} } from '${importPathOf(`${area.name}/registration`)}';`).join('\n')}

/** Every part of the business. What it has is up to itself. */
export const areas: readonly AreaRegistration[] = [${registered.map(areaName).join(', ')}];
`;

  /** The names are in the first download. Where things are is loaded with the first one of them. */
  function areaFiles(area) {
    const own = {};
    const src = registrationOf(area.name);
    const widgets = [];
    const loads = [];
    for (const domain of area.domains) {
      const path = `${area.name}/${domain.name}`;
      const found = domain.widgets.filter(
        (widget) =>
          presetIn(area, domain, widget) ??
          has(`${path}/widget-${slug(widget)}`, `${pascal(widget)}Widget`),
      );
      if (!found.length) continue;
      widgets.push(
        `'${domain.name}': [${found.map((widget) => `'${slug(widget)}'`)}]`,
      );
      for (const widget of found) {
        if (presetIn(area, domain, widget)) continue;
        loads.push(
          `'${domain.name}/${slug(widget)}': ${load(`${path}/widget-${slug(widget)}`, `${pascal(widget)}Widget`)}`,
        );
      }
    }
    const hasPresets = Object.keys(presetsOf(area.name)).length > 0;
    if (hasPresets) loads.unshift('...loadsOf(presets)');
    if (loads.length) {
      own[`${src}/lib/widgets.ts`] =
        `${HEADER}import { WidgetLoads } from '@marketplace/core/areas/util';
${hasPresets ? "import { loadsOf } from '@marketplace/core/widgets/util';\nimport { presets } from './presets';\n" : ''}
export const loads: WidgetLoads = {${loads.join(',\n')}};
`;
    }

    const open = area.domains.filter((domain) =>
      has(`${area.name}/${domain.name}/feature-shell`, 'routes'),
    );
    if (open.length) own[`${src}/lib/routes.ts`] = routesFile(area, open);

    const actions = actionsOf(area);
    if (!Object.keys(own).length && !actions.length) return {};
    own[`${src}/lib/blocks.ts`] = blocksFile(area);
    own[`${src}/lib/area.ts`] =
      `${HEADER}import { AreaRegistration${loads.length ? ', widgetsOf' : ''} } from '@marketplace/core/areas/util';

export const ${areaName(area)}: AreaRegistration = {
  path: '${area.name}',
  isForStaff: ${isForStaff(area)},${forVisitors(area, open)}
  domains: [${open.map(({ name }) => `'${name}'`)}],
  load: ${open.length ? "() => import('./routes').then((m) => m.domains)" : 'async () => []'},
  widgets: ${loads.length ? `widgetsOf('${area.name}', {${widgets}}, () => import('./widgets').then((m) => m.loads))` : '[]'},
  actions: [${actions.join(',\n')}],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
`;
    own[`${src}/index.ts`] =
      `${HEADER}export { ${areaName(area)} } from './lib/area';\n`;
    return own;
  }

  /** For the studio: what this area offers, in words. */
  function blocksFile(area) {
    const isOurs = (module) => module.startsWith(`${area.name}/`);
    const settings = area.domains.flatMap((domain) =>
      domain.widgets.flatMap((widget) => {
        const path = `${area.name}/${domain.name}`;
        const library = `${path}/widget-${slug(widget)}`;
        const name = `${camel(widget)}Settings`;
        return libraries.exportsOf(library).has(name)
          ? [`'${path}/${slug(widget)}': ${load(library, name)}`]
          : [];
      }),
    );
    const own = {
      modules: modules.filter(({ name }) => isOurs(name)),
      pages: pages.filter(({ module }) => isOurs(module)),
      widgets: widgets.filter(({ module }) => isOurs(module)),
    };
    return `${HEADER}import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  ${Object.entries(own)
    .map(([name, list]) => `${name}: ${JSON.stringify(list, leaveOut)},`)
    .join('\n')}
  widgetSettings: {${settings.join(',\n')}},
};
`;
  }

  function actionsOf(area) {
    // The same action is linked to from many places.
    const handled = new Map(
      map.links
        .filter(({ via }) => via === 'action')
        .map((link) => [link.name, link]),
    );
    return [...handled].flatMap(([action, link]) => {
      // Something that shows a part of a page, such as a dialog, is in a widget.
      const {
        to,
        in: library = 'data-access',
        permission = 'manage',
        toggles = false,
        signedIn = false,
      } = link;
      const found = domains.find(({ path }) => path === to);
      if (found.area !== area) return [];
      if (!has(`${to}/${library}`, camel(action))) return [];
      const needs = {
        // Everybody reads reviews, and only somebody we know says one helped.
        anyone: signedIn ? 'signedIn: true,' : '',
        'signed-in': 'signedIn: true,',
        permission: `permission: '${permissionFor(area.name, found.domain.name, permission)}',`,
      }[accessTo(area, found.domain)];
      // Something that is on or off, such as saving, also says which of both.
      const loadState = toggles
        ? `, loadState: ${load(`${to}/${library}`, `${camel(action)}State`)}`
        : '';
      return [
        `{ name: '${action}', module: '${to}', ${needs} load: ${load(`${to}/${library}`, camel(action))}${loadState} }`,
      ];
    });
  }

  function routesFile(area, open) {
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
    return `${HEADER}import { Routes } from '@angular/router';
${isGuarded ? "import { moduleGuard } from '@marketplace/core/modules/data-access';\n" : ''}
export const domains: Routes = [${routes.join(',\n')}];
`;
  }

  const layouts = map.layouts.flatMap(({ kind, options }) =>
    options.flatMap((option) => {
      const library = `layouts/${kind}/${slug(option)}`;
      const name = pascal(option);
      if (!has(library, name)) return [];
      // One export per file: a lazy chunk holds whatever its file exports, and
      // the library's own index also has the editor for the studio.
      const file = `${kind}/${slug(option)}`;
      files[`${LAYOUTS}/lib/${file}.ts`] =
        `${HEADER}export { ${name} } from '${importPathOf(library)}';`;
      return [
        `{ kind: '${kind}', name: '${slug(option)}', load: () => import('./${file}').then((m) => m.${name}) }`,
      ];
    }),
  );
  files[`${LAYOUTS}/lib/layouts.ts`] = list(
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
  files[`${LAYOUTS}/index.ts`] =
    `${HEADER}export { layouts } from './lib/layouts';

/** What can be chosen about each layout. Only the studio asks for it. */
export const loadLayoutOptions = () =>
  import('./lib/layout-options').then((m) => m.layoutOptions);
`;
  files[`${LAYOUTS}/lib/layout-options.ts`] =
    `${HEADER}import { OptionsDeclaration } from '@marketplace/core/layout/util';

/** What a market can choose about each layout, by \`<kind>/<name>\`. */
export const layoutOptions: Readonly<
  Record<string, () => Promise<OptionsDeclaration>>
> = {${options.join(',\n')}};
`;

  const surfaces = map.fields.surfaces.map((surface) => ({
    surface: slug(surface),
    suffix: pascal(surface),
  }));
  const fields = map.fields.types.flatMap((type) => {
    const library = `fields/${slug(type)}`;
    const name = pascal(type);
    return surfaces.every(({ suffix }) => has(library, name + suffix))
      ? [{ type: slug(type), name, library }]
      : [];
  });
  files[`${FIELDS}/index.ts`] =
    `${HEADER}export { fields } from './lib/fields';\n`;
  files[`${FIELDS}/lib/fields.ts`] = fieldsFile(surfaces, fields);
  for (const group of new Set(surfaces.map(({ surface }) => groupOf(surface))))
    files[`${FIELDS}/lib/${group}.ts`] = fieldGroupFile(
      group,
      surfaces.filter(({ surface }) => groupOf(surface) === group),
      fields,
    );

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

  // A market can start with a file for any of these, and a file can be wrong.
  const kept = map.sources
    .find(({ name }) => name === 'demo')
    .provides.filter((path) => path.startsWith('entities/'))
    .map((path) => ({
      path: `${path}/model`,
      kind: path.split('/')[1],
      name: `${pascal(path.split('/')[1])
        .replace(/(?<=.)[A-Z]/g, '_$&')
        .toUpperCase()}_KIND`,
    }))
    .filter(({ path, name }) => has(path, name));
  files[`${SERVER}/kinds.ts`] =
    `${HEADER}import { Kind, Thing } from '@marketplace/core/kinds/util';
${kept.map(({ path, name }) => `import { ${name} } from '${importPathOf(path)}';`).join('\n')}

/** Everything a market keeps records of, by name. */
export const kinds: Readonly<Record<string, Pick<Kind<Thing>, 'read'>>> = {${kept.map(({ kind, name }) => `'${kind}': ${name}`).join(',\n')}};
`;

  files[`${APP}/shared-blocks.ts`] =
    `${HEADER}import { SharedBlocks } from '@marketplace/studio/markets/data-access';

/** What a market can be made of and that belongs to no area. */
export const sharedBlocks: SharedBlocks = ${JSON.stringify(sharedBlocks)};
`;

  const plugins = map.areas.flatMap(({ name }) =>
    has(`server/areas/${name}`, `${camel(name)}Server`)
      ? [{ area: name, plugin: `${camel(name)}Server` }]
      : [],
  );
  files[`${SERVER}/area-plugins.ts`] =
    `${HEADER}import { AreaPlugin } from '@marketplace/server/plugins';
${plugins.map(({ area, plugin }) => `import { ${plugin} } from '${importPathOf(`server/areas/${area}`)}';`).join('\n')}

/** The areas with something of their own on the server. */
export const areaPlugins: readonly AreaPlugin[] = [${plugins.map(({ plugin }) => plugin).join(', ')}];
`;

  const facts = domains.map(({ area, domain, path }) => {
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

/** Who only looks at a value downloads nothing to change it with. */
const groupOf = (surface) =>
  ({ filter: 'filtering', 'form-input': 'asking', settings: 'setting-up' })[
    surface
  ] ?? 'showing';

/**
 * This one is in the first download, so it only has names. The components come
 * in one download for each thing people do, with all types: each is small, and
 * a page usually needs many of them.
 */
function fieldsFile(surfaces, fields) {
  const loads = surfaces.map(
    ({ surface }) =>
      `'${surface}': async () => (await import('./${groupOf(surface)}')).components[\`\${type}/${surface}\`]`,
  );
  return `${HEADER}import { FieldDefinition } from '@marketplace/core/catalog/util';

const types = [${fields.map(({ type }) => `'${type}'`).join(', ')}] as const;

export const fields: readonly FieldDefinition[] = types.map((type) => ({
  type,
  load: {${loads.join(',\n')}},
}));
`;
}

function fieldGroupFile(group, surfaces, fields) {
  const imports = fields.map(
    ({ name, library }) =>
      `import { ${surfaces.map(({ suffix }) => name + suffix).join(', ')} } from '${importPathOf(library)}';`,
  );
  const entries = fields.flatMap(({ type, name }) =>
    surfaces.map(
      ({ surface, suffix }) => `'${type}/${surface}': ${name}${suffix}`,
    ),
  );
  return `${HEADER}${imports.join('\n')}

/** What every type of field needs for ${group.replace('-', ' ')}. */
export const components = {${entries.join(',\n')}};
`;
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

/** What most blocks say no to isn't worth a line in each of them. */
const leaveOut = (key, value) =>
  value === false || (key && Array.isArray(value) && !value.length)
    ? undefined
    : value;
