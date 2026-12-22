import { readFileSync } from 'node:fs';

export const map = JSON.parse(
  readFileSync(new URL('./map.json', import.meta.url), 'utf8'),
);

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** The kinds of library each kind may import. `import()` counts too. */
const ALLOWED_TYPES = {
  shell: ['feature', 'data-access'],
  feature: ['ui', 'data-access', 'util'],
  widget: ['ui', 'data-access', 'util'],
  ui: ['ui', 'util'],
  'data-access': ['data-access', 'util'],
  testing: ['data-access', 'util'],
  util: ['util'],
};
const ACCESS = ['anyone', 'signed-in', 'permission'];
const LAYERS = ['area', 'entities', 'core', 'design-system', 'shared'];

/** Every planned library, with the ones it imports. */
export function planLibraries() {
  const libraries = new Map();
  const add = (path, layer, type, imports = []) => {
    if (libraries.has(path)) throw new Error(`Listed twice: ${path}`);
    libraries.set(path, { path, layer, type, imports: [...new Set(imports)] });
  };
  const core = (name, library) => `core/${name}/${library}`;

  for (const name of map.shared) add(`shared/${name}`, 'shared', 'util');
  for (const name of map.designSystem) {
    add(`design-system/${name}`, 'design-system', 'ui');
  }

  for (const { name, libraries: own, uses } of map.core) {
    for (const library of own) {
      const imports = library === 'util' ? [] : [core(name, 'util')];
      if (library === 'testing') imports.push(core(name, 'data-access'));
      if (library === 'data-access') {
        for (const used of uses) {
          const { libraries: theirs } = find(map.core, used);
          imports.push(
            core(used, theirs.includes('data-access') ? 'data-access' : 'util'),
          );
        }
      }
      add(core(name, library), 'core', library, imports);
    }
  }

  for (const { name, uses } of map.entities) {
    const at = (entity, library) => `entities/${entity}/${library}`;
    add(at(name, 'model'), 'entities', 'util', [
      ...uses.map((used) => at(used, 'model')),
    ]);
    add(at(name, 'data-access'), 'entities', 'data-access', [
      at(name, 'model'),
      core('api', 'data-access'),
    ]);
    add(at(name, 'ui'), 'entities', 'ui', [
      at(name, 'model'),
      ...uses.map((used) => at(used, 'ui')),
      ...(name === 'listing' ? [core('catalog', 'ui')] : []),
    ]);
    add(at(name, 'testing'), 'entities', 'testing', [
      at(name, 'model'),
      at(name, 'data-access'),
    ]);
  }

  for (const area of map.areas) {
    for (const domain of area.domains) {
      const at = (library) => `${area.name}/${domain.name}/${library}`;
      const entities = (library) =>
        domain.entities.map((entity) => `entities/${entity}/${library}`);
      const sends = (via, side) =>
        map.links.some(
          (link) =>
            link.via === via && link[side] === `${area.name}/${domain.name}`,
        );
      const pages = domain.pages.map((page) => at(`feature-${slug(page)}`));

      if (pages.length) {
        const guarded =
          accessTo(area, domain) !== 'anyone' || domain.signedInPages;
        add(at('feature-shell'), 'area', 'shell', [
          ...pages,
          ...(guarded ? [core('permissions', 'data-access')] : []),
        ]);
      }
      for (const page of pages) {
        add(page, 'area', 'feature', [
          at('ui'),
          at('data-access'),
          ...entities('ui'),
          core('layout', 'ui'),
          core('seo', 'data-access'),
          ...area.core.map((name) => core(name, 'ui')),
        ]);
      }
      for (const widget of domain.widgets) {
        add(at(`widget-${slug(widget)}`), 'area', 'widget', [
          at('ui'),
          at('data-access'),
          ...entities('ui'),
          core('actions', 'data-access'),
          ...area.core.map((name) => core(name, 'ui')),
        ]);
      }
      add(at('ui'), 'area', 'ui', entities('ui'));
      add(at('data-access'), 'area', 'data-access', [
        ...entities('data-access'),
        ...domain.uses.map((used) => `${area.name}/${used}/data-access`),
        core('api', 'data-access'),
        ...[...area.core, ...(domain.core ?? [])].map((name) =>
          core(name, 'data-access'),
        ),
        ...(sends('topic', 'from') || sends('topic', 'to')
          ? [core('notifications', 'data-access')]
          : []),
        ...(sends('action', 'to') ? [core('actions', 'data-access')] : []),
      ]);
      add(at('testing'), 'area', 'testing', [
        at('data-access'),
        ...entities('testing'),
      ]);
    }
  }
  return libraries;
}

/** Who can open a domain's pages: its own setting, or its area's. */
export function accessTo(area, domain) {
  return domain.access ?? area.access;
}

/** Everything wrong with the plan, as readable sentences. */
export function findProblems(libraries) {
  const problems = [];
  for (const { path, layer, type, imports } of libraries.values()) {
    for (const target of imports) {
      const other = libraries.get(target);
      if (!other) {
        problems.push(`${path} imports ${target}, which doesn't exist`);
        continue;
      }
      if (LAYERS.indexOf(other.layer) < LAYERS.indexOf(layer)) {
        problems.push(`${path} imports ${target} from a layer above`);
      }
      const [folder, mechanism] = target.split('/');
      const { onlyUsedBy } =
        (folder === 'core' && find(map.core, mechanism)) || {};
      if (
        onlyUsedBy &&
        ![...onlyUsedBy, `core/${mechanism}`].some((allowed) =>
          path.startsWith(`${allowed}/`),
        )
      ) {
        problems.push(`${path} may not import ${target}`);
      }
      if (layer === 'area' && other.layer === 'area') {
        if (path.split('/')[0] !== target.split('/')[0]) {
          problems.push(`${path} imports ${target} from another area`);
        }
      }
      if (
        !ALLOWED_TYPES[type].includes(other.type) &&
        !(type === 'testing' && other.type === 'testing')
      ) {
        problems.push(`${path} (${type}) may not import ${target}`);
      }
    }
  }

  for (const area of map.areas) {
    for (const domain of area.domains) {
      const name = `${area.name}/${domain.name}`;
      if (!ACCESS.includes(accessTo(area, domain))) {
        problems.push(`${name} doesn't say who can open it`);
      }
      for (const page of domain.signedInPages ?? []) {
        if (!domain.pages.includes(page)) {
          problems.push(`${name} has no page "${page}"`);
        }
      }
    }
  }

  const done = new Set();
  const visit = (path, trail) => {
    if (trail.includes(path)) {
      problems.push(`Circular: ${[...trail, path].join(' > ')}`);
    } else if (!done.has(path)) {
      for (const target of libraries.get(path)?.imports ?? []) {
        visit(target, [...trail, path]);
      }
      done.add(path);
    }
  };
  for (const path of libraries.keys()) visit(path, []);

  for (const { via, name, from, to } of map.links) {
    for (const end of [from, to]) {
      const [area, domain] = end.split('/');
      if (!find(find(map.areas, area)?.domains ?? [], domain)) {
        problems.push(`The ${via} "${name}" names ${end}, which doesn't exist`);
      }
    }
    if (via === 'widget' && !libraries.has(`${from}/widget-${slug(name)}`)) {
      problems.push(`${from} has no widget "${name}"`);
    }
  }
  return problems;
}

function find(list, name) {
  return list.find((item) => item.name === name);
}
